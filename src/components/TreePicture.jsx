import { bstHeight } from '../utils/bstLesson.js'

export default function TreePicture({ tree, active, visited = [], label, metrics = false }) {
  const nodes = []
  function position(node, depth) {
    if (!node) return
    position(node.left, depth + 1)
    nodes.push({
      ...node,
      x: 35 + nodes.length * (metrics ? 78 : 52),
      y: 30 + depth * (metrics ? 82 : 58),
    })
    position(node.right, depth + 1)
  }
  position(tree, 0)
  const byId = new Map(nodes.map(node => [node.id, node]))
  const width = Math.max(130, nodes.length * (metrics ? 78 : 52) + 18)
  const height = Math.max(
    100,
    (metrics ? 76 : 62) + Math.max(0, bstHeight(tree)) * (metrics ? 82 : 58),
  )
  return (
    <svg
      className={metrics ? 'tree-family-picture avl-picture' : 'tree-family-picture'}
      viewBox={`0 0 ${width} ${height}`}
      role="img"
      aria-label={label}
    >
      {nodes.flatMap(node =>
        [node.left, node.right].filter(Boolean).map(child => {
          const to = byId.get(child.id)
          const path = `M ${node.x} ${node.y} L ${to.x} ${to.y}`
          return (
            <path
              className="tree-family-edge"
              key={child.id}
              d={path}
              style={metrics ? { d: `path("${path}")` } : undefined}
            />
          )
        }),
      )}
      {nodes.map(node => (
        <g
          key={node.id}
          data-key={node.key}
          style={{ transform: `translate(${node.x}px, ${node.y}px)` }}
          className={[
            node.id === active ? 'current' : visited.includes(node.id) ? 'visited' : '',
            metrics && Math.abs((node.left?.height ?? -1) - (node.right?.height ?? -1)) > 1
              ? 'unbalanced'
              : '',
          ].join(' ')}
        >
          <circle cx="0" cy="0" r="18" />
          <text x="0" y="0" dy=".35em" textAnchor="middle">
            {node.key}
          </text>
          {metrics && (
            <text
              className="avl-node-metrics"
              x="0"
              y="32"
              textAnchor="middle"
            >{`h=${node.height} BF=${(node.left?.height ?? -1) - (node.right?.height ?? -1)}`}</text>
          )}
        </g>
      ))}
    </svg>
  )
}
