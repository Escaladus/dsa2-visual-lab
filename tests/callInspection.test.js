import assert from 'node:assert/strict'
import test from 'node:test'
import { dfsExamples, dfsLine } from '../src/data/recursiveDfs.js'
import { indexCallMoments, inspectCall } from '../src/utils/callInspection.js'
import { createRecursionTrace } from '../src/utils/recursionAlgorithms.js'
import { createRecursiveDfsTrace } from '../src/utils/recursiveDfs.js'

const viewAt = (frames, id = 0) => {
  const moments = indexCallMoments(frames)
  return (key, predicate = () => true) => {
    const index = frames.findIndex(step => step.message.key === key && predicate(step))
    assert.ok(index >= 0, key)
    return inspectCall(frames, moments, index, id)
  }
}

test('the selected factorial frame receives a child result before computing or returning its own', () => {
  const frames = createRecursionTrace('factorial', 4)
  const at = viewAt(frames)
  const waiting = at('waitFactorial', step => step.current === 0)
  assert.equal(waiting.node.locals.child, null)
  assert.equal(waiting.node.result, null)
  assert.equal(waiting.pendingChild, null)
  const descendant = at('testBase', step => step.current === 2)
  assert.equal(descendant.pendingChild.id, 1)
  assert.equal(descendant.node.status, 'waiting')
  assert.equal(descendant.currentEvent.message.key, 'waitFactorial')
  assert.equal(frames[descendant.next].message.key, 'return')
  const transfer = at('return', step => step.returned.to === 0)
  assert.equal(transfer.incoming.value, 6)
  assert.equal(transfer.node.locals.child, null)
  const resumed = at('receiveFactorial', step => step.current === 0)
  assert.deepEqual(resumed.node.locals, { n: 4, child: 6 })
  assert.equal(resumed.node.result, null)
  assert.equal(resumed.currentEvent.line, 3)
  assert.equal(at('multiply', step => step.current === 0).node.result, 24)
  const finished = at('done')
  assert.equal(finished.node.status, 'done')
  assert.deepEqual(finished.step.stack, [])
  assert.equal(finished.node.result, 24)
  assert.ok(
    finished.seen.every(index => frames[index].current === 0 || frames[index].returned?.to === 0),
  )
})

test('Fibonacci keeps the left result while waiting for the right and preserves distinct call IDs on rewind', () => {
  const frames = createRecursionTrace('fibonacci', 4)
  const at = viewAt(frames)
  const right = at('waitRight', step => step.current === 0)
  assert.deepEqual(right.node.locals, { n: 4, left: 2, right: null })
  assert.equal(right.node.continuation.line, 4)
  assert.equal(right.node.result, null)
  assert.equal(at('add', step => step.current === 0).node.result, 3)
  const repeated = frames.at(-1).nodes.filter(node => node.n === 2)
  assert.deepEqual(
    repeated.map(node => node.id),
    [2, 6],
  )
  const view = viewAt(frames, repeated[1].id)
  const rewound = view('waitRight', step => step.current === 0)
  assert.equal(rewound.node, null)
  assert.deepEqual(rewound.seen, [])
  assert.equal(frames[rewound.first].current, repeated[1].id)
  const zero = frames.at(-1).nodes.find(node => node.n === 0)
  const base = viewAt(frames, zero.id)('base', step => step.current === zero.id)
  assert.equal(base.node.result, 0)
  assert.deepEqual(base.node.locals, { n: 0 })
})

test('a DFS caller keeps its iterator position while its child changes shared state', () => {
  const frames = createRecursiveDfsTrace(dfsExamples.cycle.graph)
  const at = viewAt(frames)
  assert.equal(at('enter').node.cursor, null)
  assert.equal(at('iterator').node.cursor, 0)
  const wait = at('wait', step => step.current === 0)
  assert.deepEqual(wait.node.locals, { v: 0, i: 0, next: 1 })
  assert.equal(wait.node.cursor, 1)
  const transfer = at('return', step => step.returned.to === 0)
  assert.equal(transfer.incoming.value, null)
  assert.equal(transfer.node.cursor, 1)
  assert.deepEqual(transfer.node.locals, wait.node.locals)
  assert.deepEqual(transfer.step.visited, [true, true, true, true])
  assert.deepEqual(transfer.step.pre, [0, 1, 2, 3])
  assert.deepEqual(transfer.step.post, [2, 3, 1])
  const resume = at('resume', step => step.current === 0)
  assert.equal(resume.node.locals.i, 0)
  assert.equal(resume.currentEvent.line, dfsLine('dfs', 'dfs(next,'))
  const advancing = at('advance', step => step.current === 0)
  assert.deepEqual(advancing.node.locals, { v: 0, i: 1 })
  assert.equal(advancing.node.cursor, 1)
  const next = at('neighbor', step => step.current === 0 && step.message.values.next === 2)
  assert.deepEqual(next.node.locals, { v: 0, i: 1, next: 2 })
  assert.equal(next.node.cursor, 2)
  assert.equal(at('skip', step => step.current === 0).currentEvent.message.values.next, 2)
})
