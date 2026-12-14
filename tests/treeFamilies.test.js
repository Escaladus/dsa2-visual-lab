import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import test from 'node:test'
import { bstPresets, bstTrace, bstShape } from '../src/utils/bstLesson.js'
import { treeFamilyTranslations } from '../src/i18n/treeFamilies.js'

test('BST scenarios distinguish leaf, one-child and two-child deletion and expose translations', () => {
  for (const [preset, key, event] of [
    ['branching', 1, 'removed'],
    ['singleChild', 6, 'promoted'],
    ['branching', 4, 'removedSuccessor'],
  ]) {
    const steps = bstTrace(bstPresets[preset], 'delete', key)
    assert.equal(steps.at(-1).event, event)
    assert.equal(steps[0].tree.key, 4)
    for (const labels of Object.values(treeFamilyTranslations)) {
      for (const step of steps) assert.ok(labels.events[step.event])
    }
  }
  assert.equal(bstTrace(bstPresets.branching, 'search', 7).at(-1).visited.length, 3)
  assert.equal(bstTrace(bstPresets.chain, 'search', 7).at(-1).visited.length, 7)
  const duplicate = bstTrace(bstPresets.branching, 'insert', 4)
  assert.equal(bstShape(duplicate[0].tree), bstShape(duplicate.at(-1).tree))
})

test('Deleting the last BST node describes the empty root rather than a nonexistent parent', () => {
  const steps = bstTrace([4], 'delete', 4)
  assert.equal(steps.at(-1).event, 'emptied')
  assert.equal(steps.at(-1).tree, null)
  assert.equal(steps[0].tree.key, 4, 'Earlier animation frames remain unchanged')
  assert.equal(bstTrace([4, 2], 'delete', 4).at(-1).event, 'promoted')
  assert.equal(bstTrace([], 'delete', 4).at(-1).event, 'missing')
  for (const labels of Object.values(treeFamilyTranslations)) assert.ok(labels.events.emptied)
})

test(
  'BST model matches Java 11 TRA operations and child-parent links',
  {
    skip: spawnSync('javac', ['-version']).status !== 0,
  },
  () => {
    const directory = mkdtempSync(join(tmpdir(), 'dsa-bst-'))
    const jar = resolve('exercises/dfs-reachable/traj.jar')
    try {
      writeFileSync(
        join(directory, 'CheckParents.java'),
        `import fi.uef.cs.tra.BTreeNode;
class CheckParents {
    static void check(BTreeNode<Integer> n, BTreeNode<Integer> p) {
        if (n == null) return;
        if (n.getParent() != p) throw new AssertionError("parent");
        check(n.getLeftChild(), n); check(n.getRightChild(), n);
    }
    public static void main(String[] args) {
        BTreeNode<Integer> root = null;
        for (int key : new int[]{4,2,6,1,3,5,7}) root = TraBstLesson.insert(root,key);
        for (int key : new int[]{4,1,6,7,2,3,5}) {
            root = TraBstLesson.delete(root,key);
            if (root != null) root.setParent(null);
            check(root,null);
        }
    }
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
          'src/lessons/TraBstLesson.java',
          join(directory, 'CheckParents.java'),
        ],
        { encoding: 'utf8' },
      )
      assert.equal(compile.status, 0, compile.stderr)
      assert.equal(compile.stderr, '')
      const classpath = directory + ':' + jar
      for (const values of Object.values(bstPresets)) {
        for (const operation of ['search', 'insert', 'delete', 'min', 'max']) {
          for (const key of [0, 1, 4, 6, 7, 9]) {
            const java = spawnSync(
              'java',
              ['-cp', classpath, 'TraBstLesson', values.join(','), operation, String(key)],
              { encoding: 'utf8' },
            )
            assert.equal(java.status, 0, java.stderr)
            const steps = bstTrace(values, operation, key)
            assert.equal(java.stdout.trim().split('\n').at(-1), bstShape(steps.at(-1).tree))
            if (operation === 'search')
              assert.equal(java.stdout.split('\n')[0], String(values.includes(key)))
          }
        }
      }
      const parents = spawnSync('java', ['-cp', classpath, 'CheckParents'], { encoding: 'utf8' })
      assert.equal(parents.status, 0, parents.stderr)
    } finally {
      rmSync(directory, { recursive: true, force: true })
    }
  },
)
