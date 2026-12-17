import { useEffect, useMemo, useState } from 'react'
import { useLanguage } from '../i18n/LanguageContext.jsx'
import { formatMessage } from '../i18n/index.js'
import { avlTranslations } from '../i18n/avlLesson.js'
import { traIReferenceTranslations } from '../i18n/traIReferences.js'
import { avlInorder, avlPresets, avlTrace } from '../utils/avlLesson.js'
import { bstHeight, bstTrace } from '../utils/bstLesson.js'
import TreePicture from './TreePicture.jsx'
import source from '../lessons/TraAvlLesson.java?raw'
import download from '../lessons/TraAvlLesson.java?url&no-inline'

const comparisonAvl = avlTrace([1, 2, 3, 4, 5, 6], 'insert', 7).at(-1).tree
const comparisonBst = bstTrace([1, 2, 3, 4, 5, 6, 7], 'search', 7).at(-1)

export default function AvlLesson() {
  const { language, text } = useLanguage()
  const labels = avlTranslations[language]
  const [preset, setPreset] = useState('LR')
  const [operation, setOperation] = useState('insert')
  const [key, setKey] = useState(20)
  const [index, setIndex] = useState(0)
  const [playing, setPlaying] = useState(false)
  const steps = useMemo(
    () => avlTrace(avlPresets[preset].values, operation, key),
    [preset, operation, key],
  )
  const step = steps[index]
  const last = steps.length - 1
  useEffect(() => {
    if (!playing) return
    const timer = setTimeout(() => {
      setIndex(index + 1)
      if (index + 1 === last) setPlaying(false)
    }, 1700)
    return () => clearTimeout(timer)
  }, [playing, index, last])
  function seek(target) {
    setPlaying(false)
    setIndex(target)
  }
  function choose(id) {
    seek(0)
    setPreset(id)
    setOperation(avlPresets[id].operation)
    setKey(avlPresets[id].key)
  }

  return (
    <section
      className="lab-shell avl-lesson"
      aria-labelledby="avl-title"
      data-event={step.event}
      data-step={index}
    >
      <h3 id="avl-title">{labels.title}</h3>
      <p>{labels.intro}</p>
      <p className="course-convention-note avl-course-note">
        {traIReferenceTranslations[language].avlNote}
      </p>
      <div className="bst-toolbar">
        <label>
          {labels.preset}
          <select value={preset} onChange={event => choose(event.target.value)}>
            {Object.keys(avlPresets).map(id => (
              <option key={id} value={id}>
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
              seek(0)
              setOperation(event.target.value)
            }}
          >
            <option value="insert">{labels.insert}</option>
            <option value="delete">{labels.delete}</option>
          </select>
        </label>
        <label>
          {labels.key}
          <input
            type="number"
            min="-99"
            max="99"
            value={key}
            onChange={event => {
              const value = Number(event.target.value)
              if (Number.isInteger(value) && value >= -99 && value <= 99) {
                seek(0)
                setKey(value)
              }
            }}
          />
        </label>
      </div>
      <div className="bst-workspace">
        <div className="bst-drawing avl-drawing">
          {step.tree ? (
            <TreePicture tree={step.tree} active={step.active} metrics label={labels.title} />
          ) : (
            <p>{labels.empty}</p>
          )}
        </div>
        <div className="bst-explanation">
          <dl>
            <div>
              <dt>{labels.height}</dt>
              <dd>{bstHeight(step.tree)}</dd>
            </div>
            <div>
              <dt>{labels.rotations}</dt>
              <dd>{step.rotations}</dd>
            </div>
            <div>
              <dt>{labels.visits}</dt>
              <dd>{step.visits}</dd>
            </div>
          </dl>
          <p role="status">{formatMessage(labels.events[step.event], { pattern: step.pattern })}</p>
          <div className="playback">
            <button type="button" disabled={index === 0} onClick={() => seek(index - 1)}>
              {text.ui.back}
            </button>
            <button
              type="button"
              onClick={() => {
                if (index === last) setIndex(0)
                setPlaying(!playing)
              }}
            >
              {playing ? text.ui.pause : text.ui.play}
            </button>
            <button
              type="button"
              className="primary"
              disabled={index === last}
              onClick={() => seek(index + 1)}
            >
              {text.ui.next}
            </button>
            <button type="button" onClick={() => seek(0)}>
              {text.ui.reset}
            </button>
          </div>
          <p className="step-text">
            {index + 1} / {steps.length}
          </p>
        </div>
      </div>
      <p className="avl-inorder">
        <span>{labels.invariant}</span> <code>{avlInorder(step.tree).join(' → ') || '∅'}</code>
      </p>
      <p>{labels.metadata}</p>
      <details className="bst-comparison">
        <summary>{labels.cases}</summary>
        <p>{labels.rules}</p>
        <p>{labels.preserve}</p>
        <p>{labels.deletionNote}</p>
      </details>
      <details className="bst-comparison">
        <summary>{labels.comparison}</summary>
        <div className="tree-family-pair">
          <div>
            <h4>{labels.bst}</h4>
            <TreePicture
              tree={comparisonBst.tree}
              visited={comparisonBst.visited}
              label={labels.bst}
            />
          </div>
          <div>
            <h4>{labels.avl}</h4>
            <TreePicture tree={comparisonAvl} label={labels.avl} />
          </div>
        </div>
        <p>{labels.compareNote}</p>
      </details>
      <p>{labels.complexity}</p>
      <details className="bst-source">
        <summary>{labels.source}</summary>
        <p>{labels.sourceNote}</p>
        <a className="java-download" href={download} download="TraAvlLesson.java">
          {labels.download}
        </a>
        <pre className="code-block" tabIndex={0}>
          <code>
            {
              'javac -cp traj.jar TraAvlLesson.java\njava -cp ".:traj.jar" TraAvlLesson 30,10 insert 20'
            }
          </code>
        </pre>
        <pre className="code-block" tabIndex={0}>
          <code>{source}</code>
        </pre>
      </details>
    </section>
  )
}
