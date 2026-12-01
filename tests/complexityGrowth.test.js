import assert from 'node:assert/strict'
import test from 'node:test'
import {
  commonGrowth,
  growthInputAxis,
  growthPlotEnd,
  growthWorkAxis,
  rapidGrowth,
} from '../src/utils/complexityGrowth.js'

test('growth formulas agree at the first input and give useful comparisons at larger inputs', () => {
  const rates = Object.values(commonGrowth)
  assert.deepEqual(
    rates.map(({ work }) => work(1)),
    [1, 0, 1, 0, 1],
  )
  assert.deepEqual(
    rates.map(({ work }) => work(16)),
    [1, 4, 16, 64, 256],
  )
  assert.equal(rapidGrowth['O(2ⁿ)'].work(8), 256)
  assert.equal(rapidGrowth['O(n!)'].work(16), 20_922_789_888_000)
})

test('the work range makes slow curves visible without changing the functions', () => {
  assert.equal(growthPlotEnd(16, false), 16)
  assert.equal(growthPlotEnd(129, false), 512)
  assert.equal(growthPlotEnd(1_000_000, false), 1_000_000)
  assert.equal(growthPlotEnd(16, true), 16)
  const axis = growthWorkAxis(16, Object.values(commonGrowth))
  assert.deepEqual(axis.ticks, [0, 8, 16, 24, 32])
  assert.equal(axis.cropped, true)
  assert.equal(axis.position(16), 0.5)
  assert.ok(axis.position(commonGrowth['O(n²)'].work(16)) > 1)
  assert.equal(growthWorkAxis(16, [commonGrowth['O(log n)']]).cropped, false)
  assert.equal(growthWorkAxis(16, []).limit, 4)
})

test('the plotted functions have distinct shapes and the horizontal axis maps input consistently', () => {
  for (const end of [16, 32, 1_000_000]) {
    const x = growthInputAxis(end)
    const inputs = [1, 2, 8, end]
    assert.deepEqual(
      inputs.map(input => Math.round(x.inputAt(x.position(input)))),
      inputs,
    )
  }
  function increments(id) {
    const [early, middle, late] = [1, 3, 5].map(commonGrowth[id].work)
    return [middle - early, late - middle]
  }
  assert.deepEqual(increments('O(n)'), [2, 2])
  const [firstLog, lastLog] = increments('O(log n)')
  assert.ok(firstLog > lastLog && lastLog > 0)
  const [firstSquare, lastSquare] = increments('O(n²)')
  assert.ok(lastSquare > firstSquare && firstSquare > 0)
})
