import { useEffect, useRef } from 'react'
import { growthInputAxis } from '../utils/complexityGrowth.js'
import { useTheme } from '../ThemeContext.jsx'

const plotBounds = (width, height) => ({
  left: width < 360 ? 51 : 61,
  top: 33,
  right: width - (width >= 490 ? 96 : 18),
  bottom: height - 48,
})

function line(context, fromX, fromY, toX, toY) {
  context.beginPath()
  context.moveTo(fromX, fromY)
  context.lineTo(toX, toY)
  context.stroke()
}

function drawChart(canvas, { n, end, series, axis, locale, labels }) {
  const { width, height } = canvas.getBoundingClientRect()
  const context = canvas.getContext('2d')
  if (!width || !height || !context) return
  const styles = getComputedStyle(canvas)
  const paint = name => styles.getPropertyValue(name).trim()
  const curves = series.map(curve => ({ ...curve, color: paint(curve.color) }))

  const pixels = window.devicePixelRatio || 1
  canvas.width = Math.round(width * pixels)
  canvas.height = Math.round(height * pixels)
  context.setTransform(pixels, 0, 0, pixels, 0, 0)
  const { left, top, right, bottom } = plotBounds(width, height)
  const inputAxis = growthInputAxis(end)
  const x = value => left + inputAxis.position(value) * (right - left)
  const y = value => bottom - axis.position(value) * (bottom - top)
  const short = new Intl.NumberFormat(locale, { notation: 'compact', maximumFractionDigits: 1 })
  const scientific = new Intl.NumberFormat(locale, {
    notation: 'scientific',
    maximumFractionDigits: 1,
  })
  const format = value => (value >= 1e9 ? scientific : short).format(value)

  context.font = '12px system-ui, sans-serif'
  context.fillStyle = paint('--chart-label')
  context.textBaseline = 'middle'
  context.textAlign = 'left'
  context.fillText(labels.work, 12, 14)
  context.textAlign = 'center'
  context.fillText(labels.input, (left + right) / 2, height - 10)

  context.lineWidth = 1
  context.strokeStyle = paint('--chart-grid')
  context.textAlign = 'right'
  for (const tick of axis.ticks) {
    line(context, left, y(tick), right, y(tick))
    context.fillText(format(tick), left - 7, y(tick))
  }
  const divisions = width < 420 ? 3 : 4
  for (let division = 0; division <= divisions; division++) {
    const tick = Math.round(inputAxis.inputAt(division / divisions))
    line(context, x(tick), top, x(tick), bottom)
    context.textAlign = division === 0 ? 'left' : division === divisions ? 'right' : 'center'
    context.fillText(format(tick), x(tick), bottom + 16)
  }
  context.strokeStyle = paint('--chart-axis')
  line(context, left, top, left, bottom)
  line(context, left, bottom, right, bottom)

  context.lineWidth = 2.4
  context.lineJoin = 'round'
  const exits = []
  for (const { id, work, color, dash, integer } of curves) {
    const samples = integer ? end - 1 : Math.max(1, Math.floor(right - left))
    let previousInput = 1
    let previousWork = work(1)
    context.strokeStyle = color
    context.setLineDash(dash)
    context.beginPath()
    context.moveTo(x(previousInput), y(previousWork))
    for (let sample = 1; sample <= samples; sample++) {
      const input = integer ? sample + 1 : inputAxis.inputAt(sample / samples)
      const value = work(input)
      if (value > axis.limit) {
        const fraction = (axis.limit - previousWork) / (value - previousWork)
        const exitX = x(previousInput + fraction * (input - previousInput))
        context.lineTo(exitX, top)
        exits.push({ id, color, x: exitX })
        break
      }
      context.lineTo(x(input), y(value))
      previousInput = input
      previousWork = value
    }
    context.stroke()
  }

  context.strokeStyle = paint('--chart-selection')
  context.lineWidth = 1
  context.setLineDash([3, 5])
  line(context, x(n), top, x(n), bottom)
  context.setLineDash([])
  const markerFill = paint('--chart-background')
  for (const { work, color } of curves) {
    const value = work(n)
    if (value > axis.limit) continue
    context.fillStyle = markerFill
    context.strokeStyle = color
    context.lineWidth = 2
    context.beginPath()
    context.arc(x(n), y(value), 3.8, 0, 2 * Math.PI)
    context.fill()
    context.stroke()
  }

  // Label visible endpoints where there is room. The legend covers the rest.
  if (width >= 490) {
    context.textAlign = 'center'
    let labelStart = Math.max(left, 12 + context.measureText(labels.work).width + 8)
    for (const exit of exits.sort((a, b) => a.x - b.x)) {
      const halfWidth = context.measureText(exit.id).width / 2
      if (exit.x - halfWidth < labelStart || exit.x + halfWidth > right) continue
      context.fillStyle = exit.color
      context.fillText(exit.id, exit.x, top - 10)
      labelStart = exit.x + halfWidth + 8
    }
    const endpoints = curves
      .map(({ id, color, work }) => ({ id, color, value: work(end) }))
      .filter(({ value }) => value <= axis.limit)
      .map(endpoint => ({ ...endpoint, y: y(endpoint.value) }))
    endpoints.sort((a, b) => a.y - b.y)
    context.textAlign = 'left'
    context.lineWidth = 1
    context.setLineDash([])
    let available = bottom
    for (let index = endpoints.length - 1; index >= 0; index--) {
      const endpoint = endpoints[index]
      const labelY = Math.max(top + 16 * index, Math.min(available, endpoint.y))
      context.fillStyle = endpoint.color
      context.strokeStyle = endpoint.color
      line(context, right + 3, endpoint.y, right + 12, labelY)
      context.fillText(endpoint.id, right + 16, labelY)
      available = labelY - 16
    }
  }
}

export default function ComplexityGrowthChart({ n, end, series, axis, locale, labels, onSelect }) {
  const canvas = useRef(null)
  const { theme } = useTheme()
  useEffect(() => {
    const element = canvas.current
    const draw = () => drawChart(element, { n, end, series, axis, locale, labels })
    const observer = new ResizeObserver(draw)
    observer.observe(element)
    draw()
    return () => observer.disconnect()
  }, [n, end, series, axis, locale, labels, theme])

  function chooseSize(event) {
    const bounds = event.currentTarget.getBoundingClientRect()
    const { left, right, top, bottom } = plotBounds(bounds.width, bounds.height)
    const position = event.clientX - bounds.left
    const height = event.clientY - bounds.top
    if (position < left || position > right || height < top || height > bottom) return
    onSelect(Math.round(growthInputAxis(end).inputAt((position - left) / (right - left))))
  }

  return (
    <canvas
      ref={canvas}
      className="complexity-growth-chart"
      role="img"
      aria-label={labels.graph}
      onClick={chooseSize}
    />
  )
}
