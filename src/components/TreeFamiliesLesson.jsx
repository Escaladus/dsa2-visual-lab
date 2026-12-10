import { useEffect, useMemo, useState } from 'react'
import { useLanguage } from '../i18n/LanguageContext.jsx'
import { treeFamilyTranslations } from '../i18n/treeFamilies.js'
import { bstHeight, bstPresets, bstTrace } from '../utils/bstLesson.js'
import source from '../lessons/TraBstLesson.java?raw'
import download from '../lessons/TraBstLesson.java?url&no-inline'
import './treeFamilies.css'

function TreePicture({ tree, active, visited = [], label }) {
  const nodes = []
  function position(node, depth) {
    if (!node) return
    position(node.left, depth + 1)
    nodes.push({ ...node, x: 35 + nodes.length * 52, y: 30 + depth * 58 })
    position(node.right, depth + 1)
  }
  position(tree, 0)
  const byId = new Map(nodes.map(node => [node.id, node]))
  const width = Math.max(130, nodes.length * 52 + 18)
  const height = Math.max(100, 62 + Math.max(0, bstHeight(tree)) * 58)
  return (
    <svg
      className="tree-family-picture"
      viewBox={`0 0 ${width} ${height}`}
      role="img"
      aria-label={label}
    >
      {nodes.flatMap(node =>
        [node.left, node.right].filter(Boolean).map(child => {
          const to = byId.get(child.id)
          return <line key={child.id} x1={node.x} y1={node.y} x2={to.x} y2={to.y} />
        }),
      )}
      {nodes.map(node => (
        <g
          key={node.id}
          className={node.id === active ? 'current' : visited.includes(node.id) ? 'visited' : ''}
        >
          <circle cx={node.x} cy={node.y} r="18" />
          <text x={node.x} y={node.y} dy=".35em" textAnchor="middle">
            {node.key}
          </text>
        </g>
      ))}
    </svg>
  )
}

export default function TreeFamiliesLesson({ onOpen }) {
  const { language, text } = useLanguage()
  const labels = treeFamilyTranslations[language]
  const [preset, setPreset] = useState('branching')
  const [operation, setOperation] = useState('search')
  const [key, setKey] = useState(7)
  const [index, setIndex] = useState(0)
  const [playing, setPlaying] = useState(false)
  const steps = useMemo(
    () => bstTrace(bstPresets[preset], operation, key),
    [preset, operation, key],
  )
  const step = steps[index]
  const last = steps.length - 1
  useEffect(() => {
    if (!playing) return
    const timer = setTimeout(() => {
      setIndex(index + 1)
      if (index + 1 === last) setPlaying(false)
    }, 1400)
    return () => clearTimeout(timer)
  }, [playing, index, last])
  function reset() {
    setIndex(0)
    setPlaying(false)
  }
  function seek(target) {
    setPlaying(false)
    setIndex(target)
  }
  function play() {
    if (index === last) setIndex(0)
    setPlaying(!playing)
  }

  return (
    <section className="tree-families" aria-labelledby="tree-families-title">
      <h2 id="tree-families-title">{labels.title}</h2>
      <p>{labels.intro}</p>
      <div className="tree-family-catalog">
        {labels.families.map(([title, body]) => (
          <details key={title}>
            <summary>{title}</summary>
            <p>{body}</p>
          </details>
        ))}
      </div>
      <div className="lab-shell tree-node-anatomy">
        <h3>{labels.nodeTitle}</h3>
        <div className="tree-family-pair">
          <div>
            <h4>{labels.general}</h4>
            <pre className="code-block">
              <code>
                {
                  '      R\n    / | \\\n   X  Y  Z\n\nR.firstChild → X\nX.nextSibling → Y → Z → null'
                }
              </code>
            </pre>
            <p>{labels.generalNote}</p>
          </div>
          <div>
            <h4>{labels.binary}</h4>
            <pre className="code-block">
              <code>
                {
                  '       [item = 4]\n        /     \\\n   left = 2  right = 6\n\n2.parent → 4 ← 6.parent\n2.left = null; 2.right = null'
                }
              </code>
            </pre>
            <p>{labels.binaryNote}</p>
          </div>
        </div>
        <p>{labels.terms}</p>
        <p>{labels.shapes}</p>
      </div>
      <section
        className="lab-shell bst-lesson"
        aria-labelledby="bst-title"
        data-operation={operation}
        data-step={index}
      >
        <h3 id="bst-title">{labels.bstTitle}</h3>
        <p>{labels.rule}</p>
        <div className="bst-toolbar">
          <label>
            {labels.preset}
            <select
              value={preset}
              onChange={event => {
                reset()
                setPreset(event.target.value)
              }}
            >
              {Object.keys(bstPresets).map(id => (
                <option key={id} value={id}>
                  {labels.presets[id]}
                </option>
              ))}
            </select>
          </label>
          <label>
            {labels.key}
            <input
              type="number"
              min="0"
              max="99"
              value={key}
              disabled={['min', 'max'].includes(operation)}
              onChange={event => {
                const value = Number(event.target.value)
                if (Number.isInteger(value) && value >= 0 && value <= 99) {
                  reset()
                  setKey(value)
                }
              }}
            />
          </label>
        </div>
        <div className="bst-operations" role="group" aria-label={labels.bstTitle}>
          {Object.entries(labels.operations).map(([id, name]) => (
            <button
              type="button"
              aria-pressed={operation === id}
              key={id}
              onClick={() => {
                reset()
                setOperation(id)
              }}
            >
              {name}
            </button>
          ))}
        </div>
        <div className="bst-workspace">
          <div className="bst-drawing">
            {step.tree ? (
              <TreePicture
                tree={step.tree}
                active={step.active}
                visited={step.visited}
                label={labels.drawing}
              />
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
                <dt>{labels.visits}</dt>
                <dd>{step.visited.length}</dd>
              </div>
            </dl>
            <p role="status">{labels.events[step.event]}</p>
            <p className="bst-key-status">
              <code>
                {labels.operations[operation]}({['min', 'max'].includes(operation) ? '' : key})
              </code>
            </p>
            <div className="playback">
              <button type="button" disabled={index === 0} onClick={() => seek(index - 1)}>
                {text.ui.back}
              </button>
              <button type="button" onClick={play}>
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
              <button type="button" onClick={reset}>
                {text.ui.reset}
              </button>
            </div>
            <p className="step-text">
              {index + 1} / {steps.length}
            </p>
          </div>
        </div>
        <p>{labels.deletion}</p>
        <details className="bst-comparison">
          <summary>{labels.compare}</summary>
          <div className="tree-family-pair">
            {['branching', 'chain'].map(id => {
              const trace = bstTrace(bstPresets[id], 'search', 7)
              const final = trace[trace.length - 1]
              return (
                <div key={id}>
                  <h4>{labels.presets[id]}</h4>
                  <TreePicture tree={final.tree} visited={final.visited} label={labels.drawing} />
                </div>
              )
            })}
          </div>
          <p>{labels.compareNote}</p>
        </details>
        <p>{labels.complexity}</p>
        <p>{labels.stack}</p>
        <details className="bst-source">
          <summary>{labels.code}</summary>
          <p>{labels.codeNote}</p>
          <a className="java-download" href={download} download="TraBstLesson.java">
            {labels.download}
          </a>
          <pre className="code-block" tabIndex={0}>
            <code>
              {
                'javac -cp traj.jar TraBstLesson.java\njava -cp ".:traj.jar" TraBstLesson 4,2,6,1,3,5,7 delete 4'
              }
            </code>
          </pre>
          <pre className="code-block" tabIndex={0}>
            <code>{source}</code>
          </pre>
        </details>
      </section>
      <div className="callout-actions">
        <button type="button" onClick={() => onOpen('heap')}>
          {labels.heapLink}
        </button>
        <button type="button" onClick={() => onOpen('external-memory')}>
          {labels.filesLink}
        </button>
      </div>
    </section>
  )
}
