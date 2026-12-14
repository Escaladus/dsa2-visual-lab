import { bstHeight } from '../utils/bstLesson.js'

export default function TreePicture({
  tree,
  active,
  visited = [],
  label,
  metrics = false,
  redBlack = false,
  showNil = false,
  extra = null,
}) {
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
    (metrics || showNil ? 88 : 62) + Math.max(0, bstHeight(tree)) * (metrics ? 82 : 58),
  )
  return (
    <svg
      className={`tree-family-picture ${metrics ? 'avl-picture' : ''} ${redBlack ? 'rb-picture' : ''}`}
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
              style={metrics || redBlack ? { d: `path("${path}")` } : undefined}
            />
          )
        }),
      )}
      {nodes.map(node => (
        <g
          key={node.id}
          data-key={node.key}
          data-colour={redBlack ? (node.red ? 'red' : 'black') : undefined}
          style={{ transform: `translate(${node.x}px, ${node.y}px)` }}
          className={[
            node.id === active ? 'current' : visited.includes(node.id) ? 'visited' : '',
            redBlack && extra?.node === node.id ? 'rb-deficit' : '',
            metrics && Math.abs((node.left?.height ?? -1) - (node.right?.height ?? -1)) > 1
              ? 'unbalanced'
              : '',
          ].join(' ')}
        >
          <circle cx="0" cy="0" r="18" />
          <text x="0" y="0" dy=".35em" textAnchor="middle">
            {node.key}
            {redBlack ? (node.red ? 'ᴿ' : 'ᴮ') : ''}
          </text>
          {metrics && (
            <text
              className="avl-node-metrics"
              x="0"
              y="32"
              textAnchor="middle"
            >{`h=${node.height} BF=${(node.left?.height ?? -1) - (node.right?.height ?? -1)}`}</text>
          )}
          {redBlack &&
            showNil &&
            ['left', 'right']
              .filter(side => !node[side])
              .map(side => (
                <g
                  key={side}
                  className={
                    extra?.node === null && extra.parent === node.id && extra.side === side
                      ? 'rb-nil rb-deficit'
                      : 'rb-nil'
                  }
                  transform={`translate(${side === 'left' ? -23 : 23}, 40)`}
                >
                  <path
                    className="tree-family-edge"
                    d={`M ${side === 'left' ? 16 : -16} -25 L 0 -7`}
                  />
                  <rect x="-12" y="-7" width="24" height="14" rx="3" />
                  <text x="0" y="0" dy=".35em" textAnchor="middle">
                    NIL
                  </text>
                </g>
              ))}
        </g>
      ))}
    </svg>
  )
}
