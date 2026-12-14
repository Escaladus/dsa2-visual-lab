import { useEffect, useMemo, useState } from 'react'
import { useLanguage } from '../i18n/LanguageContext.jsx'
import { rbTranslations } from '../i18n/redBlackLesson.js'
import { rbBlackHeight, rbPresets, rbTrace } from '../utils/redBlackLesson.js'
import { avlInorder, avlTrace } from '../utils/avlLesson.js'
import { bstHeight, buildBst } from '../utils/bstLesson.js'
import TreePicture from './TreePicture.jsx'
import source from '../lessons/TraRedBlackLesson.java?raw'
import download from '../lessons/TraRedBlackLesson.java?url&no-inline'

const comparison = [
  buildBst([1, 2, 3, 4, 5, 6, 7]),
  avlTrace([1, 2, 3, 4, 5, 6], 'insert', 7).at(-1).tree,
  rbTrace([1, 2, 3, 4, 5, 6], 'insert', 7).at(-1).tree,
]
function searchPath(tree, key) {
  const visited = []
  while (tree) {
    visited.push(tree.id)
    if (tree.key === key) break
    tree = key < tree.key ? tree.left : tree.right
  }
  return visited
}

export default function RedBlackLesson() {
  const { language, text } = useLanguage()
  const labels = rbTranslations[language]
  const [preset, setPreset] = useState('recolour')
  const [operation, setOperation] = useState('insert')
  const [key, setKey] = useState(1)
  const [index, setIndex] = useState(0)
  const [playing, setPlaying] = useState(false)
  const [showNil, setShowNil] = useState(true)
  const steps = useMemo(
    () => rbTrace(rbPresets[preset].values, operation, key),
    [preset, operation, key],
  )
  const step = steps[index]
  const last = steps.length - 1
  const blackHeight = rbBlackHeight(step.tree)
  useEffect(() => {
    if (!playing) return
    const timer = setTimeout(() => {
      setIndex(index + 1)
      if (index + 1 === last) setPlaying(false)
    }, 1900)
    return () => clearTimeout(timer)
  }, [playing, index, last])
  function seek(target) {
    setPlaying(false)
    setIndex(target)
  }
  function choose(id) {
    seek(0)
    setPreset(id)
    setOperation(rbPresets[id].operation)
    setKey(rbPresets[id].key)
  }
  function deficitPosition() {
    if (step.extra.node !== null) {
      function find(node) {
        if (!node || node.id === step.extra.node) return node
        return find(node.left) ?? find(node.right)
      }
      return String(find(step.tree)?.key ?? '')
    }
    function findParent(node) {
      if (!node || node.id === step.extra.parent) return node
      return findParent(node.left) ?? findParent(node.right)
    }
    const parent = findParent(step.tree)
    return parent ? `NIL · ${labels[step.extra.side]} ${parent.key}` : labels.root
  }

  return (
    <section
      className="lab-shell rb-lesson"
      aria-labelledby="rb-title"
      data-event={step.event}
      data-step={index}
    >
      <h3 id="rb-title">{labels.title}</h3>
      <p>{labels.intro}</p>
      <div className="bst-toolbar">
        <label>
          {labels.example}
          <select value={preset} onChange={event => choose(event.target.value)}>
            {Object.keys(rbPresets).map(id => (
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
      <p className="rb-legend">{labels.legend}</p>
      <label className="rb-nil-toggle">
        <input
          type="checkbox"
          checked={showNil}
          onChange={event => setShowNil(event.target.checked)}
        />
        {labels.showNil}
      </label>
      <div className="bst-workspace">
        <div className="bst-drawing rb-drawing">
          {step.tree ? (
            <TreePicture
              tree={step.tree}
              active={step.active}
              redBlack
              showNil={showNil}
              extra={step.extra}
              label={labels.title}
            />
          ) : (
            <p>{labels.empty} · NIL (B)</p>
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
              <dt>{labels.blackHeight}</dt>
              <dd>{blackHeight ?? '—'}</dd>
            </div>
          </dl>
          <p role="status">{labels.events[step.event]}</p>
          {step.extra && (
            <p className="rb-deficit-note">
              <strong>{labels.deficit}</strong> · {deficitPosition()}
            </p>
          )}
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
        <span>{labels.order}</span>
        <code>{avlInorder(step.tree).join(' → ') || '∅'}</code>
      </p>
      <p>{labels.blackNote}</p>
      <details className="bst-comparison">
        <summary>{labels.family}</summary>
        <p>{labels.familyNote}</p>
        <p>{labels.deficitNote}</p>
      </details>
      <details className="bst-comparison">
        <summary>{labels.comparison}</summary>
        <p>{labels.compareNote}</p>
        <div className="rb-comparison-grid">
          {comparison.map((tree, i) => (
            <div key={i}>
              <h4>{labels.headings[i]}</h4>
              <TreePicture
                tree={tree}
                visited={searchPath(tree, 7)}
                redBlack={i === 2}
                label={labels.headings[i]}
              />
              <p>
                {labels.height} {bstHeight(tree)} · {labels.visits} {searchPath(tree, 7).length}
              </p>
            </div>
          ))}
        </div>
        <p>{labels.tradeoffs}</p>
        <p>{labels.uses}</p>
      </details>
      <p>{labels.memory}</p>
      <details className="bst-source">
        <summary>{labels.source}</summary>
        <p>{labels.sourceNote}</p>
        <a className="java-download" href={download} download="TraRedBlackLesson.java">
          {labels.download}
        </a>
        <pre className="code-block" tabIndex={0}>
          <code>
            {
              'javac -cp traj.jar TraRedBlackLesson.java\njava -cp ".:traj.jar" TraRedBlackLesson 10,5,15,1 delete 15'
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
