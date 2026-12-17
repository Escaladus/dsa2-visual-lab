import { useEffect, useMemo, useRef, useState } from 'react'
import { useLanguage } from '../i18n/LanguageContext.jsx'
import { formatMessage } from '../i18n/index.js'
import { multiwayTranslations } from '../i18n/multiwayLesson.js'
import {
  buildMultiway,
  multiwayInorder,
  multiwayInspect,
  multiwayLimits,
  multiwayPresets,
  multiwayStats,
  multiwayTrace,
  multiwayValid,
} from '../utils/multiwayLesson.js'
import MultiwayTreePicture from './MultiwayTreePicture.jsx'
import source from '../lessons/MultiwayTreeLesson.java?raw'
import download from '../lessons/MultiwayTreeLesson.java?url&no-inline'
import './multiwayLesson.css'

const comparison = Object.fromEntries(
  ['23', '234'].map(type => [type, buildMultiway([10, 20, 30, 40, 50, 60, 70], type)]),
)
const anatomy = {
  id: 0,
  keys: [20, 40],
  children: [
    { id: 1, keys: [10], children: [] },
    { id: 2, keys: [30], children: [] },
    { id: 3, keys: [50], children: [] },
  ],
}
const snippets = Object.fromEntries(
  ['node', 'search', 'insert', 'split'].map(id => [
    id,
    source
      .split(`// lesson:${id}:start\n`)[1]
      .split(`// lesson:${id}:end`)[0]
      .trimEnd()
      .split('\n')
      .map(line => line.replace(/^ {4}/, ''))
      .join('\n'),
  ]),
)
const range = (lower, upper) =>
  lower === -Infinity && upper === Infinity
    ? '−∞ < x < +∞'
    : lower === -Infinity
      ? `x < ${upper}`
      : upper === Infinity
        ? `x > ${lower}`
        : `${lower} < x < ${upper}`

export default function MultiwayTreeLesson({ onOpen }) {
  const { language, text } = useLanguage()
  const labels = multiwayTranslations[language]
  const controls = useRef(null)
  const [type, setType] = useState('23')
  const [preset, setPreset] = useState('leafSplit')
  const [task, setTask] = useState({ operation: 'insert', key: 30 })
  const [input, setInput] = useState('30')
  const [operation, setOperation] = useState('insert')
  const [invalid, setInvalid] = useState(false)
  const [index, setIndex] = useState(0)
  const [playing, setPlaying] = useState(false)
  const [selected, setSelected] = useState(null)
  const initial = multiwayPresets[type][preset].values
  const steps = useMemo(
    () => multiwayTrace(initial, type, task.operation, task.key),
    [initial, type, task.operation, task.key],
  )
  const last = steps.length - 1
  const draft = input.trim() !== String(task.key) || operation !== task.operation
  const step = steps[index]
  const stats = multiwayStats(step.tree)
  const valid = multiwayValid(step.tree, type)
  const inspected = multiwayInspect(step.tree, selected ?? step.active ?? step.tree?.id)
  const result =
    step.result === null
      ? labels.pending
      : labels.results[`${task.operation}${step.result ? 'True' : 'False'}`]
  useEffect(() => {
    if (!playing) return
    const timer = setTimeout(() => {
      setSelected(null)
      setIndex(index + 1)
      if (index + 1 >= last) setPlaying(false)
    }, 1700)
    return () => clearTimeout(timer)
  }, [playing, index, last])
  function seek(target) {
    setPlaying(false)
    setSelected(null)
    setIndex(Math.max(0, Math.min(last, target)))
  }
  function choose(id, nextType = type) {
    const next = multiwayPresets[nextType][id]
    seek(0)
    setType(nextType)
    setPreset(id)
    setTask({ operation: next.operation, key: next.key })
    setOperation(next.operation)
    setInput(String(next.key))
    setInvalid(false)
  }
  function prepare(event) {
    event.preventDefault()
    const key = Number(input)
    if (!input.trim() || !Number.isInteger(key) || key < -99 || key > 99) {
      setInvalid(true)
      return
    }
    seek(0)
    setInvalid(false)
    setInput(String(key))
    setTask({ operation, key })
  }
  function inspect(id) {
    setPlaying(false)
    setSelected(id)
  }
  const story = formatMessage(labels.events[step.event], {
    key: task.key,
    relation: step.relation ?? '',
    compared: step.compared ?? '',
    branch: step.branch ?? '',
    count: multiwayLimits[type] + 1,
    capacity: multiwayLimits[type],
    promoted: step.split?.key ?? '',
  })
  return (
    <section
      className="lab-shell multiway-lesson"
      id="multiway-lesson"
      aria-labelledby="multiway-title"
      data-type={type}
      data-preset={preset}
      data-event={step.event}
      data-step={index}
    >
      <h3 id="multiway-title" tabIndex={-1}>
        {labels.title}
      </h3>
      <p>{labels.intro}</p>
      <p>{labels.naming}</p>
      <details className="multiway-details multiway-anatomy">
        <summary>{labels.anatomy}</summary>
        <p>{labels.anatomyNote}</p>
        <MultiwayTreePicture
          tree={anatomy}
          capacity={3}
          label={labels.anatomy}
          nodeLabel={labels.node}
        />
        <div className="multiway-anatomy-fields">
          <code>keys = [20, 40]</code>
          <code>children[0] → x &lt; 20</code>
          <code>children[1] → 20 &lt; x &lt; 40</code>
          <code>children[2] → x &gt; 40</code>
        </div>
      </details>
      <div className="multiway-types" role="group" aria-label={labels.treeType}>
        {Object.keys(multiwayLimits).map(id => (
          <button
            type="button"
            key={id}
            aria-pressed={type === id}
            onClick={() => choose(preset, id)}
          >
            {labels.types[id]}
          </button>
        ))}
      </div>
      <form className="multiway-controls bst-toolbar" onSubmit={prepare} ref={controls} noValidate>
        <label>
          {labels.example}
          <select value={preset} onChange={event => choose(event.target.value)}>
            {Object.keys(multiwayPresets[type]).map(id => (
              <option value={id} key={id}>
                {labels.presets[id]}
              </option>
            ))}
          </select>
        </label>
        <label>
          {labels.operation}
          <select
            value={operation}
            onChange={event => {
              setOperation(event.target.value)
              setPlaying(false)
            }}
          >
            {Object.entries(labels.operations).map(([id, name]) => (
              <option key={id} value={id}>
                {name}
              </option>
            ))}
          </select>
        </label>
        <label>
          {labels.key}
          <input
            type="number"
            min="-99"
            max="99"
            step="1"
            value={input}
            aria-invalid={invalid}
            aria-describedby={invalid ? 'multiway-input-error' : undefined}
            onChange={event => {
              setInput(event.target.value)
              setInvalid(false)
              setPlaying(false)
            }}
          />
        </label>
        <button type="submit" className="primary">
          {labels.prepare}
        </button>
      </form>
      {invalid && (
        <p id="multiway-input-error" role="alert">
          {labels.invalid}
        </p>
      )}
      <p className="multiway-build-order">
        {labels.buildOrder} <code>{initial.join(' → ') || '∅'}</code>
      </p>
      <p className="multiway-variant">{labels.variant}</p>
      <dl className="multiway-stats">
        {[
          [labels.keys, stats.keys],
          [labels.nodes, stats.nodes],
          [labels.height, stats.height],
          [labels.splits, step.splits],
        ].map(([label, value]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
      <p className={valid ? 'multiway-invariant valid' : 'multiway-invariant repairing'}>
        {valid ? labels.valid : labels.repairing}
      </p>
      <p className="multiway-story" role="status">
        {story}
      </p>
      {draft && (
        <p className="multiway-draft" role="status">
          {labels.draft}
        </p>
      )}
      <div className="playback multiway-playback">
        <button type="button" disabled={draft || index === 0} onClick={() => seek(index - 1)}>
          {text.ui.back}
        </button>
        <button
          type="button"
          disabled={draft}
          onClick={() => {
            if (index === last) setIndex(0)
            setSelected(null)
            setPlaying(!playing)
          }}
        >
          {playing ? text.ui.pause : text.ui.play}
        </button>
        <button
          type="button"
          className="primary"
          disabled={draft || index === last}
          onClick={() => seek(index + 1)}
        >
          {text.ui.next}
        </button>
        <button type="button" disabled={draft || index === last} onClick={() => seek(last)}>
          {text.heap.finish}
        </button>
        <button
          type="button"
          onClick={() => {
            setInput(String(task.key))
            setOperation(task.operation)
            setInvalid(false)
            seek(0)
          }}
        >
          {text.ui.reset}
        </button>
      </div>
      <p className="step-text">
        {labels.operations[task.operation]}({task.key}) · {index + 1} / {steps.length}
      </p>
      <div className="multiway-workspace">
        <div className="multiway-drawing">
          <MultiwayTreePicture
            tree={step.tree}
            active={step.active}
            selected={selected}
            keyIndex={step.keyIndex}
            branch={step.branch}
            capacity={multiwayLimits[type]}
            label={labels.types[type]}
            nodeLabel={labels.node}
            empty={labels.empty}
            onSelect={inspect}
          />
          {step.tree && <p className="multiway-pan-hint">{labels.panHint}</p>}
        </div>
        <div className="multiway-inspector">
          <h4>{labels.inspect}</h4>
          {inspected ? (
            <>
              <code className="multiway-field">keys = [{inspected.node.keys.join(', ')}]</code>
              <code className="multiway-field">
                children.size() = {inspected.node.children.length}
              </code>
              <p>
                <code>{range(inspected.lower, inspected.upper)}</code>
              </p>
              {inspected.intervals.length ? (
                <>
                  <h4>{labels.intervals}</h4>
                  <div className="multiway-intervals">
                    {inspected.intervals.map(interval => (
                      <button
                        type="button"
                        key={interval.index}
                        className={
                          inspected.node.id === step.active && interval.index === step.branch
                            ? 'chosen'
                            : ''
                        }
                        onClick={() => inspect(interval.child)}
                      >
                        <code>children[{interval.index}]</code>
                        <span>{range(interval.lower, interval.upper)}</span>
                      </button>
                    ))}
                  </div>
                  <p>{labels.inherited}</p>
                </>
              ) : (
                <p>{labels.leaf}</p>
              )}
            </>
          ) : (
            <p>{labels.empty}</p>
          )}
          <p>{labels.inspectHint}</p>
          {step.split && (
            <div className="multiway-split" data-promoted={step.split.key}>
              <h4>{step.split.preview ? labels.splitPlan : labels.splitApplied}</h4>
              <div className="multiway-split-parts">
                <code>[{step.split.leftKeys.join(' | ')}]</code>
                <span>
                  {labels.promote}
                  <strong>↑ {step.split.key}</strong>
                </span>
                <code>[{step.split.rightKeys.join(' | ')}]</code>
              </div>
            </div>
          )}
        </div>
      </div>
      <p className="multiway-legend">{labels.legend}</p>
      <p className="multiway-order">
        <span>{labels.inorder}</span>
        <code>{multiwayInorder(step.tree).join(' → ') || '∅'}</code>
      </p>
      <p className="multiway-result">
        <strong>{labels.result}</strong> ·{' '}
        <code>
          {labels.operations[task.operation]}({task.key})
        </code>
        <output>{result}</output>
      </p>
      <details className="multiway-details multiway-comparison">
        <summary>{labels.comparison}</summary>
        <p>{labels.comparisonNote}</p>
        <div className="multiway-pair">
          {Object.entries(comparison).map(([id, tree]) => (
            <section key={id}>
              <h4>{labels.types[id]}</h4>
              <MultiwayTreePicture
                tree={tree}
                capacity={multiwayLimits[id]}
                label={labels.types[id]}
                nodeLabel={labels.node}
              />
              <p>
                {labels.height} {multiwayStats(tree).height} · {labels.keys}{' '}
                {multiwayStats(tree).keys}
              </p>
            </section>
          ))}
        </div>
      </details>
      <section className="multiway-complexity">
        <h4>{labels.complexityTitle}</h4>
        <p>{labels.complexity}</p>
        <p>{labels.memory}</p>
      </section>
      <section className="multiway-practice">
        <h4>{labels.practice}</h4>
        <p>{labels.practiceNote}</p>
        <button
          type="button"
          onClick={() => {
            choose('childSplit')
            controls.current.scrollIntoView({ block: 'center', behavior: 'instant' })
            controls.current.querySelector('input').focus({ preventScroll: true })
          }}
        >
          {labels.practiceButton}
        </button>
        <details>
          <summary>{labels.answer}</summary>
          <p>{labels.answers[type]}</p>
        </details>
      </section>
      <details className="multiway-details multiway-java">
        <summary>{labels.javaTitle}</summary>
        <p>{labels.javaNote}</p>
        {Object.entries(snippets).map(([id, code]) => (
          <details key={id}>
            <summary>{labels.snippets[id]}</summary>
            <pre className="code-block" tabIndex={0}>
              <code>{code}</code>
            </pre>
          </details>
        ))}
        <a className="java-download" href={download} download="MultiwayTreeLesson.java">
          {labels.download}
        </a>
        <pre className="code-block" tabIndex={0}>
          <code>{`javac MultiwayTreeLesson.java\njava MultiwayTreeLesson ${type} ${initial.join(',') || '""'} ${task.operation} ${task.key}`}</code>
        </pre>
      </details>
      <p className="multiway-references">
        {labels.references}:{' '}
        <a
          href="https://opendsa-server.cs.vt.edu/OpenDSA/StandaloneModules/20251119180008/html/TwoThreeTree.html"
          target="_blank"
          rel="noreferrer"
        >
          OpenDSA · 2–3
        </a>
        ,{' '}
        <a
          href="https://algoparc.ics.hawaii.edu/~nodari/teaching/s18/Notes/Topic-11.html"
          target="_blank"
          rel="noreferrer"
        >
          University of Hawaiʻi · 2–3–4
        </a>
      </p>
      <button type="button" className="multiway-next" onClick={() => onOpen('external-memory')}>
        {labels.next}
      </button>
    </section>
  )
}
