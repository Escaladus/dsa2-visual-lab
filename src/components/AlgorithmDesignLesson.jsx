import { useState } from 'react'
import {
  designGraph,
  designPathSteps,
  designStart,
  designTargets,
  firstDfsPath,
} from '../data/algorithmDesign.js'
import { algorithmDesignTranslations } from '../i18n/algorithmDesign.js'
import { graphTraversalTranslations } from '../i18n/graphTraversal.js'
import { formatMessage } from '../i18n/index.js'
import { useLanguage } from '../i18n/LanguageContext.jsx'
import { TraExamplesDownload, TraJavaExample } from './TraJavaExamples.jsx'
import TraversalGraph from './TraversalGraph.jsx'
import './algorithmDesign.css'

const phaseLine = {
  init: 0,
  dequeue: 1,
  bfsSkip: 2,
  adopt: 3,
  enqueue: 4,
  finish: 5,
  backtrack: 6,
  result: 7,
  unreachable: 7,
}
const lessonLinks = ['graph-dfs/dfs-reachable', 'graph-bfs/bfs-path', 'recursion', 'complexity']
const pathText = vertices => `[${vertices.join(', ')}]`
const walkthroughs = new Map(designTargets.map(target => [target, designPathSteps(target)]))

function PathWalkthrough({ labels, graphLabels, ui }) {
  const [target, setTarget] = useState(designTargets[0])
  const [index, setIndex] = useState(0)
  const steps = walkthroughs.get(target)
  const { phase, snapshot, values, path, chain } = steps[index]
  const finished = phase === 'result' || phase === 'unreachable'
  const parents = snapshot.parent.flatMap((parent, vertex) => {
    if (vertex === designStart) return [`${vertex} ↦ null`]
    return parent < 0 ? [] : [`${vertex} ↦ ${parent}`]
  })

  return (
    <section className="design-walkthrough" aria-labelledby="design-trace-title">
      <h3 id="design-trace-title">{labels.traceTitle}</h3>
      <p>{labels.traceIntro}</p>
      <fieldset className="design-targets">
        <legend>{labels.target}</legend>
        {designTargets.map(vertex => (
          <button
            key={vertex}
            type="button"
            aria-pressed={target === vertex}
            onClick={() => {
              if (vertex !== target) {
                setTarget(vertex)
                setIndex(0)
              }
            }}
          >
            {vertex}
          </button>
        ))}
      </fieldset>
      <div className="design-trace-grid">
        <div className="design-trace-visual">
          <TraversalGraph
            example={designGraph}
            step={snapshot}
            labels={{
              ...graphLabels,
              target: labels.target,
              graphLabel: formatMessage(labels.graph, { target }),
            }}
            showColors={false}
            target={target}
            path={path}
          />
          <dl className="design-trace-state">
            <div>
              <dt>{labels.queue}</dt>
              <dd data-design-queue>
                <code>{pathText(snapshot.queue)}</code>
              </dd>
            </div>
            <div>
              <dt>{labels.parents}</dt>
              <dd data-design-parents>
                {parents.map(parent => (
                  <code key={parent}>{parent}</code>
                ))}
              </dd>
            </div>
            {chain && (
              <div>
                <dt>{labels.chain}</dt>
                <dd>
                  <code>{pathText(chain)}</code>
                </dd>
              </div>
            )}
            {finished && (
              <div>
                <dt>{ui.result}</dt>
                <dd data-design-result>
                  <code>{pathText(path)}</code>
                </dd>
              </div>
            )}
          </dl>
          <div className="design-step-feedback" role="status" data-design-phase={phase}>
            <span>{formatMessage(labels.progress, { step: index + 1, total: steps.length })}</span>
            <p>{formatMessage(labels.events[phase], values)}</p>
          </div>
          <div className="design-step-controls" role="group" aria-label={labels.traceTitle}>
            <button type="button" disabled={index === 0} onClick={() => setIndex(index - 1)}>
              {labels.back}
            </button>
            <button
              type="button"
              disabled={index === steps.length - 1}
              onClick={() => setIndex(index + 1)}
            >
              {labels.next}
            </button>
            <button type="button" disabled={index === 0} onClick={() => setIndex(0)}>
              {labels.reset}
            </button>
          </div>
        </div>
        <div className="design-pseudocode">
          <h4>{labels.pseudocode}</h4>
          <ol>
            {labels.steps.map((line, i) => (
              <li key={line} aria-current={i === phaseLine[phase] ? 'step' : undefined}>
                {line}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}

export default function AlgorithmDesignLesson({ onOpen }) {
  const { language, text } = useLanguage()
  const labels = algorithmDesignTranslations[language]
  const shortest = walkthroughs.get(designTargets[0]).at(-1).path
  return (
    <div className="algorithm-design">
      <section className="design-checklist" aria-labelledby="design-checklist-title">
        <h2 id="design-checklist-title">{labels.checklistTitle}</h2>
        <ol>
          {labels.checklist.map(([title, description]) => (
            <li key={title}>
              <strong>{title}</strong> {description}
            </li>
          ))}
        </ol>
      </section>

      <section className="design-chapter" aria-labelledby="design-bfs-title">
        <h2 id="design-bfs-title">{labels.bfsTitle}</h2>
        <p>{labels.problem}</p>
        <h3>{labels.contractTitle}</h3>
        <p className="design-signature">
          <code>List&lt;Vertex&gt; shortestPath(Vertex start, Vertex target)</code>
        </p>
        <ul>
          {labels.contract.map(item => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <div className="design-counterexample">
          <h3>{labels.counterexampleTitle}</h3>
          <p>
            {formatMessage(labels.counterexample, {
              dfs: pathText(firstDfsPath),
              dfsHops: firstDfsPath.length - 1,
              bfs: pathText(shortest),
              bfsHops: shortest.length - 1,
            })}
          </p>
        </div>
        <h3>{labels.stateTitle}</h3>
        <p>{labels.state}</p>
        <PathWalkthrough
          labels={labels}
          graphLabels={graphTraversalTranslations[language]}
          ui={text.ui}
        />
        <TraJavaExample id="designShortestPath" initiallyOpen />
        <h3>{labels.proofTitle}</h3>
        <dl className="design-reasoning">
          {labels.proof.map(([title, description]) => (
            <div key={title}>
              <dt>{title}</dt>
              <dd>{description}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="design-chapter" aria-labelledby="design-dfs-title">
        <h2 id="design-dfs-title">{labels.dfsTitle}</h2>
        <p>{labels.dfsGraph}</p>
        <p>{labels.dfsContract}</p>
        <ol>
          {labels.dfsReasoning.map(item => (
            <li key={item}>{item}</li>
          ))}
        </ol>
        <TraJavaExample id="designReachableCount" />
        <TraExamplesDownload />
      </section>

      <section className="design-chapter" aria-labelledby="design-practice-title">
        <h2 id="design-practice-title">{labels.practiceTitle}</h2>
        <p>{labels.practicePrompt}</p>
        <details className="design-practice-answer">
          <summary>{labels.practiceReveal}</summary>
          <ol>
            {labels.practiceSolution.map(item => (
              <li key={item}>{item}</li>
            ))}
          </ol>
        </details>
      </section>

      <nav className="design-links" aria-label={labels.linksTitle}>
        <h2>{labels.linksTitle}</h2>
        <ul>
          {lessonLinks.map((link, i) => (
            <li key={link}>
              <a
                href={`#${link}`}
                onClick={event => {
                  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
                  event.preventDefault()
                  onOpen(link)
                }}
              >
                {labels.links[i]}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  )
}
