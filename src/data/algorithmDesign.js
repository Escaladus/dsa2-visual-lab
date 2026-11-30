import { createGraphTraversalTrace, traversalPath } from '../utils/graphTraversal.js'
import { traversalExamples } from './graphTraversal.js'

export const designGraph = traversalExamples.dag
export const designStart = 0
export const designTargets = [2, 4, 0]

const settings = { start: designStart, directed: true }
const bfs = createGraphTraversalTrace(designGraph.graph, { ...settings, algorithm: 'bfs' })
const final = bfs.at(-1)

export const firstDfsPath = traversalPath(
  createGraphTraversalTrace(designGraph.graph, settings).at(-1),
  designTargets[0],
)

const walkthrough = bfs.flatMap(snapshot => {
  const { key, values } = snapshot.message
  if (key === 'enqueue') {
    return [
      { phase: snapshot.edge ? 'enqueue' : 'init', snapshot, values: snapshot.edge ?? values },
    ]
  }
  if (key === 'adopt') {
    return [{ phase: 'adopt', snapshot, values: snapshot.edge }]
  }
  if (key === 'dequeue' || key === 'bfsSkip') {
    return [{ phase: key, snapshot, values }]
  }
  return []
})

export function designPathSteps(target) {
  const path = traversalPath(final, target)
  const backward = [...path].reverse()
  return [
    ...walkthrough,
    { phase: 'finish', snapshot: final, values: {} },
    ...backward.map((vertex, index) => {
      const chain = backward.slice(0, index + 1)
      return {
        phase: 'backtrack',
        snapshot: { ...final, vertex },
        values: { vertex },
        chain,
        path: [...chain].reverse(),
      }
    }),
    {
      phase: path.length ? 'result' : 'unreachable',
      snapshot: final,
      values: { target, hops: Math.max(0, path.length - 1) },
      path,
    },
  ]
}
