// Classic worker: CheerpJ exposes its API through the CDN loader's global scope.
self.addEventListener(
  'message',
  async ({ data: { filename, source } }) => {
    let output = ''
    let report = ''
    for (const method of ['log', 'info', 'warn', 'error']) {
      console[method] = (...parts) => {
        const text = parts.map(String).join(' ').slice(0, 8000)
        const ordinary = text.split(/\r?\n/).filter(line => {
          if (!line.startsWith('DSA_PLAYLIST_PAUSE ')) return true
          report = line
          return false
        })
        if (output.length < 8000 && ordinary.some(Boolean)) {
          output = (output + ordinary.join('\n').trimEnd() + '\n').slice(0, 8000)
        }
      }
    }

    try {
      self.importScripts('https://cjrtnc.leaningtech.com/5.0/loader.js')
      await self.cheerpjInit({ version: 21, status: 'none' })
      self.postMessage({ kind: 'running' })
      const path = `/str/${filename}`
      self.cheerpOSAddStringFile(path, source)
      const exit = await self.cheerpjRunMain(
        'com.sun.tools.javac.launcher.Main',
        '',
        path,
        '--browser',
      )
      self.postMessage({ kind: 'complete', exit, output, report })
    } catch (error) {
      self.postMessage({ kind: 'unavailable', output: String(error) })
    }
  },
  { once: true },
)
