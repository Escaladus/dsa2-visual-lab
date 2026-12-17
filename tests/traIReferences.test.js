import assert from 'node:assert/strict'
import test from 'node:test'
import { traIHandout, traISections } from '../src/data/traIHandout.js'
import { topics } from '../src/data/topics.js'
import { traIReferenceTranslations } from '../src/i18n/traIReferences.js'
import { avlBalance, avlTrace } from '../src/utils/avlLesson.js'
import { heapRelations } from '../src/utils/heapAlgorithms.js'

test('TRA I citations identify the supplied edition and stay within its printed page range', () => {
  assert.equal(traIHandout.filename, 'traI_runko.pdf')
  assert.equal(traIHandout.author, 'Simo Juvaste')
  assert.equal(traIHandout.date, '2026-11-24')
  assert.equal(traIHandout.pageCount, 110)
  assert.equal(traIHandout.courseUrl, 'https://moodle.uef.fi/course/view.php?id=883')
  assert.equal(traISections.trees.pages, '41–52, 95–97, 105–108')
  assert.equal(traISections['algorithm-design'].contributor, 'Matti Nykänen (§1.5)')
  const topicIds = new Set(topics.map(topic => topic.id))
  for (const [id, reference] of Object.entries(traISections)) {
    assert.ok(topicIds.has(id))
    assert.ok(reference.section)
    for (const range of reference.pages.split(', ')) {
      const [from, to = from] = range.split('–').map(Number)
      assert.ok(from >= 1 && from <= to && to <= traIHandout.pageCount, id)
    }
  }
  for (const id of [
    'graph-dfs',
    'graph-bfs',
    'shortest-paths',
    'mst',
    'graph-analysis',
    'string-matching',
    'external-memory',
  ]) {
    assert.equal(
      traISections[id],
      undefined,
      'Do not attribute DSA II algorithms to detailed TRA I coverage',
    )
  }
})

test('All source notes have matching RU/FI/EN keys and nonempty text', () => {
  for (const labels of Object.values(traIReferenceTranslations)) {
    assert.deepEqual(Object.keys(labels), Object.keys(traIReferenceTranslations.en))
    for (const value of Object.values(labels)) assert.ok(typeof value === 'string' && value.trim())
    assert.ok(labels.avlNote.includes('h(right) − h(left)'))
    assert.ok(labels.avlNote.includes('BF = h(left) − h(right)'))
    assert.ok(labels.heapNote.includes('A[1]'))
    assert.ok(labels.heapNote.includes('a[0]'))
  }
})

test('Documented sign and index conversions describe the actual visual models', () => {
  const steps = avlTrace([30, 20], 'insert', 10)
  const overflow = steps.find(step => step.event === 'unbalanced')
  assert.equal(avlBalance(overflow.tree), 2)
  assert.ok(steps.some(step => step.event === 'rotateRight'))
  assert.equal(-avlBalance(overflow.tree), -2)
  for (let zeroBased = 0; zeroBased < 7; zeroBased++) {
    const oneBased = zeroBased + 1
    const links = heapRelations(zeroBased, 15)
    assert.equal(links.left + 1, 2 * oneBased)
    assert.equal(links.right + 1, 2 * oneBased + 1)
    if (zeroBased > 0) assert.equal(links.parent + 1, Math.floor(oneBased / 2))
  }
})
