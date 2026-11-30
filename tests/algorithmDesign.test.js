import assert from 'node:assert/strict'
import test from 'node:test'
import {
  designGraph,
  designPathSteps,
  designTargets,
  firstDfsPath,
} from '../src/data/algorithmDesign.js'
import { algorithmDesignTranslations } from '../src/i18n/algorithmDesign.js'
import { formatMessage } from '../src/i18n/index.js'

test('the design trace records parents before enqueueing and keeps the first parent on a repeat', () => {
  const steps = designPathSteps(2)
  const queueChanges = steps
    .filter(({ phase }) => ['init', 'dequeue', 'enqueue'].includes(phase))
    .map(({ snapshot }) => snapshot.queue)
  assert.deepEqual(queueChanges, [[0], [], [1], [1, 2], [1, 2, 3], [2, 3], [3], []])
  const adoptions = steps.filter(({ phase }) => phase === 'adopt')
  assert.deepEqual(
    adoptions.map(({ values }) => values.to),
    [1, 2, 3],
  )
  for (const entry of adoptions) {
    const { from, to } = entry.values
    assert.equal(entry.snapshot.parent[to], from)
    assert.ok(designGraph.graph[from].includes(to))
    assert.ok(!entry.snapshot.queue.includes(to))
    const enqueued = steps[steps.indexOf(entry) + 1]
    assert.equal(enqueued.phase, 'enqueue')
    assert.deepEqual(enqueued.snapshot.queue, [...entry.snapshot.queue, to])
  }
  const repeated = steps.filter(({ phase }) => phase === 'bfsSkip')
  assert.deepEqual(
    repeated.map(({ values }) => [values.v, values.next]),
    [
      [1, 2],
      [3, 2],
    ],
  )
  for (const { snapshot } of repeated) assert.equal(snapshot.parent[2], 0)
})

test('the DFS counterexample and three BFS results follow directed edges', () => {
  assert.deepEqual(firstDfsPath, [0, 1, 2])
  assert.deepEqual(
    designTargets.map(target => designPathSteps(target).at(-1).path),
    [[0, 2], [], [0]],
  )
  const [first, second] = designPathSteps(2).filter(({ phase }) => phase === 'backtrack')
  assert.deepEqual(first.chain, [2])
  assert.deepEqual(second.chain, [2, 0])
  assert.deepEqual(second.path, [0, 2])
  assert.equal(designPathSteps(4).at(-1).phase, 'unreachable')
})

test('every emitted step has a resolved message in Russian, English and Finnish', () => {
  for (const labels of Object.values(algorithmDesignTranslations)) {
    for (const target of designTargets) {
      for (const { phase, values } of designPathSteps(target)) {
        assert.doesNotMatch(formatMessage(labels.events[phase], values), /\{\w+\}|undefined/)
      }
    }
  }
})
