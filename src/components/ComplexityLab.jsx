import { useState } from 'react'
import { useLanguage } from '../i18n/LanguageContext.jsx'
import { formatMessage } from '../i18n/index.js'
import { complexityGrowthTranslations } from '../i18n/complexityGrowth.js'
import {
  commonGrowth,
  growthPlotEnd,
  growthWorkAxis,
  largeInput,
  rapidGrowth,
  rapidInput,
} from '../utils/complexityGrowth.js'
import ComplexityGrowthChart from './ComplexityGrowthChart.jsx'
import './complexityGrowth.css'

export default function ComplexityLab() {
  const { text, locale, language } = useLanguage()
  const labels = complexityGrowthTranslations[language]
  const [mode, setMode] = useState('base')
  const [inputs, setInputs] = useState({ base: 4, rapid: 4 })
  const [hidden, setHidden] = useState({})
  const rapid = mode === 'rapid'
  const n = inputs[mode]
  const limit = rapid ? rapidInput : largeInput
  const end = growthPlotEnd(n, rapid)
  const growth = rapid ? { ...commonGrowth, ...rapidGrowth } : commonGrowth
  const rows = rapid ? [...text.complexityRows, ...labels.rapidRows] : text.complexityRows
  const visible = Object.entries(growth)
    .filter(([id]) => !hidden[id])
    .map(([id, series]) => ({ id, ...series }))
  const axis = growthWorkAxis(end, visible)
  const number = new Intl.NumberFormat(locale, { maximumFractionDigits: 2 })

  function chooseInput(value) {
    const input = Math.max(1, Math.min(limit, Math.trunc(Number(value) || 1)))
    setInputs(previous => ({ ...previous, [mode]: input }))
  }

  return (
    <section className="lab-shell complexity-growth" aria-labelledby="complexity-growth-title">
      <h2 id="complexity-growth-title">{labels.title}</h2>
      <p className="complexity-growth-intro">{labels.intro}</p>
      <div className="complexity-growth-options">
        <fieldset>
          <legend>{labels.classes}</legend>
          <div className="segmented">
            {['base', 'rapid'].map(key => (
              <button
                key={key}
                type="button"
                className={mode === key ? 'selected' : ''}
                aria-pressed={mode === key}
                onClick={() => setMode(key)}
              >
                {labels[key]}
              </button>
            ))}
          </div>
        </fieldset>
      </div>
      <div className="complexity-growth-plot">
        <ComplexityGrowthChart
          n={n}
          end={end}
          series={visible}
          axis={axis}
          locale={locale}
          labels={labels}
          onSelect={chooseInput}
        />
        <div className="complexity-growth-lines" role="group" aria-label={labels.classes}>
          {Object.entries(growth).map(([id, { color, dash }]) => (
            <button
              key={id}
              type="button"
              aria-pressed={!hidden[id]}
              onClick={() => setHidden(previous => ({ ...previous, [id]: !previous[id] }))}
            >
              <span
                aria-hidden="true"
                style={{
                  borderColor: `var(${color})`,
                  borderTopStyle: dash.length ? 'dashed' : 'solid',
                }}
              />
              <code>{id}</code>
            </button>
          ))}
        </div>
      </div>
      {axis.cropped && (
        <p className="hint complexity-growth-cap">
          {formatMessage(labels.cropped, { limit: number.format(axis.limit) })}
        </p>
      )}
      <p className="hint complexity-growth-guide">{labels.guide}</p>
      <div className="complexity-growth-input">
        <label>
          {labels.input}
          <input
            type="number"
            min="1"
            max={limit}
            value={n}
            onChange={event => chooseInput(event.target.value)}
          />
        </label>
        <input
          type="range"
          min="1"
          max={end}
          value={n}
          aria-label={labels.sample}
          onChange={event => chooseInput(event.target.value)}
        />
      </div>
      <div className="table-wrap" role="region" tabIndex={0} aria-label={labels.work}>
        <table className="complexity-table">
          <thead>
            <tr>
              <th>Big O</th>
              <th>{text.ui.name}</th>
              <th>{text.ui.example}</th>
              <th>
                {labels.work} · n = {n.toLocaleString(locale)}
              </th>
            </tr>
          </thead>
          <tbody>
            {rows.map(([o, name, example]) => (
              <tr key={o}>
                <td>
                  <code style={{ color: `var(${growth[o].color})` }}>{o}</code>
                </td>
                <td>{name}</td>
                <td>{example}</td>
                <td>{number.format(growth[o].work(n))}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="complexity-growth-takeaway">{labels.takeaway}</p>
    </section>
  )
}
