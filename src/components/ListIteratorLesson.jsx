import { useEffect, useState } from 'react'
import exampleSource from '../examples/ListIteratorExample.java?raw'
import { listIteratorSteps } from '../data/listIterator.js'
import { useLanguage } from '../i18n/LanguageContext.jsx'
import { formatMessage } from '../i18n/index.js'
import { javaLessonExcerpt } from '../utils/javaLesson.js'
import ExecutionCode from './ExecutionCode.jsx'
import './listIterator.css'

const code = javaLessonExcerpt(exampleSource)
const lines = code.split('\n').map(line => line.trim())
const lastStep = listIteratorSteps.length - 1
const indexedInsertion = `List<String> letters = new ArrayList<>(List.of("a", "c", "d"));
ListIterator<String> it = letters.listIterator(1);
it.add("b");`

function CursorBoard({ step, labels, moving }) {
  const { letters, cursor, returned, id } = step
  const position = [...letters.slice(0, cursor), '|', ...letters.slice(cursor)].join(' ')
  return (
    <div
      className="list-iterator-board"
      role="img"
      aria-label={formatMessage(labels.board, { position })}
      data-cursor={cursor}
      data-moving={moving ? '' : undefined}
    >
      <div
        className="list-iterator-track"
        aria-hidden="true"
        style={{ '--length': letters.length }}
      >
        {letters.map((letter, index) => (
          <div
            className={
              id === 'insert' && letter === 'b'
                ? 'list-iterator-cell inserted'
                : 'list-iterator-cell'
            }
            key={letter}
            style={{ '--position': index }}
          >
            <strong className={letter === returned ? 'returned' : undefined}>{letter}</strong>
            <small>{index}</small>
          </div>
        ))}
        <div className="list-iterator-cursor" style={{ '--position': cursor }}>
          <span>{labels.cursor}</span>
        </div>
      </div>
    </div>
  )
}

export default function ListIteratorLesson() {
  const { text } = useLanguage()
  const { listIterator: labels, ui } = text
  const [{ index, moving }, setFrame] = useState({ index: 0, moving: false })
  const [playing, setPlaying] = useState(false)
  const step = listIteratorSteps[index]
  const inserting = step.id === 'insert'

  useEffect(() => {
    if (!playing) return
    const timer = setTimeout(
      () => {
        setFrame({ index: index + 1, moving: true })
        if (index + 1 === lastStep) setPlaying(false)
      },
      inserting || step.id === 'foundC' ? 2900 : 1900,
    )
    return () => clearTimeout(timer)
  }, [index, inserting, playing, step.id])

  function seek(target) {
    setPlaying(false)
    setFrame({ index: target, moving: target === index + 1 })
  }

  function toggle() {
    if (index === lastStep) setFrame({ index: 0, moving: false })
    setPlaying(!playing)
  }

  return (
    <section
      className="lab-shell list-iterator-lesson"
      aria-labelledby="list-iterator-title"
      data-step={index}
    >
      <h2 id="list-iterator-title">{labels.title}</h2>
      <div className="list-iterator-workspace">
        <div className="list-iterator-visual">
          <CursorBoard step={step} labels={labels} moving={moving} />
          <dl className="list-iterator-position">
            <div>
              <dt>
                <code>previousIndex()</code>
              </dt>
              <dd>{step.cursor - 1}</dd>
            </div>
            <div>
              <dt>
                <code>nextIndex()</code>
              </dt>
              <dd>{step.cursor}</dd>
            </div>
            <div>
              <dt>{labels.returned}</dt>
              <dd data-returned>
                <code>{inserting ? 'void' : step.returned ? `"${step.returned}"` : '—'}</code>
              </dd>
            </div>
          </dl>
          <p className="list-iterator-status" role="status">
            {labels.moments[step.id]}
          </p>
          {inserting && (
            <div className="list-iterator-directions">
              <span>{labels.afterInsert}</span>
              <div>
                <code>← previous() → "{step.letters[step.cursor - 1]}"</code>
                <code>next() → "{step.letters[step.cursor]}"</code>
              </div>
            </div>
          )}
          <div className="playback" role="group" aria-label={labels.controls}>
            <button
              type="button"
              title={labels.rewind}
              disabled={index === 0}
              onClick={() => seek(index - 1)}
            >
              {ui.back}
            </button>
            <button type="button" onClick={toggle}>
              {playing ? ui.pause : ui.play}
            </button>
            <button
              type="button"
              className="primary"
              disabled={index === lastStep}
              onClick={() => seek(index + 1)}
            >
              {ui.next}
            </button>
            <button type="button" disabled={index === 0 && !playing} onClick={() => seek(0)}>
              {ui.reset}
            </button>
          </div>
          <p className="step-text">
            {formatMessage(labels.progress, { step: index + 1, total: listIteratorSteps.length })}
          </p>
        </div>
        <div className="list-iterator-source">
          <h3>{labels.code}</h3>
          <ExecutionCode code={code} line={lines.indexOf(step.statement) + 1} label={labels.code} />
        </div>
      </div>
      <div className="list-iterator-shortcut">
        <h3>{labels.shortcut}</h3>
        <p>{labels.shortcutNote}</p>
        <pre className="code-block" tabIndex={0}>
          <code>{indexedInsertion}</code>
        </pre>
        <p>{labels.shortcutResult}</p>
      </div>
    </section>
  )
}
