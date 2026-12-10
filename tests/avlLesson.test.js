import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, resolve, delimiter } from 'node:path'
import test from 'node:test'
import { avlBalance, avlHeight, avlInorder, avlPresets, avlTrace } from '../src/utils/avlLesson.js'
import { bstShape } from '../src/utils/bstLesson.js'
import { avlTranslations } from '../src/i18n/avlLesson.js'

function validate(node, lower = -Infinity, upper = Infinity) {
  if (!node) return -1
  assert.ok(node.key > lower && node.key < upper)
  const left = validate(node.left, lower, node.key)
  const right = validate(node.right, node.key, upper)
  assert.equal(node.height, 1 + Math.max(left, right))
  assert.ok(Math.abs(left - right) <= 1, 'Unbalanced node ' + node.key)
  return node.height
}

test('Four rotations, cached heights, deletion cascades and rewind snapshots', () => {
  for (const [id, preset] of Object.entries(avlPresets)) {
    const steps = avlTrace(preset.values, preset.operation, preset.key)
    validate(steps.at(-1).tree)
    for (let i = 0; i < steps.length; i++) {
      const step = steps[i]
      for (const labels of Object.values(avlTranslations)) assert.ok(labels.events[step.event])
      if (step.event.startsWith('rotate')) {
        assert.deepEqual(avlInorder(step.tree), avlInorder(steps[i - 1].tree))
      }
    }
    if (['LL', 'RR', 'LR', 'RL'].includes(id)) {
      assert.equal(steps.find(step => step.event === 'unbalanced').pattern, id)
      assert.equal(steps.at(-1).tree.key, 20)
      assert.equal(steps.at(-1).rotations, id.length === 2 && id[0] !== id[1] ? 2 : 1)
      assert.deepEqual(
        avlInorder(steps[0].tree),
        [...preset.values].sort((a, b) => a - b),
      )
    }
  }
  const cascade = avlPresets.deepDelete
  assert.equal(
    avlTrace(cascade.values, 'delete', cascade.key).filter(step => step.event === 'unbalanced')
      .length,
    2,
  )
  assert.equal(avlHeight(null), -1)
  assert.equal(avlBalance(null), 0)
})

test(
  'AVL Java 11 TRA implementation matches traces, BST order, parent links and cached heights',
  {
    skip: spawnSync('javac', ['-version']).status !== 0,
  },
  () => {
    let seed = 59
    const random = () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0)
    const cases = Object.values(avlPresets).map(preset => ({ ...preset }))
    for (let i = 0; i < 60; i++) {
      const values = Array.from({ length: random() % 30 }, () => (random() % 40) - 20)
      const key = i % 2 && values.length ? values[random() % values.length] : (random() % 40) - 20
      for (const operation of ['insert', 'delete']) cases.push({ values, key, operation })
    }
    const directory = mkdtempSync(join(tmpdir(), 'dsa-avl-'))
    const jar = resolve('exercises/dfs-reachable/traj.jar')
    try {
      const statements = cases
        .map(
          ({ values, key, operation }) =>
            `run(new int[]{${values.join(',')}}, "${operation}", ${key});`,
        )
        .join('\n')
      writeFileSync(
        join(directory, 'CheckAvl.java'),
        `import fi.uef.cs.tra.BTreeNode;
import java.lang.reflect.Field;
import java.util.Map;
class CheckAvl {
    static int check(BTreeNode<Integer> n, BTreeNode<Integer> p, long lo, long hi, Map<?,?> heights) {
        if (n == null) return -1;
        if (n.getParent() != p || n.getElement() <= lo || n.getElement() >= hi) throw new AssertionError("links/order");
        int left = check(n.getLeftChild(),n,lo,n.getElement(),heights);
        int right = check(n.getRightChild(),n,n.getElement(),hi,heights);
        int height = 1 + Math.max(left,right);
        if (Math.abs(left-right)>1 || !Integer.valueOf(height).equals(heights.get(n))) throw new AssertionError("height/balance");
        return height;
    }
    static void run(int[] values, String operation, int key) throws Exception {
        TraAvlLesson avl = new TraAvlLesson();
        Field field = TraAvlLesson.class.getDeclaredField("heights");
        field.setAccessible(true);
        Map<?,?> heights = (Map<?,?>) field.get(avl);
        BTreeNode<Integer> root = null;
        for (int value : values) {
            root = avl.insert(root,value); root.setParent(null);
            check(root,null,Long.MIN_VALUE,Long.MAX_VALUE,heights);
        }
        root = operation.equals("insert") ? avl.insert(root,key) : avl.delete(root,key);
        if (root != null) root.setParent(null);
        check(root,null,Long.MIN_VALUE,Long.MAX_VALUE,heights);
        System.out.println(TraAvlLesson.shape(root));
        for (int value : values) {
            root = avl.delete(root,value);
            if (root != null) root.setParent(null);
            check(root,null,Long.MIN_VALUE,Long.MAX_VALUE,heights);
        }
        root = avl.delete(root,key);
        if (root != null) throw new AssertionError("remaining key");
    }
    public static void main(String[] args) throws Exception {
        ${statements}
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
          'src/lessons/TraAvlLesson.java',
          join(directory, 'CheckAvl.java'),
        ],
        { encoding: 'utf8' },
      )
      assert.equal(compile.status, 0, compile.stderr)
      assert.equal(compile.stderr, '')
      const result = spawnSync('java', ['-cp', directory + delimiter + jar, 'CheckAvl'], {
        encoding: 'utf8',
        timeout: 20000,
      })
      assert.equal(result.status, 0, result.stderr)
      assert.deepEqual(
        result.stdout.trim().split(/\r?\n/),
        cases.map(({ values, operation, key }) => {
          const trace = avlTrace(values, operation, key)
          validate(trace.at(-1).tree)
          return bstShape(trace.at(-1).tree)
        }),
      )
    } finally {
      rmSync(directory, { recursive: true, force: true })
    }
  },
)
