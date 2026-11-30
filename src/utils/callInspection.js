/** Index the real steps for each call, including the instant a child's control returns. */
export function indexCallMoments(frames) {
  const moments = frames.at(-1).nodes.map(() => [])
  frames.forEach((step, index) => {
    const { current, returned, message } = step
    if (current !== null) moments[current].push(index)
    if (message.key === 'return' && returned.to !== null) {
      moments[returned.to].push(index)
    }
  })
  return moments
}

export function inspectCall(frames, moments, index, pinnedId) {
  const step = frames[index]
  const id = pinnedId ?? step.current ?? step.stack.at(-1) ?? step.returned?.from ?? null
  const node = step.nodes[id] ?? null
  const events = moments[id] ?? []
  const followingEvent = events.findIndex(event => event > index)
  const seen = followingEvent === -1 ? events : events.slice(0, followingEvent)
  const eventIndex = seen.at(-1)
  const event = eventIndex === undefined ? null : frames[eventIndex]
  const previous = eventIndex === index ? seen.at(-2) : eventIndex
  // A waiting frame has only one unfinished direct child. The wait step itself precedes entry.
  const pendingChild = node?.continuation
    ? (step.nodes.find(item => item.parent === id && item.status !== 'done') ?? null)
    : null
  const incoming = step.message.key === 'return' && step.returned.to === id ? step.returned : null

  return {
    id,
    node,
    step,
    parent: node?.parent == null ? null : step.nodes[node.parent],
    currentEvent: event,
    currentEventIndex: eventIndex,
    seen,
    first: events[0],
    previous,
    next: events[followingEvent],
    pendingChild,
    incoming,
  }
}
