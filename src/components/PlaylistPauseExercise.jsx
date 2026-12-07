import { useEffect, useRef, useState } from 'react'
import template from '../exercises/PlaylistPause.java?raw'
import download from '../exercises/PlaylistPause.java?url&no-inline'
import { useLanguage } from '../i18n/LanguageContext.jsx'
import { formatMessage } from '../i18n/index.js'
import { playlistPauseTranslations } from '../i18n/playlistPause.js'
import { javaLessonExcerpt } from '../utils/javaLesson.js'
import {
  playlistFilename,
  playlistProgram,
  readPlaylistCompilerError,
  readPlaylistReport,
} from '../utils/playlistPause.js'
import './playlistPause.css'

const starter = javaLessonExcerpt(template)
const draftKey = 'dsa-playlist-pause-draft'

function readDraft() {
  try {
    return localStorage.getItem(draftKey) ?? starter
  } catch {
    return starter
  }
}

function Results({ result, labels }) {
  const { kind, total, line, input, expected, actual, detail, output } = result
  if (kind === 'idle') return null
  const message = formatMessage(kind === 'compile' && line ? labels.compileLine : labels[kind], {
    line,
    total,
  })
  return (
    <div className="playlist-result" data-result={kind}>
      <p role="status">{message}</p>
      {input !== undefined && (
        <dl>
          <div>
            <dt>{labels.input}</dt>
            <dd>
              <code>{input}</code>
            </dd>
          </div>
          {expected !== undefined && (
            <>
              <div>
                <dt>{labels.expected}</dt>
                <dd>
                  <code>{expected}</code>
                </dd>
              </div>
              <div>
                <dt>{labels.actual}</dt>
                <dd>
                  <code>{actual}</code>
                </dd>
              </div>
            </>
          )}
        </dl>
      )}
      {detail && (
        <pre className="code-block">
          <code>{detail}</code>
        </pre>
      )}
      {output?.trim() && (
        <details>
          <summary>{labels.output}</summary>
          <pre className="code-block" tabIndex={0}>
            <code>{output.trimEnd()}</code>
          </pre>
        </details>
      )}
    </div>
  )
}

export default function PlaylistPauseExercise() {
  const { language } = useLanguage()
  const labels = playlistPauseTranslations[language]
  const [method, setMethod] = useState(readDraft)
  const [result, setResult] = useState({ kind: 'idle' })
  const cancel = useRef(null)
  const busy = result.kind === 'loading' || result.kind === 'running'

  useEffect(() => {
    try {
      localStorage.setItem(draftKey, method)
    } catch {
      // The editor can still run when browser storage is disabled.
    }
  }, [method])

  useEffect(() => () => cancel.current?.(), [])

  function run() {
    if (cancel.current) return
    const { source, lineOffset } = playlistProgram(template, method)
    let worker
    try {
      worker = new Worker(new URL('../workers/playlistJava.js', import.meta.url))
    } catch {
      setResult({ kind: 'unavailable' })
      return
    }

    let timer
    function finish(next) {
      if (cancel.current !== dispose) return
      dispose()
      setResult(next)
    }
    function dispose() {
      clearTimeout(timer)
      worker.terminate()
      cancel.current = null
    }
    cancel.current = dispose
    worker.onmessage = ({ data }) => {
      if (cancel.current !== dispose) return
      if (data.kind === 'running') {
        clearTimeout(timer)
        setResult({ kind: 'running' })
        timer = setTimeout(() => finish({ kind: 'timeout' }), 20000)
        return
      }
      if (data.kind === 'unavailable') {
        finish(data)
        return
      }
      const { exit, report, output } = data
      const checked = (exit === 0 && readPlaylistReport(report)) ||
        readPlaylistCompilerError(output, lineOffset, method) || { kind: 'incomplete' }
      finish({ ...checked, output })
    }
    worker.onerror = event => finish({ kind: 'unavailable', output: event.message })
    timer = setTimeout(() => finish({ kind: 'loadTimeout' }), 60000)
    setResult({ kind: 'loading' })
    worker.postMessage({ filename: playlistFilename, source })
  }

  function stop() {
    cancel.current?.()
    setResult({ kind: 'stopped' })
  }

  function update(value) {
    setMethod(value)
    setResult({ kind: 'idle' })
  }

  return (
    <section className="lab-shell playlist-pause" aria-labelledby="playlist-pause-title">
      <h2 id="playlist-pause-title">{labels.title}</h2>
      <p>{labels.task}</p>
      <div className="playlist-example code-block">
        <code>[jazz, rock, rock, pop]</code>
        <span aria-hidden="true">→</span>
        <code>[jazz, rock, pause, rock, pop]</code>
      </div>
      <details className="playlist-hint">
        <summary>{labels.hint}</summary>
        <p>{labels.clue}</p>
        <code>jazz rock rock | pop</code>
      </details>
      <label htmlFor="playlist-method">{labels.editor}</label>
      <textarea
        id="playlist-method"
        className="code-block"
        rows={7}
        wrap="soft"
        spellCheck={false}
        autoCapitalize="off"
        autoComplete="off"
        aria-keyshortcuts="Control+Enter Meta+Enter"
        value={method}
        readOnly={busy}
        onChange={event => update(event.target.value)}
        onKeyDown={event => {
          if (event.key === 'Enter' && (event.ctrlKey || event.metaKey)) {
            event.preventDefault()
            run()
          }
        }}
      />
      <div className="playback playlist-actions">
        <button type="button" className="primary" onClick={run} disabled={busy}>
          {labels.run}
        </button>
        {busy && (
          <button type="button" onClick={stop}>
            {labels.stop}
          </button>
        )}
        <button type="button" onClick={() => update(starter)} disabled={busy || method === starter}>
          {labels.reset}
        </button>
        <a className="java-download" href={download} download={playlistFilename}>
          {labels.download}
        </a>
      </div>
      <Results result={result} labels={labels} />
      <small className="playlist-credit">
        Built with <a href="https://cheerpj.com/">CheerpJ</a>
      </small>
    </section>
  )
}
