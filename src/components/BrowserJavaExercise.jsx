import { useEffect, useRef, useState } from 'react'
import { basicSetup, EditorView } from 'codemirror'
import { java } from '@codemirror/lang-java'
import { syntaxHighlighting } from '@codemirror/language'
import { setDiagnostics } from '@codemirror/lint'
import { Compartment, EditorState } from '@codemirror/state'
import { classHighlighter } from '@lezer/highlight'
import playlistTemplate from '../exercises/PlaylistPause.java?raw'
import playlistDownload from '../exercises/PlaylistPause.java?url&no-inline'
import pendingTemplate from '../exercises/PendingSubmissions.java?raw'
import pendingDownload from '../exercises/PendingSubmissions.java?url&no-inline'
import { useLanguage } from '../i18n/LanguageContext.jsx'
import { formatMessage } from '../i18n/index.js'
import {
  browserJavaTranslations,
  pendingSubmissionsTranslations,
  playlistPauseTranslations,
} from '../i18n/browserJavaExercise.js'
import { javaLessonExcerpt } from '../utils/javaLesson.js'
import {
  exerciseProgram,
  readExerciseCompilerError,
  readExerciseReport,
} from '../utils/browserJavaExercise.js'
import './browserJavaExercise.css'

const exercises = {
  playlistPause: {
    filename: 'PlaylistPause.java',
    template: playlistTemplate,
    starter: javaLessonExcerpt(playlistTemplate),
    download: playlistDownload,
    draftKey: 'dsa-playlist-pause-draft',
    translations: playlistPauseTranslations,
    exampleInput: '[jazz, rock, rock, pop]',
    exampleExpected: (
      <>
        [jazz, rock, <mark>pause</mark>, rock, pop]
      </>
    ),
    hintExample: 'jazz rock rock | pop',
  },
  pendingSubmissions: {
    filename: 'PendingSubmissions.java',
    template: pendingTemplate,
    starter: javaLessonExcerpt(pendingTemplate),
    download: pendingDownload,
    draftKey: 'dsa-pending-submissions-draft',
    translations: pendingSubmissionsTranslations,
    exampleInput: 'enrolled = {Aino, Mika, Olli}\nsubmitted = {Mika}',
    exampleExpected: <mark>{'{Aino, Olli}'}</mark>,
  },
}

function Results({ result, labels, onGoToLine }) {
  const { kind, total, line, input, expected, actual, detail, output } = result
  const message = formatMessage(kind === 'compile' && line ? labels.compileLine : labels[kind], {
    line,
    total,
  })
  return (
    <div className="browser-java-result" data-result={kind}>
      <div className="browser-java-result-status">
        <p role="status">{message}</p>
        {kind === 'compile' && line && (
          <button
            type="button"
            className="browser-java-go-to-line"
            onClick={() => onGoToLine(line)}
          >
            {formatMessage(labels.goToLine, { line })}
          </button>
        )}
      </div>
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

export default function BrowserJavaExercise({ exercise }) {
  const { language } = useLanguage()
  const {
    filename,
    template,
    starter,
    download,
    draftKey,
    translations,
    exampleInput,
    exampleExpected,
    hintExample,
  } = exercises[exercise]
  const labels = { ...browserJavaTranslations[language], ...translations[language] }
  const [method, setMethod] = useState(() => {
    try {
      return localStorage.getItem(draftKey) ?? starter
    } catch {
      return starter
    }
  })
  const [result, setResult] = useState({ kind: 'idle' })
  const [editorOptions] = useState(() => new Compartment())
  const editorHost = useRef(null)
  const editorView = useRef(null)
  const initialMethod = useRef(method)
  const cancel = useRef(null)
  const busy = result.kind === 'loading' || result.kind === 'running'
  const errorLine = result.kind === 'compile' ? result.line : null
  const errorDetail = result.kind === 'compile' ? result.detail : null

  useEffect(() => {
    const view = new EditorView({
      doc: initialMethod.current,
      parent: editorHost.current,
      extensions: [
        basicSetup,
        java(),
        syntaxHighlighting(classHighlighter),
        EditorView.lineWrapping,
        editorOptions.of([]),
        EditorView.updateListener.of(({ docChanged, state }) => {
          if (!docChanged) return
          setMethod(state.doc.toString())
          setResult({ kind: 'idle' })
        }),
      ],
    })
    editorView.current = view
    return () => {
      view.destroy()
      editorView.current = null
    }
  }, [editorOptions])

  useEffect(() => {
    editorView.current.dispatch({
      effects: editorOptions.reconfigure([
        EditorState.readOnly.of(busy),
        EditorView.editable.of(!busy),
        EditorView.contentAttributes.of({
          'aria-label': labels.editor,
          'aria-keyshortcuts': 'Control+Enter Meta+Enter',
          'aria-readonly': String(busy),
          spellcheck: 'false',
          autocapitalize: 'off',
          autocomplete: 'off',
        }),
      ]),
    })
  }, [busy, editorOptions, labels.editor])

  useEffect(() => {
    const view = editorView.current
    const line = errorLine && view.state.doc.line(errorLine)
    view.dispatch(
      setDiagnostics(
        view.state,
        line ? [{ from: line.from, to: line.to, severity: 'error', message: errorDetail }] : [],
      ),
    )
  }, [errorLine, errorDetail])

  useEffect(() => {
    try {
      localStorage.setItem(draftKey, method)
    } catch {
      // The editor can still run when browser storage is disabled.
    }
  }, [draftKey, method])

  useEffect(() => () => cancel.current?.(), [])

  function run() {
    if (cancel.current) return
    const { source, lineOffset } = exerciseProgram(template, method)
    let worker
    try {
      worker = new Worker(new URL('../workers/exerciseJava.js', import.meta.url))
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
      const checked = (exit === 0 && readExerciseReport(report)) ||
        readExerciseCompilerError(output, filename, lineOffset, method) || { kind: 'incomplete' }
      finish({ ...checked, output })
    }
    worker.onerror = event => finish({ kind: 'unavailable', output: event.message })
    timer = setTimeout(() => finish({ kind: 'loadTimeout' }), 60000)
    setResult({ kind: 'loading' })
    worker.postMessage({ filename, source })
  }

  function stop() {
    cancel.current?.()
    setResult({ kind: 'stopped' })
  }

  function reset() {
    const view = editorView.current
    view.dispatch({ changes: { from: 0, to: view.state.doc.length, insert: starter } })
    view.focus()
  }

  function goToLine(number) {
    const view = editorView.current
    const line = view.state.doc.line(number)
    view.dispatch({ selection: { anchor: line.from, head: line.to }, scrollIntoView: true })
    view.focus()
  }

  return (
    <section
      className="lab-shell browser-java-exercise"
      aria-labelledby="browser-java-title"
      data-exercise={exercise}
    >
      <div className="browser-java-brief">
        <h2 id="browser-java-title">{labels.title}</h2>
        <p>{labels.task}</p>
        <dl className="browser-java-example">
          <div>
            <dt>{labels.input}</dt>
            <dd>
              <code>{exampleInput}</code>
            </dd>
          </div>
          <div>
            <dt>{labels.expected}</dt>
            <dd>
              <code>{exampleExpected}</code>
            </dd>
          </div>
        </dl>
        <details className="browser-java-hint">
          <summary>{labels.hint}</summary>
          <p>{labels.clue}</p>
          {hintExample && <code>{hintExample}</code>}
        </details>
        <a className="browser-java-download" href={download} download={filename}>
          <span aria-hidden="true">↓</span> {labels.download}
        </a>
      </div>
      <div className="browser-java-workspace">
        <div className="browser-java-toolbar">
          <div className="browser-java-file">
            <span aria-hidden="true">{'⟨/⟩'}</span>
            <code title={filename}>{filename}</code>
          </div>
          <div className="browser-java-actions">
            <button
              type="button"
              className="browser-java-reset"
              onClick={reset}
              disabled={busy || method === starter}
              aria-label={labels.reset}
              title={labels.reset}
            >
              <span aria-hidden="true">↺</span>
              <span className="browser-java-reset-text">{labels.reset}</span>
            </button>
            <button type="button" className="browser-java-run" onClick={busy ? stop : run}>
              <span aria-hidden="true">{busy ? '■' : '▶'}</span>
              {busy ? labels.stop : labels.run}
            </button>
          </div>
        </div>
        <div
          className="browser-java-editor"
          ref={editorHost}
          onKeyDown={event => {
            if (event.key === 'Enter' && (event.ctrlKey || event.metaKey)) {
              event.preventDefault()
              run()
            }
          }}
        />
        <section className="browser-java-console" aria-labelledby="browser-java-console-title">
          <div className="browser-java-console-title">
            <h3 id="browser-java-console-title">
              <span aria-hidden="true">{'>_'}</span>
              {labels.results}
            </h3>
            <kbd>Ctrl / ⌘ + Enter</kbd>
          </div>
          <Results result={result} labels={labels} onGoToLine={goToLine} />
        </section>
        <small className="browser-java-credit">
          Built with <a href="https://cheerpj.com/">CheerpJ</a>
        </small>
      </div>
    </section>
  )
}
