import assert from 'node:assert/strict'
import test from 'node:test'
import { spawnSync } from 'node:child_process'
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import {
  buildMultiway,
  layoutMultiway,
  multiwayInorder,
  multiwayInspect,
  multiwayLimits,
  multiwayPresets,
  multiwayStats,
  multiwayTrace,
  multiwayValid,
} from '../src/utils/multiwayLesson.js'
import { multiwayTranslations } from '../src/i18n/multiwayLesson.js'
import { formatMessage } from '../src/i18n/index.js'

const shape = node =>
  node ? `[${node.keys.join(', ')}](${node.children.map(shape).join(',')})` : '.'
const sorted = set => [...set].sort((a, b) => a - b)

// Independent structural oracle: inherited bounds, unique identities, fan-out and leaf depths.
function inspect(tree, capacity, allowOverflow = false) {
  const nodes = new Map()
  const keys = []
  const leaves = new Set()
  let overflow = 0
  function walk(node, lower, upper, depth) {
    assert.ok(!nodes.has(node.id), 'No shared nodes or cycles')
    nodes.set(node.id, { node, lower, upper, depth })
    assert.ok(node.keys.length >= 1 && node.keys.length <= capacity + Number(allowOverflow))
    if (node.keys.length > capacity) overflow++
    let previous = lower
    for (const key of node.keys) {
      assert.ok(key > previous && key < upper, 'Keys obey all ancestor intervals')
      previous = key
    }
    if (!node.children.length) leaves.add(depth)
    else assert.equal(node.children.length, node.keys.length + 1)
    node.keys.forEach((key, index) => {
      if (node.children.length)
        walk(node.children[index], index ? node.keys[index - 1] : lower, key, depth + 1)
      keys.push(key)
    })
    if (node.children.length) walk(node.children.at(-1), node.keys.at(-1), upper, depth + 1)
  }
  if (tree) walk(tree, -Infinity, Infinity, 0)
  assert.ok(leaves.size <= 1, 'All real leaves stay at equal depth even during repair')
  assert.ok(overflow <= 1, 'Overflow propagates to one ancestor at a time')
  return { nodes, keys, overflow, height: tree ? [...leaves][0] : -1 }
}

function checkTrace(values, type, operation, key, geometry = false) {
  const capacity = multiwayLimits[type]
  const steps = multiwayTrace(values, type, operation, key)
  const bag = new Set(values)
  const expectedResult = operation === 'insert' ? !bag.has(key) : bag.has(key)
  let previous = null
  steps.forEach((step, index) => {
    if (step.event === 'inserted' || step.event === 'created') bag.add(key)
    const oracle = inspect(step.tree, capacity, true)
    assert.deepEqual(oracle.keys, sorted(bag), 'Every snapshot preserves the complete key set')
    assert.equal(multiwayValid(step.tree, type), oracle.overflow === 0)
    assert.deepEqual(multiwayInorder(step.tree), oracle.keys)
    assert.deepEqual(multiwayStats(step.tree), {
      nodes: oracle.nodes.size,
      keys: oracle.keys.length,
      height: oracle.height,
    })
    if (previous) {
      for (const [id, current] of oracle.nodes) {
        const old = previous.nodes.get(id)?.node
        if (old) {
          assert.notEqual(current.node, old)
          assert.notEqual(current.node.keys, old.keys)
          assert.notEqual(current.node.children, old.children)
        }
      }
    }
    if (step.event === 'chooseChild') {
      const current = oracle.nodes.get(step.active)
      const child = current.node.children[step.branch]
      const interval = oracle.nodes.get(child.id)
      assert.ok(key > interval.lower && key < interval.upper)
    }
    if (step.event === 'compare') {
      assert.equal(oracle.nodes.get(step.active).node.keys[step.keyIndex], step.compared)
      assert.equal(step.relation, key < step.compared ? '<' : key > step.compared ? '>' : '=')
    }
    if (step.event === 'splitPreview') {
      assert.equal(shape(step.tree), shape(steps[index - 1].tree))
      assert.deepEqual(
        [...step.split.leftKeys, step.split.key, ...step.split.rightKeys],
        oracle.nodes.get(step.active).node.keys,
      )
      assert.equal(step.keyIndex, type === '23' ? 1 : 2)
    }
    if (step.split && !step.split.preview) {
      assert.equal(step.splits, steps[index - 1].splits + 1)
      assert.equal(
        oracle.nodes
          .get(step.split.parent)
          .node.children.some(child => child.id === step.split.left),
        true,
      )
      assert.equal(
        oracle.nodes
          .get(step.split.parent)
          .node.children.some(child => child.id === step.split.right),
        true,
      )
    }
    if (geometry) {
      const layout = layoutMultiway(step.tree)
      assert.equal(layout.nodes.length, oracle.nodes.size)
      for (const node of layout.nodes) {
        assert.ok(node.x - node.width / 2 >= 19)
        assert.ok(node.x + node.width / 2 <= layout.width - 19)
        assert.ok(node.y - 21 >= 0 && node.y + 21 <= layout.height)
        const actual = multiwayInspect(step.tree, node.id)
        const reference = oracle.nodes.get(node.id)
        assert.equal(actual.lower, reference.lower)
        assert.equal(actual.upper, reference.upper)
        for (const interval of actual.intervals) {
          assert.equal(interval.lower, oracle.nodes.get(interval.child).lower)
          assert.equal(interval.upper, oracle.nodes.get(interval.child).upper)
        }
      }
      for (const y of new Set(layout.nodes.map(node => node.y))) {
        const row = layout.nodes.filter(node => node.y === y).sort((a, b) => a.x - b.x)
        for (let i = 1; i < row.length; i++)
          assert.ok(
            row[i - 1].x + row[i - 1].width / 2 < row[i].x - row[i].width / 2,
            'Node boxes must not overlap',
          )
      }
    }
    for (const labels of Object.values(multiwayTranslations)) {
      assert.equal(typeof labels.events[step.event], 'string')
      const message = formatMessage(labels.events[step.event], {
        key,
        compared: step.compared ?? '',
        relation: step.relation ?? '',
        branch: step.branch ?? '',
        count: capacity + 1,
        capacity,
        promoted: step.split?.key ?? '',
      })
      assert.doesNotMatch(message, /\{\w+\}|undefined/)
    }
    previous = oracle
  })
  assert.equal(steps.at(-1).result, expectedResult)
  assert.ok(multiwayValid(steps.at(-1).tree, type))
  if (operation === 'search' || !expectedResult) {
    assert.equal(shape(steps.at(-1).tree), shape(steps[0].tree))
    assert.equal(steps.at(-1).splits, 0)
  }
  return steps
}

test('Both tree families preserve keys, links, depth and owned snapshots in every teaching frame', () => {
  const events = new Set()
  for (const type of ['23', '234']) {
    for (const preset of Object.values(multiwayPresets[type])) {
      const steps = checkTrace(preset.values, type, preset.operation, preset.key, true)
      for (const step of steps) events.add(step.event)
    }
    for (const operation of ['search', 'insert']) checkTrace([], type, operation, 0, true)
    const cascade = multiwayTrace(
      multiwayPresets[type].cascade.values,
      type,
      'insert',
      multiwayPresets[type].cascade.key,
    )
    assert.equal(cascade.at(-1).splits, 2)
    assert.equal(cascade.at(-1).tree.keys.length, 1)
    assert.equal(multiwayStats(cascade.at(-1).tree).height, 2)
  }
  assert.deepEqual([...events].sort(), Object.keys(multiwayTranslations.en.events).sort())
})

function* permutations(values) {
  if (!values.length) yield []
  for (let i = 0; i < values.length; i++)
    for (const rest of permutations(values.filter((_, j) => i !== j))) yield [values[i], ...rest]
}

test('Every small insertion order and all existing/absent targets agree with a mathematical set', () => {
  for (let size = 0; size <= 5; size++) {
    for (const values of permutations(Array.from({ length: size }, (_, i) => i - 2))) {
      for (const type of ['23', '234']) {
        for (const key of [-3, ...values, 3]) {
          for (const operation of ['search', 'insert']) checkTrace(values, type, operation, key)
        }
      }
    }
  }
})

test('Larger, negative, duplicate and extreme integer inputs preserve multiway invariants', () => {
  let seed = 937
  const random = () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0)
  for (const type of ['23', '234']) {
    for (let i = 0; i < 80; i++) {
      const values = Array.from({ length: random() % 60 }, () => (random() % 101) - 50)
      for (const operation of ['search', 'insert'])
        checkTrace(values, type, operation, (random() % 111) - 55, true)
    }
    checkTrace([-2147483648, 0, 2147483647], type, 'insert', -2147483647, true)
  }
  assert.equal(multiwayInspect(null, 0), null)
  assert.equal(multiwayInspect(buildMultiway([1], '23'), -1), null)
  assert.throws(() => buildMultiway([], 'invalid'))
  assert.throws(() => multiwayTrace([], '23', 'delete', 1))
  for (const key of [NaN, Infinity, 1.5, Number.MAX_SAFE_INTEGER + 1])
    assert.throws(() => multiwayTrace([], '23', 'insert', key))
})

test('All multiway lesson labels match in RU/FI/EN', () => {
  function compare(a, b) {
    assert.equal(typeof a, typeof b)
    if (typeof a === 'string') {
      assert.ok(b.trim())
      assert.deepEqual(
        [...a.matchAll(/\{\w+\}/g)].map(m => m[0]).sort(),
        [...b.matchAll(/\{\w+\}/g)].map(m => m[0]).sort(),
      )
    } else {
      assert.deepEqual(Object.keys(a), Object.keys(b))
      for (const key of Object.keys(a)) compare(a[key], b[key])
    }
  }
  compare(multiwayTranslations.ru, multiwayTranslations.en)
  compare(multiwayTranslations.ru, multiwayTranslations.fi)
})

test(
  'Java 11 operations match shapes/results/splits and validate every insertion against TreeSet',
  {
    skip: spawnSync('javac', ['-version']).status !== 0,
  },
  () => {
    const directory = mkdtempSync(join(tmpdir(), 'dsa-multiway-'))
    const cases = []
    let seed = 1703
    const random = () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0)
    for (const type of ['23', '234']) {
      for (const preset of Object.values(multiwayPresets[type])) cases.push({ type, ...preset })
      for (let i = 0; i < 80; i++) {
        const values = Array.from({ length: random() % 50 }, () => (random() % 71) - 35)
        const key = i % 2 && values.length ? values[random() % values.length] : (random() % 81) - 40
        for (const operation of ['search', 'insert']) cases.push({ type, values, operation, key })
      }
      cases.push({ type, values: [-2147483648, 2147483647], operation: 'insert', key: 0 })
    }
    try {
      const calls = cases
        .map(
          ({ type, values, operation, key }) =>
            `run("${type}","${values.join(',')}","${operation}",${key});`,
        )
        .join('\n')
      writeFileSync(
        join(directory, 'CheckMultiway.java'),
        `import java.util.TreeSet;
class CheckMultiway {
  static void run(String type,String csv,String operation,int key) {
    MultiwayTreeLesson.main(new String[]{type,csv,operation,Integer.toString(key)});
    MultiwayTreeLesson tree=new MultiwayTreeLesson(type);
    TreeSet<Integer> set=new TreeSet<>();
    if(!csv.isEmpty()) for(String part:csv.split(",")) {
      int value=Integer.parseInt(part);
      if(tree.insert(value)!=set.add(value)) throw new AssertionError("insert result");
      tree.validate();
    }
    if(operation.equals("insert")) {
      if(tree.insert(key)!=set.add(key)) throw new AssertionError("target insert");
    } else if(tree.contains(key)!=set.contains(key)) throw new AssertionError("target search");
    tree.validate();
    for(int value=-40;value<=40;value++) {
      if(tree.contains(value)!=set.contains(value)) throw new AssertionError("search");
      if(tree.insert(value)!=set.add(value)) throw new AssertionError("sequential insert");
      tree.validate();
      String before=tree.shape();
      if(tree.insert(value)) throw new AssertionError("duplicate return");
      if(!tree.shape().equals(before)) throw new AssertionError("duplicate shape");
    }
  }
  public static void main(String[] args){${calls}}
}`,
      )
      const compile = spawnSync(
        'javac',
        [
          '--release',
          '11',
          '-Xlint:all',
          '-d',
          directory,
          'src/lessons/MultiwayTreeLesson.java',
          join(directory, 'CheckMultiway.java'),
        ],
        { encoding: 'utf8', timeout: 30000 },
      )
      assert.equal(compile.status, 0, compile.stderr)
      assert.equal(compile.stderr, '')
      const run = spawnSync('java', ['-cp', directory, 'CheckMultiway'], {
        encoding: 'utf8',
        timeout: 20000,
        maxBuffer: 8 * 1024 * 1024,
      })
      assert.equal(run.status, 0, run.stderr)
      assert.deepEqual(
        run.stdout.trim().split(/\r?\n/),
        cases.flatMap(({ type, values, operation, key }) => {
          const final = multiwayTrace(values, type, operation, key).at(-1)
          return [String(final.result), shape(final.tree), String(final.splits)]
        }),
      )
      assert.equal(readFileSync(join(directory, 'MultiwayTreeLesson.class')).readUInt16BE(6), 55)
    } finally {
      rmSync(directory, { recursive: true, force: true })
    }
  },
)
