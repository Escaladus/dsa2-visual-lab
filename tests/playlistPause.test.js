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

const playlistFilename = 'PlaylistPause.java'
const template = readFileSync(
  new URL('../src/exercises/PlaylistPause.java', import.meta.url),
  'utf8',
)
const solution = `static void insertPause(List<String> tracks) {
    ListIterator<String> it = tracks.listIterator();
    String previous = null;
    while (it.hasNext()) {
        String current = it.next();
        if (current.equals(previous)) {
            it.previous();
            it.add("pause");
            return;
        }
        previous = current;
    }
}`

test('Playlist exercise wraps the method and maps compiler lines back to the editor', () => {
  const starter = javaLessonExcerpt(template)
  const { source, lineOffset } = exerciseProgram(template, starter)
  assert.equal(source.split('\n')[lineOffset], starter.split('\n')[0])
  assert.deepEqual(
    readExerciseCompilerError(
      `/str/PlaylistPause.java:${lineOffset + 2}: error: ';' expected`,
      playlistFilename,
      lineOffset,
      starter,
    ),
    { kind: 'compile', line: 2, detail: "';' expected" },
  )
  assert.equal(readExerciseReport('DSA_JAVA_EXERCISE passed a'), null)
})

test(
  'Playlist checker runs Java 11 code and reports wrong cursor position and exceptions',
  { skip: spawnSync('java', ['-version']).status !== 0 },
  () => {
    const directory = mkdtempSync(join(tmpdir(), 'dsa-playlist-pause-'))
    try {
      const file = join(directory, playlistFilename)
      function check(method) {
        const { source } = exerciseProgram(template, method)
        writeFileSync(file, source)
        const result = spawnSync('java', ['--source', '11', file, '--browser'], {
          encoding: 'utf8',
          timeout: 10000,
        })
        assert.equal(result.status, 0, result.stderr)
        return readExerciseReport(result.stdout.trim())
      }

      assert.deepEqual(check(solution), { kind: 'passed', total: 6 })
      assert.deepEqual(check(solution.replace('it.previous();', '')), {
        kind: 'mismatch',
        input: '[jazz, rock, rock, pop]',
        expected: '[jazz, rock, pause, rock, pop]',
        actual: '[jazz, rock, rock, pause, pop]',
      })
      assert.deepEqual(
        check(
          'static void insertPause(List<String> tracks) { throw new IllegalStateException(); }',
        ),
        {
          kind: 'exception',
          input: '[jazz, rock, rock, pop]',
          detail: 'java.lang.IllegalStateException',
        },
      )
    } finally {
      rmSync(directory, { recursive: true, force: true })
    }
  },
)
