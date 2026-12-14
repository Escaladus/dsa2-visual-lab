import assert from 'node:assert/strict'
import test from 'node:test'
import { bstTrace } from '../src/utils/bstLesson.js'
import { avlTrace } from '../src/utils/avlLesson.js'
import { rbTrace } from '../src/utils/redBlackLesson.js'

function* permutations(values) {
  if (!values.length) yield []
  for (let i = 0; i < values.length; i++) {
    for (const rest of permutations(values.filter((_, j) => i !== j))) {
      yield [values[i], ...rest]
    }
  }
}

function inspect(node, type, ids = new Set()) {
  if (!node) return { keys: [], height: -1, blackHeight: 1 }
  assert.ok(!ids.has(node.id), 'A snapshot must not repeat a node or contain a cycle')
  ids.add(node.id)
  const left = inspect(node.left, type, ids)
  const right = inspect(node.right, type, ids)
  const height = 1 + Math.max(left.height, right.height)
  if (type === 'AVL') {
    assert.equal(node.height, height, 'Stored heights must match the actual tree')
    assert.ok(Math.abs(left.height - right.height) <= 1, 'Every AVL subtree must be balanced')
  }
  if (type === 'RB') {
    assert.equal(left.blackHeight, right.blackHeight, 'All paths must have equal black counts')
    if (node.red) assert.ok(!node.left?.red && !node.right?.red, 'No adjacent red nodes')
  }
  return {
    keys: [...left.keys, node.key, ...right.keys],
    height,
    blackHeight: left.blackHeight + (node.red ? 0 : 1),
  }
}

test('All small insertion orders and deletion targets preserve BST, AVL and red-black invariants', () => {
  for (let size = 0; size <= 5; size++) {
    for (const values of permutations(Array.from({ length: size }, (_, i) => i - 3))) {
      // Include existing keys, duplicates, zero and absent keys on both sides.
      for (const key of [-4, ...values, 2]) {
        for (const operation of ['insert', 'delete']) {
          const expected = new Set(values)
          if (operation === 'insert') expected.add(key)
          else expected.delete(key)
          for (const [type, trace] of [
            ['BST', bstTrace],
            ['AVL', avlTrace],
            ['RB', rbTrace],
          ]) {
            const steps = trace(values, operation, key)
            const root = steps.at(-1).tree
            assert.deepEqual(
              inspect(root, type).keys,
              [...expected].sort((a, b) => a - b),
            )
            if (type === 'RB') assert.ok(!root?.red, 'The final root must be black')
            for (let i = 0; i < steps.length; i++) {
              // Intermediate deletion frames may temporarily contain a copied successor key.
              // Their topology must still contain each node exactly once.
              const keys = inspect(steps[i].tree).keys
              if (steps[i].event.startsWith('rotate')) {
                assert.deepEqual(
                  keys,
                  inspect(steps[i - 1].tree).keys,
                  'Rotations preserve IN order',
                )
              }
            }
          }
        }
      }
    }
  }
})
