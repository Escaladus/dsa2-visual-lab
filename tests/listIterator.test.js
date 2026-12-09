import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import test from 'node:test'
import { iteratorScenarios, listIteratorSteps } from '../src/data/listIterator.js'
import { dictionaries } from '../src/i18n/index.js'
import { javaLessonExcerpt } from '../src/utils/javaLesson.js'

const source = readFileSync(
  new URL('../src/examples/ListIteratorExample.java', import.meta.url),
  'utf8',
)
const statements = javaLessonExcerpt(source).split('\n')

test('ListIterator finds c and moves back before inserting b', () => {
  const sourceLines = statements.map(line => line.trim())
  assert.ok(
    listIteratorSteps.every(step => sourceLines.includes(step.statement)),
    'Every highlighted statement occurs in the Java example',
  )
  assert.deepEqual(
    listIteratorSteps.map(({ letters, cursor, returned }) => [
      [...letters.slice(0, cursor), '|', ...letters.slice(cursor)].join(' '),
      returned,
    ]),
    [
      ['| a c d', null],
      ['a | c d', 'a'],
      ['a c | d', 'c'],
      ['a | c d', 'c'],
      ['a b | c d', null],
      ['a b c | d', 'c'],
    ],
  )
})

test('Duplicate values retain distinct identities through removal and replacement', () => {
  const [, first, removed, second, changed, backward, removedAgain, added] =
    iteratorScenarios.edit.steps
  assert.notEqual(first.last, second.last)
  assert.equal(removed.last, null)
  assert.ok(removed.items.some(item => item.id === second.last))
  assert.equal(removed.cursor, first.cursor - 1)
  assert.equal(changed.last, second.last)
  assert.equal(backward.last, changed.last)
  assert.equal(removedAgain.last, null)
  assert.equal(removedAgain.cursor, backward.cursor)
  assert.equal(added.last, null)
})

const hasJava = spawnSync('java', ['-version']).status === 0

for (const [id, scenario] of Object.entries(iteratorScenarios)) {
  const { className, steps, forwardOnly } = scenario
  const filename = `${className}.java`
  const javaSource = readFileSync(new URL(`../src/examples/${filename}`, import.meta.url), 'utf8')

  test(`${id}: each displayed frame has a Java line and a message in every language`, () => {
    const sourceLines = javaLessonExcerpt(javaSource)
      .split('\n')
      .map(line => line.trim())
    for (const step of steps) {
      assert.ok(sourceLines.includes(step.statement), step.statement)
      for (const dictionary of Object.values(dictionaries)) {
        const { listIterator } = dictionary
        const labels = id === 'insert' ? listIterator : listIterator.scenarios[id]
        assert.ok(labels.moments[step.id], step.id)
      }
    }
  })

  test(`${id}: frames agree with running Java`, { skip: !hasJava }, () => {
    const directory = mkdtempSync(join(tmpdir(), 'dsa-list-iterator-'))
    try {
      const byStatement = new Map(steps.map(step => [step.statement, step]))
      const instrumented = javaSource
        .split('\n')
        .flatMap(line => {
          const step = byStatement.get(line.trim())
          if (!step) return [line]
          const returned = step.statement.match(/^(?:String|boolean) (\w+) =/)?.[1] ?? '"—"'
          const readOnly = step.id === 'readOnly' || step.id === 'unsupported'
          const list = readOnly ? 'fixed' : 'letters'
          const iterator = readOnly ? 'readOnly' : 'it'
          // Iterator has no index API. Its observable boundary is hasNext().
          const position = forwardOnly
            ? `${iterator}.hasNext()`
            : `${iterator}.previousIndex() + " | " + ${iterator}.nextIndex()`
          return [
            line,
            `        System.out.println("trace " + ${list} + " | " + ${position} + " | " + ${returned});`,
          ]
        })
        .join('\n')
      const file = join(directory, filename)
      writeFileSync(file, instrumented)
      const result = spawnSync('java', ['-Dfile.encoding=UTF-8', '--source', '11', file], {
        encoding: 'utf8',
      })
      assert.equal(result.status, 0, result.stderr)
      assert.deepEqual(
        result.stdout.split(/\r?\n/).filter(line => line.startsWith('trace ')),
        steps.map(({ letters, cursor, returned, error }) => {
          const position = forwardOnly ? cursor < letters.length : `${cursor - 1} | ${cursor}`
          return `trace [${letters.join(', ')}] | ${position} | ${error ?? returned ?? '—'}`
        }),
      )
    } finally {
      rmSync(directory, { recursive: true, force: true })
    }
  })
}
