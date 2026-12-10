export const avlPresets = {
  LR: { values: [30, 10], operation: 'insert', key: 20 },
  LL: { values: [30, 20], operation: 'insert', key: 10 },
  RR: { values: [10, 20], operation: 'insert', key: 30 },
  RL: { values: [10, 30], operation: 'insert', key: 20 },
  deletion: { values: [30, 20, 40, 10, 25], operation: 'delete', key: 40 },
  deepDelete: {
    values: [8, 7, 18, 9, 4, 3, 22, 13, 0, 39, 34, 25, 12, 35],
    operation: 'delete',
    key: 7,
  },
  sorted: { values: [1, 2, 3, 4, 5, 6], operation: 'insert', key: 7 },
  empty: { values: [], operation: 'insert', key: 20 },
}

export const avlHeight = node => node?.height ?? -1
export const avlBalance = node => (node ? avlHeight(node.left) - avlHeight(node.right) : 0)

export function avlTrace(values, operation, key) {
  let root = null
  let nextId = 0
  let tracing = false
  let rotations = 0
  let visits = 0
  const steps = []
  const read = link => (link.parent ? link.parent[link.side] : root)
  const write = (link, node) => {
    if (link.parent) link.parent[link.side] = node
    else root = node
  }
  function record(event, node = null, pattern = null) {
    if (!tracing) return
    steps.push({
      event,
      active: node?.id ?? null,
      key: node?.key ?? null,
      pattern,
      rotations,
      visits,
      tree: structuredClone(root),
    })
  }
  function update(node) {
    node.height = 1 + Math.max(avlHeight(node.left), avlHeight(node.right))
    record('height', node)
  }
  function rotate(link, left) {
    const node = read(link)
    const promoted = left ? node.right : node.left
    if (left) {
      node.right = promoted.left
      promoted.left = node
    } else {
      node.left = promoted.right
      promoted.right = node
    }
    write(link, promoted)
    node.height = 1 + Math.max(avlHeight(node.left), avlHeight(node.right))
    promoted.height = 1 + Math.max(avlHeight(promoted.left), avlHeight(promoted.right))
    if (tracing) rotations++
    record(left ? 'rotateLeft' : 'rotateRight', promoted)
  }
  function rebalance(link) {
    const node = read(link)
    if (!node) return
    update(node)
    const balance = avlBalance(node)
    if (balance > 1) {
      const double = avlBalance(node.left) < 0
      record('unbalanced', node, double ? 'LR' : 'LL')
      if (double) rotate({ parent: node, side: 'left' }, true)
      rotate(link, false)
    } else if (balance < -1) {
      const double = avlBalance(node.right) > 0
      record('unbalanced', node, double ? 'RL' : 'RR')
      if (double) rotate({ parent: node, side: 'right' }, false)
      rotate(link, true)
    } else {
      record('balanced', node)
    }
  }
  function insert(link, value) {
    const node = read(link)
    if (!node) {
      const added = { id: nextId++, key: value, height: 0, left: null, right: null }
      write(link, added)
      record('inserted', added)
      return
    }
    if (tracing) visits++
    record('visit', node)
    if (value === node.key) {
      record('duplicate', node)
      return
    }
    insert({ parent: node, side: value < node.key ? 'left' : 'right' }, value)
    rebalance(link)
  }
  function remove(link, value) {
    const node = read(link)
    if (!node) {
      record('missing')
      return
    }
    if (tracing) visits++
    record('visit', node)
    if (value !== node.key) {
      remove({ parent: node, side: value < node.key ? 'left' : 'right' }, value)
    } else if (node.left && node.right) {
      let successor = node.right
      while (successor.left) {
        if (tracing) visits++
        record('successor', successor)
        successor = successor.left
      }
      if (tracing) visits++
      record('successor', successor)
      node.key = successor.key
      record('copy', node)
      remove({ parent: node, side: 'right' }, successor.key)
    } else {
      write(link, node.left ?? node.right)
      record('removed', node.left ?? node.right)
      return
    }
    rebalance(link)
  }

  const rootLink = { parent: null }
  for (const value of values) insert(rootLink, value)
  tracing = true
  record('start')
  if (operation === 'insert') insert(rootLink, key)
  else remove(rootLink, key)
  record('done', root)
  return steps
}

export function avlInorder(node) {
  return node ? [...avlInorder(node.left), node.key, ...avlInorder(node.right)] : []
}
