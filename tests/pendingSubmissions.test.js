import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import test from 'node:test'
import { javaLessonExcerpt } from '../src/utils/javaLesson.js'
import {
  exerciseProgram,
  readExerciseCompilerError,
  readExerciseReport,
} from '../src/utils/browserJavaExercise.js'

const filename = 'PendingSubmissions.java'
const template = readFileSync(
  new URL('../src/exercises/PendingSubmissions.java', import.meta.url),
  'utf8',
)
const solution = `static Set<String> pending(Set<String> enrolled, Set<String> submitted) {
    Set<String> result = new HashSet<>(enrolled);
    result.removeAll(submitted);
    return result;
}`
const exampleInput = 'enrolled = {Aino, Mika, Olli}\nsubmitted = {Mika}'

test(
  'The Set checker validates set difference independently of iteration order',
  { skip: spawnSync('java', ['-version']).status !== 0 },
  () => {
    const directory = mkdtempSync(join(tmpdir(), 'dsa-pending-submissions-'))
    try {
      const file = join(directory, filename)
      function run(method) {
        const { source } = exerciseProgram(template, method)
        writeFileSync(file, source)
        return spawnSync('java', ['--source', '11', file, '--browser'], {
          encoding: 'utf8',
          timeout: 10000,
        })
      }

      const correct = run(solution)
      assert.equal(correct.status, 0, correct.stderr)
      assert.deepEqual(readExerciseReport(correct.stdout.trim()), { kind: 'passed', total: 6 })

      const reverseOrder =
        run(`static Set<String> pending(Set<String> enrolled, Set<String> submitted) {
    Set<String> result = new java.util.TreeSet<>(java.util.Comparator.reverseOrder());
    for (String name : enrolled) {
        if (!submitted.contains(name)) result.add(name);
    }
    return result;
}`)
      assert.equal(reverseOrder.status, 0, reverseOrder.stderr)
      assert.deepEqual(readExerciseReport(reverseOrder.stdout.trim()), { kind: 'passed', total: 6 })

      const wrong = run(solution.replace('removeAll', 'addAll'))
      assert.equal(wrong.status, 0, wrong.stderr)
      assert.deepEqual(readExerciseReport(wrong.stdout.trim()), {
        kind: 'mismatch',
        input: exampleInput,
        expected: '{Aino, Olli}',
        actual: '{Aino, Mika, Olli}',
      })

      const mutation = run(solution.replace('result.removeAll', 'enrolled.removeAll'))
      assert.equal(mutation.status, 0, mutation.stderr)
      assert.deepEqual(readExerciseReport(mutation.stdout.trim()), {
        kind: 'exception',
        input: exampleInput,
        detail: 'java.lang.UnsupportedOperationException',
      })

      const alias = run(
        solution.replace('return result;', 'return submitted.isEmpty() ? enrolled : result;'),
      )
      assert.equal(alias.status, 0, alias.stderr)
      assert.deepEqual(readExerciseReport(alias.stdout.trim()), {
        kind: 'mismatch',
        input: 'enrolled = {Aino, Olli}\nsubmitted = {}',
        expected: '{Aino, Olli}',
        actual: '{Aino, Olli} (input set returned)',
      })

      const starter = javaLessonExcerpt(template)
      const unfinished = run(starter)
      assert.equal(unfinished.status, 0, unfinished.stderr)
      assert.equal(readExerciseReport(unfinished.stdout.trim()).actual, '{}')

      const invalid = solution.replace(
        'result.removeAll(submitted);',
        'result.removeAll(submitted)',
      )
      const compiled = run(invalid)
      assert.notEqual(compiled.status, 0)
      assert.deepEqual(
        readExerciseCompilerError(
          compiled.stderr,
          filename,
          exerciseProgram(template, invalid).lineOffset,
          invalid,
        ),
        { kind: 'compile', line: 3, detail: "';' expected" },
      )
    } finally {
      rmSync(directory, { recursive: true, force: true })
    }
  },
)
