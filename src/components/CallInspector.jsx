import { useMemo } from 'react'
import { dfsCode, dfsDriverCode } from '../data/recursiveDfs.js'
import { recursionExamples } from '../data/recursion.js'
import { useLanguage } from '../i18n/LanguageContext.jsx'
import { callInspectionTranslations } from '../i18n/callInspection.js'
import { formatMessage } from '../i18n/index.js'
import { indexCallMoments, inspectCall } from '../utils/callInspection.js'
import './callInspection.css'

const callName = (kind, node) => `${kind}(${node.n}) #${node.id + 1}`

function CallLocation({ kind, location, labels }) {
  const method = location.method ?? kind
  const source =
    kind === 'dfs' ? (method === 'dfs' ? dfsCode : dfsDriverCode) : recursionExamples[kind].code
  return (
    <>
      {formatMessage(labels.line, { method, line: location.line })}
      <code className="inspection-line">{source.split('\n')[location.line - 1].trim()}</code>
    </>
  )
}

function CallState({ kind, view, graph, labels }) {
  const { node, parent, pendingChild, incoming, step } = view
  const dfs = kind === 'dfs'
  const continuation = node.continuation
  const waitingFor = pendingChild
    ? callName(kind, pendingChild)
    : `${kind}(${continuation?.nextN ?? continuation?.child})`
  const incomingCall = incoming && callName(kind, step.nodes[incoming.from])
  return (
    <>
      <div className="inspection-frame-heading">
        <strong>
          <code>{callName(kind, node)}</code>
        </strong>
        <span data-call-status={node.status}>{labels[node.status]}</span>
      </div>
      {node.status === 'done' && <p className="inspection-note">{labels.history}</p>}
      <dl className="inspection-fields">
        <div>
          <dt>{labels.arguments}</dt>
          <dd>
            <code>
              {dfs ? 'v' : 'n'} = {node.n}
            </code>
            {dfs && <code>visited, pre, post</code>}
          </dd>
        </div>
        <div>
          <dt>{labels.parent}</dt>
          <dd>{parent ? <code>{callName(kind, parent)}</code> : labels.program}</dd>
        </div>
        <div>
          <dt>{labels.locals}</dt>
          <dd data-call-locals>
            {Object.entries(node.locals).map(([name, value]) => (
              <code key={name}>
                {name} = {value ?? labels.pending}
              </code>
            ))}
            {dfs && node.cursor !== null && (
              <code>
                neighbors ·{' '}
                {formatMessage(labels.iterator, {
                  count: node.cursor,
                  total: graph[node.v].length,
                })}
              </code>
            )}
          </dd>
        </div>
        <div>
          <dt>{dfs ? labels.control : labels.result}</dt>
          <dd data-call-result>
            {dfs
              ? labels[node.status === 'done' ? 'voidDone' : 'voidPending']
              : (node.result ?? labels.emptyResult)}
          </dd>
        </div>
        {continuation && (
          <div>
            <dt>{labels.resumesAt}</dt>
            <dd>
              {!incoming && <span>{formatMessage(labels.waitsFor, { call: waitingFor })}</span>}
              <CallLocation kind={kind} location={continuation} labels={labels} />
            </dd>
          </div>
        )}
        {node.returnTo && (
          <div>
            <dt>{labels.returnsTo}</dt>
            <dd>
              <CallLocation kind={kind} location={node.returnTo} labels={labels} />
            </dd>
          </div>
        )}
      </dl>
      {incoming && (
        <p className="inspection-transfer" data-call-incoming>
          {formatMessage(labels[dfs ? 'incomingVoid' : 'incoming'], {
            ...incoming,
            call: incomingCall,
          })}
        </p>
      )}
      {dfs && (
        <div className="inspection-shared">
          <strong>{labels.shared}</strong>
          <div>
            <code>
              {'visited: {'}
              {step.visited.map((seen, vertex) => `${vertex}: ${seen}`).join(', ')}
              {'}'}
            </code>
            <code>PRE: [{step.pre.join(', ')}]</code>
            <code>POST: [{step.post.join(', ')}]</code>
          </div>
        </div>
      )}
    </>
  )
}

export default function CallInspector({
  kind,
  frames,
  index,
  selection,
  onSeek,
  messages,
  graph,
  onExploreCycle,
  recurrenceOnPage = true,
}) {
  const { language } = useLanguage()
  const labels = callInspectionTranslations[language]
  const moments = useMemo(() => indexCallMoments(frames), [frames])
  const { pinnedId, setPinnedId, disclosure } = selection
  const view = inspectCall(frames, moments, index, pinnedId)
  const { node, step, currentEvent, currentEventIndex, previous, next } = view
  const entry = view.first ?? moments[0]?.[0]

  function goTo(moment) {
    setPinnedId(view.id)
    onSeek(moment)
  }

  return (
    <details className="call-inspector" ref={disclosure} data-inspected-call={view.id}>
      <summary>
        {labels.title}
        {node && <code>{callName(kind, node)}</code>}
      </summary>
      <div className="call-inspector-body">
        <p>{labels.intro}</p>
        {onExploreCycle && (
          <button className="inspection-cycle" onClick={onExploreCycle}>
            {labels.dfsCycle}
          </button>
        )}
        <label className="inspection-select">
          {labels.select}
          <select
            value={pinnedId ?? ''}
            onChange={event =>
              setPinnedId(event.target.value === '' ? null : Number(event.target.value))
            }
          >
            <option value="">{labels.follow}</option>
            {pinnedId !== null && !node && <option value={pinnedId}>#{pinnedId + 1}</option>}
            {step.nodes.map(call => (
              <option key={call.id} value={call.id}>
                {callName(kind, call)}
              </option>
            ))}
          </select>
        </label>
        {node ? (
          <>
            <div className="inspection-controls">
              <button disabled={previous === undefined} onClick={() => goTo(previous)}>
                {labels.previous}
              </button>
              <button disabled={next === undefined} onClick={() => goTo(next)}>
                {labels.next}
              </button>
            </div>
            <CallState kind={kind} view={view} graph={graph} labels={labels} />
            {currentEvent && !view.incoming && (
              <div className="inspection-event" role="status">
                <strong>{labels.currentMoment}</strong>
                <span>{formatMessage(labels.timelineStep, { step: currentEventIndex + 1 })}</span>
                <p>
                  {formatMessage(messages[currentEvent.message.key], currentEvent.message.values)}
                </p>
                {currentEvent.current === node.id &&
                  currentEvent.line !== null &&
                  !node.continuation && (
                    <div className="inspection-event-code">
                      <CallLocation kind={kind} location={currentEvent} labels={labels} />
                    </div>
                  )}
              </div>
            )}
            <details>
              <summary>{labels.timeline}</summary>
              <ol className="inspection-timeline">
                {view.seen.map(moment => {
                  const { key, values } = frames[moment].message
                  return (
                    <li key={moment}>
                      <button
                        aria-current={moment === index ? 'step' : undefined}
                        onClick={() => goTo(moment)}
                      >
                        {formatMessage(labels.timelineStep, { step: moment + 1 })} ·{' '}
                        {formatMessage(messages[key], values)}
                      </button>
                    </li>
                  )
                })}
              </ol>
            </details>
          </>
        ) : (
          <div className="inspection-empty">
            <p>
              {pinnedId === null
                ? labels.noCall
                : formatMessage(labels.notEntered, { id: pinnedId + 1 })}
            </p>
            {entry !== undefined && <button onClick={() => goTo(entry)}>{labels.first}</button>}
          </div>
        )}
        <details>
          <summary>{labels.learnMore}</summary>
          <p>{labels.sharing}</p>
          <p>{labels.resumeNote}</p>
          {kind === 'dfs' && <p>{labels.dfsArrow}</p>}
          <p>{labels.cost}</p>
          <p>{labels.sameTree}</p>
          {recurrenceOnPage ? (
            <button
              onClick={() =>
                document
                  .getElementById('recurrence-tree-lab')
                  ?.scrollIntoView({ block: 'start', behavior: 'instant' })
              }
            >
              {labels.recurrence}
            </button>
          ) : (
            <a href="#recursion">{labels.recurrence}</a>
          )}
        </details>
        <details>
          <summary>{labels.questionsTitle}</summary>
          <ul>
            {labels.questions.map(question => (
              <li key={question}>{question}</li>
            ))}
          </ul>
        </details>
      </div>
    </details>
  )
}
