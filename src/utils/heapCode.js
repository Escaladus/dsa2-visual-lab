/** Extract a compact method and its event lines from the downloadable Java source. */
export function heapOperationCode(source, operation) {
  if (!['offer', 'peek', 'poll'].includes(operation)) return { code: '', lines: {} }
  const body = source
    .split(`// lesson:${operation}:start\n`)[1]
    ?.split(`// lesson:${operation}:end`)[0]
  if (!body) throw new Error('Missing heap method in Java source')
  const code = []
  const lines = {}
  let pending = []
  for (const raw of body.trimEnd().split('\n')) {
    const marker = raw.match(/\/\/ step:([\w,]+)/)
    if (marker) {
      pending = marker[1].split(',')
      continue
    }
    code.push(raw.replace(/^ {4}/, ''))
    for (const event of pending) lines[event] = code.length
    pending = []
  }
  return { code: code.join('\n'), lines }
}
