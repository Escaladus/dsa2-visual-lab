import { useEffect, useMemo, useRef } from 'react'
import { formatMessage } from '../i18n/index.js'
import { layoutMultiway } from '../utils/multiwayLesson.js'

export default function MultiwayTreePicture({
  tree,
  active,
  selected,
  keyIndex,
  branch,
  capacity,
  label,
  nodeLabel,
  empty,
  onSelect,
}) {
  const scroll = useRef(null)
  const layout = useMemo(() => layoutMultiway(tree), [tree])
  const byId = new Map(layout.nodes.map(node => [node.id, node]))
  useEffect(() => {
    const element = scroll.current
    const target = layout.nodes.find(node => node.id === (selected ?? active)) ?? layout.nodes[0]
    const center = () => {
      const scale = Math.max(layout.width, element.clientWidth) / layout.width
      element.scrollLeft = target ? Math.max(0, target.x * scale - element.clientWidth / 2) : 0
    }
    center()
    const observer = new ResizeObserver(center)
    observer.observe(element)
    return () => observer.disconnect()
  }, [layout, active, selected])
  return (
    <div
      className="multiway-tree-scroll"
      ref={scroll}
      tabIndex={0}
      role="region"
      aria-label={label}
    >
      {tree ? (
        <svg
          className="multiway-picture"
          viewBox={`0 0 ${layout.width} ${layout.height}`}
          style={{ minWidth: layout.width }}
          role={onSelect ? 'group' : 'img'}
          aria-label={label}
        >
          {layout.nodes.flatMap(node =>
            node.children.map((child, index) => {
              const to = byId.get(child.id)
              const x = node.x - node.width / 2 + (index * node.width) / node.keys.length
              const path = `M ${x} ${node.y + 21} L ${to.x} ${to.y - 21}`
              return (
                <g
                  className={
                    node.id === active && index === branch
                      ? 'multiway-edge chosen'
                      : 'multiway-edge'
                  }
                  key={`edge-${child.id}`}
                  data-from={node.id}
                  data-to={child.id}
                  data-branch={index}
                >
                  <path d={path} style={{ d: `path("${path}")` }} />
                  <text x={x + (to.x - x) * 0.3} y={node.y + 42} textAnchor="middle">
                    {index}
                  </text>
                </g>
              )
            }),
          )}
          {layout.nodes.map(node => (
            <g
              key={node.id}
              data-node-id={node.id}
              data-keys={node.keys.join(',')}
              data-key-count={node.keys.length}
              className={`multiway-node ${node.id === active ? 'current' : ''} ${node.id === selected ? 'inspected' : ''} ${node.keys.length > capacity ? 'overflow' : ''}`}
              style={{ transform: `translate(${node.x}px, ${node.y}px)` }}
              role={onSelect ? 'button' : undefined}
              tabIndex={onSelect ? 0 : undefined}
              aria-label={formatMessage(nodeLabel, { keys: node.keys.join(', ') })}
              aria-pressed={onSelect ? node.id === selected : undefined}
              onClick={onSelect ? () => onSelect(node.id) : undefined}
              onKeyDown={
                onSelect
                  ? event => {
                      if (event.key === 'Enter' || event.key === ' ') {
                        event.preventDefault()
                        onSelect(node.id)
                      }
                    }
                  : undefined
              }
            >
              <rect
                className="multiway-node-box"
                x={-node.width / 2}
                y="-21"
                width={node.width}
                height="42"
                rx="8"
              />
              {node.keys.map((key, index) => (
                <g
                  key={index}
                  data-key={key}
                  className={
                    node.id === active && index === keyIndex
                      ? 'multiway-key current-key'
                      : 'multiway-key'
                  }
                >
                  {node.id === active && index === keyIndex && (
                    <rect
                      x={-node.width / 2 + 44 * index + 3}
                      y="-18"
                      width="38"
                      height="36"
                      rx="5"
                    />
                  )}
                  {index > 0 && (
                    <path
                      className="multiway-separator"
                      d={`M ${-node.width / 2 + 44 * index} -16 L ${-node.width / 2 + 44 * index} 16`}
                    />
                  )}
                  <text x={-node.width / 2 + 44 * index + 22} y="0" dy=".35em" textAnchor="middle">
                    {key}
                  </text>
                </g>
              ))}
            </g>
          ))}
        </svg>
      ) : (
        <p className="multiway-empty">{empty}</p>
      )}
    </div>
  )
}
