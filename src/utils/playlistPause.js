export const playlistFilename = 'PlaylistPause.java'

export function playlistProgram(template, method) {
  const lines = template.split('\n')
  const start = lines.findIndex(line => line.trim() === '// lesson:start')
  const end = lines.findIndex(line => line.trim() === '// lesson:end')
  return {
    source: [...lines.slice(0, start + 1), method, ...lines.slice(end)].join('\n'),
    lineOffset: start + 1,
  }
}

export function readPlaylistReport(line) {
  const record = line.match(/^DSA_PLAYLIST_PAUSE (passed|mismatch|exception) ([A-Za-z0-9+/= ]+)$/)
  if (!record) return null
  let fields
  try {
    fields = record[2]
      .split(' ')
      .map(value =>
        new TextDecoder().decode(
          Uint8Array.from(atob(value), character => character.charCodeAt(0)),
        ),
      )
  } catch {
    return null
  }
  switch (record[1]) {
    case 'passed':
      return fields.length === 1 && /^\d+$/.test(fields[0])
        ? { kind: 'passed', total: Number(fields[0]) }
        : null
    case 'mismatch':
      return fields.length === 3
        ? { kind: 'mismatch', input: fields[0], expected: fields[1], actual: fields[2] }
        : null
    case 'exception':
      return fields.length === 2 ? { kind: 'exception', input: fields[0], detail: fields[1] } : null
  }
}

export function readPlaylistCompilerError(output, lineOffset, method) {
  const error = output.match(/(?:^|\n)(?:\/str\/)?PlaylistPause\.java:(\d+): error: (.+)/)
  if (!error) return null
  const position = Number(error[1]) - lineOffset
  const line = position >= 1 && position <= method.split('\n').length ? position : null
  return { kind: 'compile', line, detail: error[2] }
}
