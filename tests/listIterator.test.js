import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import test from 'node:test'
import { listIteratorSteps } from '../src/data/listIterator.js'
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

test(
  'Each animation step agrees with the actual Java ListIterator state',
  {
    skip: spawnSync('java', ['-version']).status === 0 ? false : 'JDK 11+ is required',
  },
  () => {
    const directory = mkdtempSync(join(tmpdir(), 'dsa-list-iterator-'))
    try {
      // Print the list, both cursor indices and the value assigned by each call.
      const operations = new Set(listIteratorSteps.map(step => step.statement))
      const trace = statements.flatMap(statement => {
        if (!operations.has(statement.trim())) return [statement]
        const returned = statement.trim().match(/^String (\w+) =/)?.[1] ?? '"—"'
        return [
          statement,
          `${statement.match(/^ */)[0]}System.out.println("trace " + letters + " | " + it.previousIndex() + " | " + it.nextIndex() + " | " + ${returned});`,
        ]
      })
      const file = join(directory, 'ListIteratorTrace.java')
      writeFileSync(
        file,
        `import java.util.*;
class ListIteratorTrace {
    public static void main(String[] args) {
        ${trace.join('\n        ')}
    }
}
`,
      )
      const result = spawnSync('java', ['-Dfile.encoding=UTF-8', '--source', '11', file], {
        encoding: 'utf8',
      })
      assert.equal(result.status, 0, result.stderr)
      assert.deepEqual(
        result.stdout.split(/\r?\n/).filter(line => line.startsWith('trace ')),
        listIteratorSteps.map(
          ({ letters, cursor, returned }) =>
            `trace [${letters.join(', ')}] | ${cursor - 1} | ${cursor} | ${returned ?? '—'}`,
        ),
      )
    } finally {
      rmSync(directory, { recursive: true, force: true })
    }
  },
)
