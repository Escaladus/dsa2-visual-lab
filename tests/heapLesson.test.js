import assert from 'node:assert/strict'
import test from 'node:test'
import { spawnSync } from 'node:child_process'
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { delimiter, join, resolve } from 'node:path'
import {
  createHeapOperation,
  createHeapState,
  heapExamples,
  heapLabReducer,
  heapRelations,
  isHeap,
  pollHistory,
} from '../src/utils/heapAlgorithms.js'
import { heapOperationCode } from '../src/utils/heapCode.js'
import { dictionaries, formatMessage } from '../src/i18n/index.js'
import { heapLessonTranslations } from '../src/i18n/heapLesson.js'

const source = readFileSync('src/lessons/HeapOperationsLesson.java', 'utf8')
const sorted = (values, mode) => [...values].sort((a, b) => (mode === 'min' ? a - b : b - a))
const values = nodes => nodes.map(node => node.value)
const finish = state => heapLabReducer(state, { type: 'SEEK', index: state.frames.length - 1 })

test('Both heap modes agree with a sorted multiset across mixed operations and own every frame', () => {
  for (const mode of ['min', 'max']) {
    let nodes = []
    let bag = []
    let seed = 49
    const random = () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0)
    for (let i = 0; i < 600; i++) {
      const operation = nodes.length === 15 ? 'poll' : ['offer', 'peek', 'poll'][random() % 3]
      const value = (random() % 21) - 10
      const before = structuredClone(nodes)
      const frames = createHeapOperation(nodes, operation, { id: i, value }, mode)
      const final = frames.at(-1)
      assert.equal(final.returned, true)
      for (const frame of frames.slice(0, -1)) assert.equal(frame.returned, false)
      if (operation === 'offer') bag.push(value)
      else {
        const expected = sorted(bag, mode)[0] ?? null
        assert.equal(final.result.value, expected)
        if (operation === 'poll' && bag.length) bag.splice(bag.indexOf(expected), 1)
      }
      assert.deepEqual(nodes, before)
      nodes = final.nodes
      assert.deepEqual(sorted(values(nodes), mode), sorted(bag, mode))
      assert.ok(isHeap(nodes, mode))
      const code = heapOperationCode(source, operation)
      frames.forEach((frame, index) => {
        assert.equal(frame.valid, isHeap(frame.nodes, mode))
        assert.equal(new Set(frame.nodes.map(node => node.id)).size, frame.nodes.length)
        assert.equal(frame.operation, operation)
        assert.equal(frame.mode, mode)
        assert.ok(code.lines[frame.message.key], 'Every operation frame has a real Java line')
        if (index) {
          assert.ok(frame.comparisons >= frames[index - 1].comparisons)
          assert.ok(frame.swaps >= frames[index - 1].swaps)
          assert.notEqual(frame.nodes, frames[index - 1].nodes)
        }
        for (const dictionary of Object.values(dictionaries)) {
          assert.doesNotMatch(
            formatMessage(dictionary.heap.messages[frame.message.key], frame.message.values),
            /\{\w+\}|undefined/,
          )
        }
      })
      const height = Math.floor(Math.log2(Math.max(before.length, nodes.length, 1)))
      assert.ok(final.swaps <= height)
      assert.ok(final.comparisons <= 2 * height)
    }
  }
})

test('Negating keys mirrors min/max repairs, including equal children and duplicates', () => {
  for (const input of [[], [5], [2, 5, 5], heapExamples.min, [0, 0, 0, 0, 0]]) {
    const nodes = input.map((value, id) => ({ id, value }))
    for (const operation of ['offer', 'peek', 'poll']) {
      const min = createHeapOperation(nodes, operation, { id: 20, value: -7 })
      const max = createHeapOperation(
        nodes.map(node => ({ ...node, value: -node.value })),
        operation,
        { id: 20, value: 7 },
        'max',
      )
      assert.equal(min.length, max.length)
      min.forEach((frame, i) => {
        assert.equal(frame.message.key, max[i].message.key)
        assert.equal(frame.comparisons, max[i].comparisons)
        assert.equal(frame.swaps, max[i].swaps)
        assert.deepEqual(
          frame.nodes.map(node => node.id),
          max[i].nodes.map(node => node.id),
        )
        assert.deepEqual(
          frame.nodes.map(node => -node.value),
          values(max[i].nodes),
        )
      })
    }
  }
})

test('Changing mode stops playback and resets the example; undo, empty and duplicate examples respect max order', () => {
  let state = heapLabReducer(createHeapState(), { type: 'POLL' })
  state = heapLabReducer(state, { type: 'PLAY' })
  state = heapLabReducer(state, { type: 'MODE', mode: 'max' })
  assert.equal(state.playing, false)
  assert.equal(state.mode, 'max')
  assert.equal(state.frames[0].nodes[0].value, 9)
  assert.deepEqual(pollHistory(state), [])
  assert.deepEqual(sorted(values(state.frames[0].nodes), 'min'), sorted(heapExamples.min, 'min'))
  state = finish(heapLabReducer(state, { type: 'OFFER', value: 10 }))
  assert.equal(state.frames.at(-1).nodes[0].value, 10)
  state = heapLabReducer(state, { type: 'CANCEL' })
  assert.equal(state.frames[0].nodes[0].value, 9)
  assert.equal(state.frames[0].mode, 'max')
  state = heapLabReducer(state, { type: 'DUPLICATES' })
  for (const value of [5, 5, 2, null]) {
    state = finish(heapLabReducer(state, { type: 'POLL' }))
    assert.equal(state.frames.at(-1).result.value, value)
  }
  assert.deepEqual(pollHistory(state), [5, 5, 2])
  state = heapLabReducer(state, { type: 'EMPTY' })
  assert.equal(state.mode, 'max')
  assert.deepEqual(state.frames[0].nodes, [])
  state = heapLabReducer(state, { type: 'RESET' })
  assert.deepEqual(values(state.frames[0].nodes), heapExamples.max)
  assert.throws(() => createHeapState([], 'unknown'))
})

test('Index links cover root, only-child, leaves and every array position', () => {
  assert.equal(heapRelations(0, 0), null)
  assert.equal(heapRelations(-1, 6), null)
  assert.equal(heapRelations(null, 6), null)
  assert.deepEqual(heapRelations(0, 1), { parent: null, left: null, right: null })
  assert.deepEqual(heapRelations(2, 6), { parent: 0, left: 5, right: null })
  for (let n = 1; n <= 15; n++)
    for (let i = 0; i < n; i++) {
      const links = heapRelations(i, n)
      for (const side of ['left', 'right'])
        if (links[side] !== null) {
          assert.equal(heapRelations(links[side], n).parent, i)
        }
      assert.equal(links.parent === null, i === 0)
      assert.equal(links.left === null, i >= Math.floor(n / 2))
    }
})

test('All added heap explanations have matching RU/FI/EN structures', () => {
  const compare = (a, b) => {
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
  compare(heapLessonTranslations.ru, heapLessonTranslations.en)
  compare(heapLessonTranslations.ru, heapLessonTranslations.fi)
})

test(
  'Java 11 teaching operations match values, layouts and counts; real TRA min/max queues retain duplicates',
  {
    skip: spawnSync('javac', ['-version']).status !== 0,
  },
  () => {
    const directory = mkdtempSync(join(tmpdir(), 'dsa-heap-modes-'))
    const jar = resolve('exercises/dfs-reachable/traj.jar')
    const calls = []
    const expected = []
    try {
      for (const mode of ['min', 'max']) {
        for (const input of [
          [],
          [5],
          [5, 5],
          sorted([0, -5, 3, 3, -9, 7], mode),
          heapExamples[mode],
        ]) {
          for (const operation of ['offer', 'peek', 'poll']) {
            for (const key of [-10, 0, 10]) {
              const frame = createHeapOperation(
                input.map((value, id) => ({ id, value })),
                operation,
                { id: 20, value: key },
                mode,
              ).at(-1)
              calls.push(
                `HeapOperationsLesson.main(new String[]{"${mode}","${input.join(',')}","${operation}","${key}"});`,
              )
              expected.push(
                String(frame.result.value),
                `[${values(frame.nodes).join(', ')}]`,
                `${frame.comparisons},${frame.swaps}`,
              )
              calls.push(
                `System.out.println(TraHeapModesLesson.drain(${mode === 'min'},new int[]{${values(frame.nodes).join(',')}}));`,
              )
              expected.push(`[${sorted(values(frame.nodes), mode).join(', ')}]`)
            }
          }
        }
      }
      writeFileSync(
        join(directory, 'CheckHeapModes.java'),
        `class CheckHeapModes {public static void main(String[] args){${calls.join('\n')}}}`,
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
          'src/lessons/HeapOperationsLesson.java',
          'src/lessons/TraHeapModesLesson.java',
          join(directory, 'CheckHeapModes.java'),
        ],
        { encoding: 'utf8', timeout: 30000 },
      )
      assert.equal(compile.status, 0, compile.stderr)
      assert.equal(compile.stderr, '')
      const run = spawnSync('java', ['-cp', directory + delimiter + jar, 'CheckHeapModes'], {
        encoding: 'utf8',
        timeout: 10000,
      })
      assert.equal(run.status, 0, run.stderr)
      assert.deepEqual(run.stdout.trim().split(/\r?\n/), expected)
      assert.equal(readFileSync(join(directory, 'HeapOperationsLesson.class')).readUInt16BE(6), 55)
    } finally {
      rmSync(directory, { recursive: true, force: true })
    }
  },
)
