export const multiwayLimits = { 23: 2, 234: 3 }
export const multiwayPresets = {
  23: {
    simple: { values: [10], operation: 'insert', key: 20 },
    leafSplit: { values: [10, 20], operation: 'insert', key: 30 },
    childSplit: { values: [20, 10, 30, 40], operation: 'insert', key: 50 },
    cascade: { values: [10, 20, 30, 40, 50, 60], operation: 'insert', key: 70 },
    search: { values: [10, 20, 30, 40, 50, 60, 70, 80, 90], operation: 'search', key: 50 },
    gap: { values: [10, 20, 30, 40, 50, 60, 70, 80, 90], operation: 'search', key: 45 },
    duplicate: { values: [10, 20, 30], operation: 'insert', key: 20 },
    empty: { values: [], operation: 'insert', key: 10 },
  },
  234: {
    simple: { values: [10], operation: 'insert', key: 20 },
    leafSplit: { values: [10, 20, 30], operation: 'insert', key: 40 },
    childSplit: { values: [30, 10, 20, 40, 50, 60], operation: 'insert', key: 70 },
    cascade: { values: Array.from({ length: 12 }, (_, i) => i + 1), operation: 'insert', key: 13 },
    search: { values: [10, 20, 30, 40, 50, 60, 70, 80, 90], operation: 'search', key: 50 },
    gap: { values: [10, 20, 30, 40, 50, 60, 70, 80, 90], operation: 'search', key: 45 },
    duplicate: { values: [10, 20, 30], operation: 'insert', key: 20 },
    empty: { values: [], operation: 'insert', key: 10 },
  },
}

function maxKeys(type) {
  if (!Object.hasOwn(multiwayLimits, type)) throw new Error('Unknown multiway tree type')
  return multiwayLimits[type]
}
function checkKey(key) {
  if (!Number.isSafeInteger(key)) throw new Error('Multiway keys must be safe integers')
}

function model(values, type) {
  const capacity = maxKeys(type)
  let root = null
  let nextId = 0
  let tracing = false
  let splits = 0
  let result = null
  const steps = []
  const makeNode = (keys, children = []) => ({ id: nextId++, keys, children })
  function record(event, node = null, details = {}) {
    if (!tracing) return
    steps.push({
      event,
      tree: structuredClone(root),
      active: node?.id ?? null,
      splits,
      result,
      ...structuredClone(details),
    })
  }
  function slot(node, key) {
    let index = 0
    while (index < node.keys.length) {
      const compared = node.keys[index]
      record('compare', node, {
        keyIndex: index,
        compared,
        relation: key < compared ? '<' : key > compared ? '>' : '=',
      })
      if (key <= compared) break
      index++
    }
    return index
  }
  function split(node, parent, branch) {
    if (node.keys.length <= capacity) return
    record('overflow', node)
    const middle = Math.floor(node.keys.length / 2)
    const key = node.keys[middle]
    const leftKeys = node.keys.slice(0, middle)
    const rightKeys = node.keys.slice(middle + 1)
    const plan = { key, leftKeys, rightKeys, root: parent === null }
    record('splitPreview', node, { split: { ...plan, preview: true }, keyIndex: middle })
    const right = makeNode(rightKeys, node.children.slice(middle + 1))
    node.keys = leftKeys
    node.children = node.children.slice(0, middle + 1)
    if (parent) {
      parent.keys.splice(branch, 0, key)
      parent.children.splice(branch + 1, 0, right)
    } else {
      root = makeNode([key], [node, right])
    }
    if (tracing) splits++
    record(parent ? 'promoted' : 'newRoot', parent ?? root, {
      split: {
        ...plan,
        preview: false,
        left: node.id,
        right: right.id,
        parent: (parent ?? root).id,
      },
    })
  }
  function insert(node, parent, branch, key) {
    record('visit', node)
    const index = slot(node, key)
    if (node.keys[index] === key) {
      if (tracing) result = false
      record('duplicate', node, { keyIndex: index })
      return false
    }
    if (!node.children.length) {
      node.keys.splice(index, 0, key)
      record('inserted', node, { keyIndex: index })
    } else {
      record('chooseChild', node, { branch: index })
      if (!insert(node.children[index], node, index, key)) return false
      record('ascend', node)
    }
    split(node, parent, branch)
    return true
  }
  function add(key) {
    checkKey(key)
    if (!root) {
      root = makeNode([key])
      record('created', root, { keyIndex: 0 })
      return true
    }
    return insert(root, null, 0, key)
  }
  function search(key) {
    let node = root
    while (node) {
      record('visit', node)
      const index = slot(node, key)
      if (node.keys[index] === key) {
        result = true
        record('found', node, { keyIndex: index })
        return
      }
      if (!node.children.length) {
        result = false
        record('missing', node)
        return
      }
      record('chooseChild', node, { branch: index })
      node = node.children[index]
    }
    result = false
    record('missing')
  }
  for (const key of values) add(key)
  return {
    get tree() {
      return root
    },
    trace(operation, key) {
      checkKey(key)
      if (!['insert', 'search'].includes(operation)) throw new Error('Unknown multiway operation')
      tracing = true
      record('start', root)
      if (operation === 'insert') result = add(key)
      else search(key)
      record('done', root)
      return steps
    },
  }
}

export const buildMultiway = (values, type) => model(values, type).tree
export const multiwayTrace = (values, type, operation, key) =>
  model(values, type).trace(operation, key)

export function multiwayInorder(node) {
  if (!node) return []
  const values = []
  node.keys.forEach((key, index) => {
    values.push(...multiwayInorder(node.children[index]), key)
  })
  values.push(...multiwayInorder(node.children[node.keys.length]))
  return values
}

export function multiwayStats(node) {
  if (!node) return { nodes: 0, keys: 0, height: -1 }
  const children = node.children.map(multiwayStats)
  return {
    nodes: 1 + children.reduce((sum, child) => sum + child.nodes, 0),
    keys: node.keys.length + children.reduce((sum, child) => sum + child.keys, 0),
    height: 1 + Math.max(-1, ...children.map(child => child.height)),
  }
}

// Intermediate insertion frames may overflow capacity while all search intervals stay valid.
export function multiwayValid(tree, type) {
  const capacity = maxKeys(type)
  let leafDepth = null
  const ids = new Set()
  function visit(node, lower, upper, depth) {
    if (ids.has(node.id) || !node.keys.length || node.keys.length > capacity) return false
    ids.add(node.id)
    if (
      !node.keys.every(
        (key, i) =>
          Number.isSafeInteger(key) && key > (i ? node.keys[i - 1] : lower) && key < upper,
      )
    )
      return false
    if (!node.children.length) {
      leafDepth ??= depth
      return depth === leafDepth
    }
    return (
      node.children.length === node.keys.length + 1 &&
      node.children.every((child, i) =>
        visit(child, i ? node.keys[i - 1] : lower, node.keys[i] ?? upper, depth + 1),
      )
    )
  }
  return tree === null || visit(tree, -Infinity, Infinity, 0)
}

export function multiwayInspect(tree, id, lower = -Infinity, upper = Infinity) {
  if (!tree) return null
  if (tree.id === id)
    return {
      node: tree,
      lower,
      upper,
      intervals: tree.children.map((child, i) => ({
        index: i,
        lower: i ? tree.keys[i - 1] : lower,
        upper: tree.keys[i] ?? upper,
        child: child.id,
      })),
    }
  for (let i = 0; i < tree.children.length; i++) {
    const found = multiwayInspect(
      tree.children[i],
      id,
      i ? tree.keys[i - 1] : lower,
      tree.keys[i] ?? upper,
    )
    if (found) return found
  }
  return null
}

export function layoutMultiway(tree) {
  const nodes = []
  const widths = new Map()
  const gap = 22
  function measure(node) {
    const width = Math.max(
      node.keys.length * 44,
      node.children.reduce((sum, child) => sum + measure(child), 0) +
        Math.max(0, node.children.length - 1) * gap,
    )
    widths.set(node.id, width)
    return width
  }
  function place(node, start, depth) {
    const width = widths.get(node.id)
    const x = start + width / 2
    nodes.push({ ...node, x, y: 48 + depth * 102, width: node.keys.length * 44 })
    const total =
      node.children.reduce((sum, child) => sum + widths.get(child.id), 0) +
      Math.max(0, node.children.length - 1) * gap
    let left = start + (width - total) / 2
    for (const child of node.children) {
      place(child, left, depth + 1)
      left += widths.get(child.id) + gap
    }
    return x
  }
  const width = tree ? Math.max(280, measure(tree) + 40) : 280
  if (tree) place(tree, (width - widths.get(tree.id)) / 2, 0)
  return { nodes, width, height: Math.max(110, 82 + Math.max(0, multiwayStats(tree).height) * 102) }
}
