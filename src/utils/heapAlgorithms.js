export const heapExample = [2, 5, 3, 9, 7, 6]
export const heapExamples = { min: heapExample, max: [9, 7, 6, 5, 2, 3] }
export const heapLimit = 15
export const heapValueMin = -99
export const heapValueMax = 999

export function validHeapValue(value) {
  return Number.isInteger(value) && value >= heapValueMin && value <= heapValueMax
}

function checkMode(mode) {
  if (!Object.hasOwn(heapExamples, mode)) throw new Error('Unknown heap mode')
}

export function isHeap(nodes, mode = 'min') {
  checkMode(mode)
  return nodes.every(
    (node, index) =>
      index === 0 ||
      (mode === 'min'
        ? nodes[Math.floor((index - 1) / 2)].value <= node.value
        : nodes[Math.floor((index - 1) / 2)].value >= node.value),
  )
}

export const isMinHeap = nodes => isHeap(nodes)

export function heapRelations(index, length) {
  if (!Number.isInteger(index) || index < 0 || index >= length) return null
  return {
    parent: index ? Math.floor((index - 1) / 2) : null,
    left: 2 * index + 1 < length ? 2 * index + 1 : null,
    right: 2 * index + 2 < length ? 2 * index + 2 : null,
  }
}

// Preserve node IDs as values move: duplicate values still represent different heap entries.
function frame(nodes, key, values = {}, active = [], swapping = [], result = null, context = {}) {
  return {
    nodes: nodes.map(node => ({ ...node })),
    message: { key, values },
    active: [...active],
    swapping: [...swapping],
    result: result ? { ...result } : null,
    returned:
      result !== null &&
      ['offerDone', 'peekResult', 'peekEmpty', 'pollDone', 'pollSingle', 'pollEmpty'].includes(key),
    mode: context.mode ?? 'min',
    operation: context.operation ?? null,
    comparisons: context.comparisons ?? 0,
    swaps: context.swaps ?? 0,
    valid: isHeap(nodes, context.mode),
  }
}

/** Produce a complete offer/peek/poll trace; the input heap is never mutated. */
export function createHeapOperation(input, operation, entry, mode = 'min') {
  if (!isHeap(input, mode)) {
    throw new Error('An operation must start from a valid heap')
  }
  if (!['offer', 'peek', 'poll'].includes(operation)) {
    throw new Error('Unknown heap operation')
  }
  if (
    operation === 'offer' &&
    (!entry ||
      !validHeapValue(entry.value) ||
      input.length >= heapLimit ||
      input.some(node => node.id === entry.id))
  ) {
    throw new Error('Invalid heap insertion')
  }
  const nodes = input.map(node => ({ ...node }))
  const steps = []
  let result = null
  let comparisons = 0
  let swaps = 0
  const better = (a, b) => {
    comparisons++
    return mode === 'min' ? a < b : a > b
  }
  const push = (key, values = {}, active = [], swapping = []) =>
    steps.push(
      frame(nodes, key, values, active, swapping, result, { mode, operation, comparisons, swaps }),
    )

  if (operation === 'peek') {
    push('peekStart', {}, nodes.length ? [0] : [])
    result = { kind: 'peek', value: nodes[0]?.value ?? null }
    push(
      nodes.length ? 'peekResult' : 'peekEmpty',
      { value: result.value },
      nodes.length ? [0] : [],
    )
    return steps
  }

  if (operation === 'offer') {
    push('offerStart', { value: entry.value })
    nodes.push({ ...entry })
    let index = nodes.length - 1
    push('offerAppend', { value: entry.value, index }, [index])
    while (index > 0) {
      const parent = Math.floor((index - 1) / 2)
      const childValue = nodes[index].value
      const parentValue = nodes[parent].value
      const higherPriority = better(childValue, parentValue)
      push('compareUp', { child: childValue, parent: parentValue }, [parent, index])
      if (!higherPriority) {
        push(
          'upFits',
          { child: childValue, parent: parentValue, relation: mode === 'min' ? '≥' : '≤' },
          [parent, index],
        )
        break
      }
      ;[nodes[parent], nodes[index]] = [nodes[index], nodes[parent]]
      swaps++
      push(
        'swapUp',
        { child: childValue, parent: parentValue, relation: mode === 'min' ? '<' : '>' },
        [parent, index],
        [parent, index],
      )
      index = parent
    }
    result = { kind: 'offer', value: true }
    push('offerDone', { value: entry.value, index }, [index])
    return steps
  }

  push('pollStart', {}, nodes.length ? [0] : [])
  if (!nodes.length) {
    result = { kind: 'poll', value: null }
    push('pollEmpty')
    return steps
  }
  const removed = nodes[0].value
  const last = nodes.pop()
  result = { kind: 'poll', value: removed }
  if (!nodes.length) {
    push('pollSingle', { value: removed })
    return steps
  }
  nodes[0] = last
  push('pollReplace', { removed, value: last.value }, [0])
  let index = 0
  while (2 * index + 1 < nodes.length) {
    const left = 2 * index + 1
    const right = left + 1
    let child = left
    if (right < nodes.length) {
      if (better(nodes[right].value, nodes[left].value)) {
        child = right
      }
      push(
        'chooseChild',
        { left: nodes[left].value, right: nodes[right].value, child: nodes[child].value },
        [left, right],
      )
    }
    const parentValue = nodes[index].value
    const childValue = nodes[child].value
    const higherPriority = better(childValue, parentValue)
    push('compareDown', { parent: parentValue, child: childValue }, [index, child])
    if (!higherPriority) {
      push(
        'downFits',
        { parent: parentValue, child: childValue, relation: mode === 'min' ? '≤' : '≥' },
        [index, child],
      )
      break
    }
    ;[nodes[index], nodes[child]] = [nodes[child], nodes[index]]
    swaps++
    push(
      'swapDown',
      { parent: parentValue, child: childValue, relation: mode === 'min' ? '>' : '<' },
      [index, child],
      [index, child],
    )
    index = child
  }
  push('pollDone', { value: removed })
  return steps
}

export function createHeapState(values, mode = 'min') {
  checkMode(mode)
  values ??= heapExamples[mode]
  const nodes = values.map((value, id) => ({ id, value }))
  if (values.length > heapLimit || !values.every(validHeapValue) || !isHeap(nodes, mode)) {
    throw new Error('Invalid initial heap')
  }
  return {
    mode,
    frames: [frame(nodes, values.length ? 'ready' : 'emptyReady', {}, [], [], null, { mode })],
    index: 0,
    nextId: values.length,
    removedBefore: [],
    playing: false,
    cancellable: false,
  }
}

export function pollHistory(state) {
  const result = state.frames[state.index].result
  return result?.kind === 'poll' && result.value !== null
    ? [...state.removedBefore, result.value]
    : [...state.removedBefore]
}

export function heapLabReducer(state, action) {
  if (action.type === 'MODE') {
    return action.mode === state.mode ? state : createHeapState(undefined, action.mode)
  }
  if (action.type === 'RESET') {
    return createHeapState(undefined, state.mode)
  }
  if (action.type === 'EMPTY') {
    return createHeapState([], state.mode)
  }
  if (action.type === 'DUPLICATES') {
    return createHeapState(state.mode === 'min' ? [2, 5, 5] : [5, 5, 2], state.mode)
  }
  const last = state.frames.length - 1
  if (action.type === 'CANCEL') {
    if (!state.cancellable) {
      return state
    }
    const nodes = state.frames[0].nodes
    return {
      ...state,
      frames: [frame(nodes, 'cancelled', {}, [], [], null, { mode: state.mode })],
      index: 0,
      playing: false,
      cancellable: false,
    }
  }
  if (action.type === 'SEEK') {
    if (!Number.isInteger(action.index)) {
      return state
    }
    return { ...state, index: Math.max(0, Math.min(last, action.index)), playing: false }
  }
  if (action.type === 'PLAY') {
    return last === 0
      ? state
      : { ...state, index: state.index === last ? 0 : state.index, playing: !state.playing }
  }
  if (action.type === 'NEXT' || action.type === 'PREVIOUS' || action.type === 'TICK') {
    if (action.type === 'TICK' && !state.playing) {
      return state
    }
    const index = Math.max(0, Math.min(last, state.index + (action.type === 'PREVIOUS' ? -1 : 1)))
    return { ...state, index, playing: action.type === 'TICK' && index < last }
  }
  if (!['OFFER', 'PEEK', 'POLL'].includes(action.type)) {
    return state
  }
  const completed = { ...state, index: last, playing: false }
  const nodes = state.frames[last].nodes
  if (action.type === 'OFFER' && (!validHeapValue(action.value) || nodes.length >= heapLimit)) {
    return state
  }
  const frames = createHeapOperation(
    nodes,
    action.type.toLowerCase(),
    {
      id: state.nextId,
      value: action.value,
    },
    state.mode,
  )
  return {
    ...state,
    frames,
    index: action.type === 'PEEK' ? frames.length - 1 : 0,
    nextId: state.nextId + Number(action.type === 'OFFER'),
    removedBefore: pollHistory(completed),
    playing: false,
    cancellable: action.type !== 'PEEK',
  }
}
