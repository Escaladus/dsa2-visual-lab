export const rbPresets = {
  recolour: { values: [10, 5, 15], operation: 'insert', key: 1 },
  outer: { values: [30, 20], operation: 'insert', key: 10 },
  inner: { values: [30, 10], operation: 'insert', key: 20 },
  mirrored: { values: [10, 30], operation: 'insert', key: 20 },
  redLeaf: { values: [10, 5, 15], operation: 'delete', key: 5 },
  blackLeaf: { values: [10, 5, 15, 1], operation: 'delete', key: 15 },
  twoChildren: { values: [20, 10, 30, 5, 15, 25, 35, 1], operation: 'delete', key: 20 },
  propagation: { values: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10], operation: 'delete', key: 1 },
  nearChild: { values: [5, 0, 15, 14, 13, 4, 2, 1], operation: 'delete', key: 4 },
  redSibling: { values: [17, 16, 7, 10, 5, 12, 2], operation: 'delete', key: 17 },
  empty: { values: [], operation: 'insert', key: 10 },
}

export function rbTrace(values, operation, key) {
  const nil = { nil: true, red: false, id: -1 }
  nil.left = nil.right = nil.parent = nil
  let root = nil
  let nextId = 0
  let tracing = false
  let rotations = 0
  let visits = 0
  const steps = []
  function snapshot(node) {
    return node === nil
      ? null
      : {
          id: node.id,
          key: node.key,
          red: node.red,
          left: snapshot(node.left),
          right: snapshot(node.right),
        }
  }
  function record(event, node = nil, extra = nil, deficient = false) {
    if (!tracing) return
    const parent = extra === nil ? nil.parent : extra.parent
    steps.push({
      event,
      tree: snapshot(root),
      active: node === nil ? null : node.id,
      key: node === nil ? null : node.key,
      rotations,
      visits,
      extra: deficient
        ? {
            node: extra === nil ? null : extra.id,
            parent: parent === nil ? null : parent.id,
            side: extra === parent.left ? 'left' : 'right',
          }
        : null,
    })
  }
  function colour(node, red) {
    if (node !== nil) node.red = red
  }
  function rotate(node, left, deficit) {
    const top = left ? node.right : node.left
    if (left) {
      node.right = top.left
      if (top.left !== nil) top.left.parent = node
    } else {
      node.left = top.right
      if (top.right !== nil) top.right.parent = node
    }
    top.parent = node.parent
    if (node.parent === nil) root = top
    else if (node === node.parent.left) node.parent.left = top
    else node.parent.right = top
    if (left) top.left = node
    else top.right = node
    node.parent = top
    if (tracing) rotations++
    record(left ? 'rotateLeft' : 'rotateRight', top, deficit ?? nil, deficit !== undefined)
  }
  function insert(value) {
    let parent = nil
    let node = root
    while (node !== nil) {
      if (tracing) visits++
      record('visit', node)
      parent = node
      if (value === node.key) {
        record('duplicate', node)
        return
      }
      node = value < node.key ? node.left : node.right
    }
    node = { id: nextId++, key: value, red: true, left: nil, right: nil, parent }
    if (parent === nil) root = node
    else if (value < parent.key) parent.left = node
    else parent.right = node
    record('inserted', node)
    while (node.parent.red) {
      const parentOnLeft = node.parent === node.parent.parent.left
      const uncle = parentOnLeft ? node.parent.parent.right : node.parent.parent.left
      if (uncle.red) {
        colour(node.parent, false)
        colour(uncle, false)
        colour(node.parent.parent, true)
        record('redUncle', node.parent.parent)
        node = node.parent.parent
      } else {
        const inner = parentOnLeft ? node === node.parent.right : node === node.parent.left
        if (inner) {
          record('inner', node)
          node = node.parent
          rotate(node, parentOnLeft)
        }
        colour(node.parent, false)
        colour(node.parent.parent, true)
        record('outer', node.parent)
        rotate(node.parent.parent, !parentOnLeft)
      }
    }
    colour(root, false)
    record('rootBlack', root)
  }
  function transplant(old, replacement) {
    if (old.parent === nil) root = replacement
    else if (old === old.parent.left) old.parent.left = replacement
    else old.parent.right = replacement
    replacement.parent = old.parent
  }
  function fixDeletion(node) {
    while (node !== root && !node.red) {
      const onLeft = node === node.parent.left
      let sibling = onLeft ? node.parent.right : node.parent.left
      record('deficit', node.parent, node, true)
      if (sibling.red) {
        colour(sibling, false)
        colour(node.parent, true)
        record('redSibling', sibling, node, true)
        rotate(node.parent, onLeft, node)
        sibling = onLeft ? node.parent.right : node.parent.left
      }
      const near = () => (onLeft ? sibling.left : sibling.right)
      const far = () => (onLeft ? sibling.right : sibling.left)
      if (!near().red && !far().red) {
        colour(sibling, true)
        node = node.parent
        record('pushDeficit', node, node, true)
      } else {
        if (!far().red) {
          colour(near(), false)
          colour(sibling, true)
          record('nearRed', sibling, node, true)
          rotate(sibling, !onLeft, node)
          sibling = onLeft ? node.parent.right : node.parent.left
        }
        colour(sibling, node.parent.red)
        colour(node.parent, false)
        colour(far(), false)
        record('farRed', sibling, node, true)
        rotate(node.parent, onLeft, node)
        node = root
      }
    }
    colour(node, false)
    record('absorbed', node)
  }
  function remove(value) {
    let node = root
    while (node !== nil && node.key !== value) {
      if (tracing) visits++
      record('visit', node)
      node = value < node.key ? node.left : node.right
    }
    if (node === nil) {
      record('missing')
      return
    }
    if (tracing) visits++
    record('found', node)
    let moved = node
    let wasRed = moved.red
    let replacement
    if (node.left === nil) {
      replacement = node.right
      transplant(node, replacement)
    } else if (node.right === nil) {
      replacement = node.left
      transplant(node, replacement)
    } else {
      moved = node.right
      while (moved.left !== nil) {
        if (tracing) visits++
        record('successor', moved)
        moved = moved.left
      }
      record('successor', moved)
      wasRed = moved.red
      replacement = moved.right
      if (moved.parent === node) replacement.parent = moved
      else {
        transplant(moved, moved.right)
        moved.right = node.right
        moved.right.parent = moved
      }
      transplant(node, moved)
      moved.left = node.left
      moved.left.parent = moved
      moved.red = node.red
    }
    record(wasRed ? 'removedRed' : 'removedBlack', replacement, replacement, !wasRed)
    if (!wasRed) fixDeletion(replacement)
  }
  for (const value of values) insert(value)
  tracing = true
  record('start')
  if (operation === 'insert') insert(key)
  else remove(key)
  record('done', root)
  return steps
}

export function rbBlackHeight(node) {
  if (!node) return 1
  const left = rbBlackHeight(node.left)
  const right = rbBlackHeight(node.right)
  return left === null || right === null || left !== right ? null : left + (node.red ? 0 : 1)
}
