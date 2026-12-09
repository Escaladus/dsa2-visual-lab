import { useEffect, useState } from 'react'
import { iteratorScenarios } from '../data/listIterator.js'
import { useLanguage } from '../i18n/LanguageContext.jsx'
import { formatMessage } from '../i18n/index.js'
import { javaLessonExcerpt } from '../utils/javaLesson.js'
import ExecutionCode from './ExecutionCode.jsx'
import './listIterator.css'

const sources = import.meta.glob(
  ['../examples/Iterator*Example.java', '../examples/ListIterator*Example.java'],
  { eager: true, query: '?raw', import: 'default' },
)
const scenarios = Object.fromEntries(
  Object.entries(iteratorScenarios).map(([id, scenario]) => {
    const code = javaLessonExcerpt(sources[`../examples/${scenario.className}.java`])
    return [id, { ...scenario, code, lines: code.split('\n').map(line => line.trim()) }]
  }),
)
const indexedInsertion = `List<String> letters = new ArrayList<>(List.of("a", "c", "d"));
ListIterator<String> it = letters.listIterator(1);
it.add("b");`

function CursorBoard({ step, labels, moving }) {
  const { letters, items, cursor, added, last } = step
  const position = [...letters.slice(0, cursor), '|', ...letters.slice(cursor)].join(' ')
  return (
    <div
      className="list-iterator-board"
      role="img"
      aria-label={formatMessage(labels.board, {
        position: items.length ? position : `${labels.emptyList} ${position}`,
      })}
      data-cursor={cursor}
      data-moving={moving ? '' : undefined}
    >
      <div
        className="list-iterator-track"
        aria-hidden="true"
        style={{ '--length': letters.length }}
      >
        {items.map((item, index) => (
          <div
            className={item.id === added ? 'list-iterator-cell inserted' : 'list-iterator-cell'}
            key={item.id}
            style={{ '--position': index }}
          >
            <strong className={item.id === last ? 'returned' : undefined}>{item.value}</strong>
            <small>{index}</small>
          </div>
        ))}
        {items.length === 0 && <span className="list-iterator-empty">{labels.emptyList}</span>}
        <div className="list-iterator-cursor" style={{ '--position': cursor }}>
          <span>{labels.cursor}</span>
        </div>
      </div>
    </div>
  )
}

function ListRepresentation({ labels }) {
  const { title, intro, array, linked, cost } = labels
  return (
    <div className="list-iterator-reference">
      <h3>{title}</h3>
      <p>{intro}</p>
      <div className="list-iterator-representations">
        <div>
          <h4>ArrayList</h4>
          <pre className="code-block">
            <code>{'cursor = 1 → B\n[0: A] [1: B] [2: C]'}</code>
          </pre>
          <p>{array}</p>
        </div>
        <div>
          <h4>LinkedList</h4>
          <pre className="code-block">
            <code>{'next → B\n[A] ⇄ [B] ⇄ [C]'}</code>
          </pre>
          <p>{linked}</p>
        </div>
      </div>
      <p>{cost}</p>
    </div>
  )
}

export default function ListIteratorLesson({ onOpen }) {
  const { text } = useLanguage()
  const { listIterator: labels, ui } = text
  const [scenarioId, setScenario] = useState('insert')
  const [{ index, moving }, setFrame] = useState({ index: 0, moving: false })
  const [playing, setPlaying] = useState(false)
  const { steps, code, lines, forwardOnly } = scenarios[scenarioId]
  const scenarioLabels = labels.scenarios[scenarioId]
  const step = steps[index]
  const lastStep = steps.length - 1
  const isInsertion = scenarioId === 'insert'
  const inserting = isInsertion && step.id === 'insert'
  const lastIndex = step.items.findIndex(item => item.id === step.last)
  const callResult =
    step.error ??
    (['add', 'set', 'remove'].includes(step.operation)
      ? 'void'
      : step.returned === null
        ? '—'
        : JSON.stringify(step.returned))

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
  }, [index, inserting, lastStep, playing, step.id])

  function seek(target) {
    setPlaying(false)
    setFrame({ index: target, moving: target === index + 1 })
  }

  function toggle() {
    if (index === lastStep) setFrame({ index: 0, moving: false })
    setPlaying(!playing)
  }

  function choose(id) {
    if (id === scenarioId) return
    seek(0)
    setScenario(id)
  }

  return (
    <section
      className="lab-shell list-iterator-lesson"
      aria-labelledby="list-iterator-title"
      data-scenario={scenarioId}
      data-step={index}
    >
      <div className="list-iterator-scenarios" role="group" aria-label={labels.scenariosLabel}>
        {Object.keys(scenarios).map(id => (
          <button
            type="button"
            key={id}
            aria-pressed={id === scenarioId}
            onClick={() => choose(id)}
          >
            {labels.scenarios[id].tab}
          </button>
        ))}
      </div>
      <h2 id="list-iterator-title">{isInsertion ? labels.title : scenarioLabels.title}</h2>
      <div className="list-iterator-workspace">
        <div className="list-iterator-visual">
          <CursorBoard
            key={scenarioId}
            step={step}
            labels={labels}
            moving={moving && !['reset', 'replaceList'].includes(step.operation)}
          />
          <dl className="list-iterator-position" data-forward={forwardOnly || undefined}>
            {forwardOnly ? (
              <div>
                <dt>{labels.forwardPosition}</dt>
                <dd>{step.cursor}</dd>
              </div>
            ) : (
              <>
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
              </>
            )}
            <div>
              <dt>{labels.returned}</dt>
              <dd data-returned data-error={Boolean(step.error) || undefined}>
                <code>{callResult}</code>
              </dd>
            </div>
          </dl>
          <p className="list-iterator-status" role="status">
            {(isInsertion ? labels.moments : scenarioLabels.moments)[step.id]}
          </p>
          {scenarioId === 'edit' ? (
            <p className="list-iterator-target">
              {lastIndex < 0
                ? labels.noEditTarget
                : formatMessage(labels.editTarget, { index: lastIndex })}
            </p>
          ) : (
            !isInsertion &&
            lastIndex >= 0 && <p className="list-iterator-target">{labels.lastReturned}</p>
          )}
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
            {formatMessage(labels.progress, { step: index + 1, total: steps.length })}
          </p>
        </div>
        <div className="list-iterator-source">
          <h3>{labels.code}</h3>
          <ExecutionCode code={code} line={lines.indexOf(step.statement) + 1} label={labels.code} />
        </div>
      </div>
      {isInsertion && (
        <div className="list-iterator-reference">
          <h3>{labels.shortcut}</h3>
          <p>{labels.shortcutNote}</p>
          <pre className="code-block" tabIndex={0}>
            <code>{indexedInsertion}</code>
          </pre>
          <p>{labels.shortcutResult}</p>
        </div>
      )}
      {scenarioId === 'walk' && (
        <div className="list-iterator-reference">
          <p>{scenarioLabels.note}</p>
        </div>
      )}
      {scenarioId === 'navigate' && <ListRepresentation labels={labels.representation} />}
      {scenarioId === 'errors' && (
        <div className="list-iterator-reference">
          <h3>{labels.changes.title}</h3>
          <p>{labels.changes.safe}</p>
          <p>{labels.changes.direct}</p>
          <p>{labels.changes.contract}</p>
        </div>
      )}
      <details className="list-iterator-reference">
        <summary>{labels.connections.title}</summary>
        <p>{labels.connections.union}</p>
        <p>{labels.connections.dfs}</p>
        <div className="callout-actions">
          <button type="button" onClick={() => onOpen('sorted-lists')}>
            {labels.connections.unionLink}
          </button>
          <button type="button" onClick={() => onOpen('graph-dfs')}>
            {labels.connections.dfsLink}
          </button>
        </div>
      </details>
    </section>
  )
}
