export const bstPresets = {
  branching: [4, 2, 6, 1, 3, 5, 7],
  chain: [1, 2, 3, 4, 5, 6, 7],
  singleChild: [4, 2, 6, 5],
  empty: [],
}

export function buildBst(values) {
  let root = null
  let nextId = 0
  for (const key of values) {
    const node = { id: nextId++, key, left: null, right: null }
    if (!root) {
      root = node
      continue
    }
    let current = root
    while (current.key !== key) {
      const side = key < current.key ? 'left' : 'right'
      if (!current[side]) {
        current[side] = node
        break
      }
      current = current[side]
    }
  }
  return root
}

export function bstShape(node) {
  return node ? `${node.key}(${bstShape(node.left)},${bstShape(node.right)})` : '.'
}

export function bstHeight(node) {
  return node ? 1 + Math.max(bstHeight(node.left), bstHeight(node.right)) : -1
}

export function bstTrace(values, operation, key) {
  let root = buildBst(values)
  let visited = []
  const steps = []
  const record = (event, node = null, result = null) => {
    steps.push({
      event,
      active: node?.id ?? null,
      tree: structuredClone(root),
      visited: [...visited],
      result,
    })
  }
  record('start')
  let parent = null
  let side = null
  let node = root
  if (operation === 'min' || operation === 'max') {
    const direction = operation === 'min' ? 'left' : 'right'
    while (node) {
      visited.push(node.id)
      record('visitExtreme', node)
      if (!node[direction]) {
        record('found', node, node.key)
        return steps
      }
      node = node[direction]
    }
    record('missing')
    return steps
  }
  while (node && node.key !== key) {
    visited.push(node.id)
    record('visit', node)
    parent = node
    side = key < node.key ? 'left' : 'right'
    record(side, node)
    node = node[side]
  }
  if (node) {
    visited.push(node.id)
    record('found', node, node.key)
  }
  if (operation === 'search') {
    if (!node) record('missing')
    return steps
  }
  if (operation === 'insert') {
    if (node) {
      record('duplicate', node)
      return steps
    }
    const ids = steps[0].tree ? values.length : 0
    const added = { id: ids, key, left: null, right: null }
    if (!parent) root = added
    else parent[side] = added
    record('inserted', added)
    return steps
  }
  if (!node) {
    record('missing')
    return steps
  }
  if (node.left && node.right) {
    let successorParent = node
    let successor = node.right
    while (successor.left) {
      visited.push(successor.id)
      record('successor', successor)
      successorParent = successor
      successor = successor.left
    }
    visited.push(successor.id)
    record('successor', successor)
    node.key = successor.key
    record('copy', node)
    if (successorParent === node) successorParent.right = successor.right
    else successorParent.left = successor.right
    record('removedSuccessor', node)
  } else {
    const replacement = node.left ?? node.right
    if (!parent) root = replacement
    else parent[side] = replacement
    record(replacement ? 'promoted' : parent ? 'removed' : 'emptied', replacement)
  }
  return steps
}
