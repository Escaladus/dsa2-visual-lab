export const commonGrowth = {
  'O(1)': { color: '--growth-constant', dash: [], work: () => 1 },
  'O(log n)': { color: '--growth-logarithmic', dash: [7, 4], work: n => Math.log2(n) },
  'O(n)': { color: '--growth-linear', dash: [], work: n => n },
  'O(n log n)': { color: '--growth-linearithmic', dash: [9, 3, 2, 3], work: n => n * Math.log2(n) },
  'O(n²)': { color: '--growth-quadratic', dash: [], work: n => n * n },
}

export const rapidGrowth = {
  'O(2ⁿ)': { color: '--growth-exponential', dash: [4, 4], work: n => 2 ** n },
  'O(n!)': {
    color: '--growth-factorial',
    dash: [2, 4],
    integer: true,
    work(n) {
      let total = 1
      for (let factor = 2; factor <= n; factor++) total *= factor
      return total
    },
  },
}

export const largeInput = 1_000_000
export const rapidInput = 16
const plotEnds = [16, 32, 128, 512, 2_000, 10_000, 100_000, largeInput]

export function growthPlotEnd(input, rapid) {
  return rapid ? rapidInput : plotEnds.find(end => end >= input)
}

export function growthInputAxis(end) {
  return {
    position: input => (input - 1) / (end - 1),
    inputAt: position => 1 + position * (end - 1),
  }
}

export function growthWorkAxis(end, series) {
  const maximum = Math.max(1, ...series.map(({ work }) => work(end)))
  // Keep the linear curve tall enough to see even when the fastest classes leave the plot.
  const limit = Math.min(2 * end, Math.ceil(maximum / 4) * 4)
  return {
    limit,
    cropped: maximum > limit,
    position: work => work / limit,
    ticks: [0, 0.25, 0.5, 0.75, 1].map(fraction => fraction * limit),
  }
}
