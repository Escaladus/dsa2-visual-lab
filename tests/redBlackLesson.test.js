import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, resolve, delimiter } from 'node:path'
import test from 'node:test'
import { rbBlackHeight, rbPresets, rbTrace } from '../src/utils/redBlackLesson.js'
import { avlInorder } from '../src/utils/avlLesson.js'
import { rbTranslations } from '../src/i18n/redBlackLesson.js'

function validate(node, lower = -Infinity, upper = Infinity) {
  if (!node) return 1
  assert.ok(node.key > lower && node.key < upper)
  if (node.red) {
    assert.ok(!node.left?.red)
    assert.ok(!node.right?.red)
  }
  const left = validate(node.left, lower, node.key)
  const right = validate(node.right, node.key, upper)
  assert.equal(left, right, 'Unequal black heights at ' + node.key)
  return left + (node.red ? 0 : 1)
}
function shape(node) {
  return node ? `${node.key}${node.red ? 'R' : 'B'}(${shape(node.left)},${shape(node.right)})` : '.'
}
let seed = 103
const random = () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0)
const cases = Object.values(rbPresets).map(preset => ({ ...preset }))
for (let i = 0; i < 120; i++) {
  const values = Array.from({ length: random() % 35 }, () => (random() % 40) - 20)
  const key = i % 2 && values.length ? values[random() % values.length] : (random() % 40) - 20
  for (const operation of ['insert', 'delete']) cases.push({ values, key, operation })
}

test('Red-black repair preserves order, covers repair cases and satisfies every invariant at completion', () => {
  const events = new Set()
  for (const { values, operation, key } of cases) {
    const trace = rbTrace(values, operation, key)
    const first = trace[0].tree
    assert.ok(!first?.red)
    validate(first)
    const final = trace.at(-1).tree
    assert.ok(!final?.red)
    assert.equal(rbBlackHeight(final), validate(final))
    const expected = new Set(values)
    if (operation === 'insert') expected.add(key)
    else expected.delete(key)
    assert.deepEqual(
      avlInorder(final),
      [...expected].sort((a, b) => a - b),
    )
    trace.forEach((step, index) => {
      events.add(step.event)
      for (const labels of Object.values(rbTranslations)) assert.ok(labels.events[step.event])
      if (step.event.startsWith('rotate'))
        assert.deepEqual(avlInorder(step.tree), avlInorder(trace[index - 1].tree))
      if (step.extra?.node === null && step.extra.parent !== null) {
        const find = node =>
          !node || node.id === step.extra.parent ? node : (find(node.left) ?? find(node.right))
        assert.equal(find(step.tree)[step.extra.side], null)
      }
    })
  }
  for (const event of [
    'redUncle',
    'inner',
    'outer',
    'redSibling',
    'pushDeficit',
    'nearRed',
    'farRed',
    'removedRed',
    'removedBlack',
    'duplicate',
    'missing',
  ]) {
    assert.ok(events.has(event), event)
  }
})

test('All red-black lesson labels have matching keys in RU/FI/EN', () => {
  function compare(a, b) {
    assert.equal(typeof a, typeof b)
    if (typeof a === 'string') {
      assert.ok(b.trim())
      return
    }
    assert.deepEqual(Object.keys(a), Object.keys(b))
    for (const key of Object.keys(a)) compare(a[key], b[key])
  }
  compare(rbTranslations.ru, rbTranslations.en)
  compare(rbTranslations.ru, rbTranslations.fi)
})

test(
  'Java 11 TRA red-black implementation matches the model and survives repeated deletions',
  {
    skip: spawnSync('javac', ['-version']).status !== 0,
  },
  () => {
    const directory = mkdtempSync(join(tmpdir(), 'dsa-red-black-'))
    const jar = resolve('exercises/dfs-reachable/traj.jar')
    try {
      const calls = cases
        .map(
          ({ values, key, operation }) =>
            `run(new int[]{${values.join(',')}},"${operation}",${key});`,
        )
        .join('\n')
      writeFileSync(
        join(directory, 'CheckRb.java'),
        `class CheckRb {
      static void run(int[] values,String operation,int key) {
        TraRedBlackLesson t=new TraRedBlackLesson();
        for(int value:values){t.insert(value);t.validate();}
        if(operation.equals("insert")) t.insert(key); else t.delete(key);
        t.validate();
        System.out.println(t.shape());
        for(int value:values){t.delete(value);t.validate();}
        t.delete(key); t.validate();
        if(!t.shape().equals(".")) throw new AssertionError("not empty");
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
          '-cp',
          jar,
          '-d',
          directory,
          'src/lessons/TraRedBlackLesson.java',
          join(directory, 'CheckRb.java'),
        ],
        { encoding: 'utf8' },
      )
      assert.equal(compile.status, 0, compile.stderr)
      assert.equal(compile.stderr, '')
      const result = spawnSync('java', ['-cp', directory + delimiter + jar, 'CheckRb'], {
        encoding: 'utf8',
        timeout: 20000,
      })
      assert.equal(result.status, 0, result.stderr)
      assert.deepEqual(
        result.stdout.trim().split(/\r?\n/),
        cases.map(({ values, operation, key }) =>
          shape(rbTrace(values, operation, key).at(-1).tree),
        ),
      )
    } finally {
      rmSync(directory, { recursive: true, force: true })
    }
  },
)
