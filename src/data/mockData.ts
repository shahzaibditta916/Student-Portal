export type MetricPoint = { timestamp: string; value: number }

export type Metric = {
  id: string
  name: string
  category: string
  description?: string
  series: MetricPoint[]
}

// Simple mocked metrics with time-series data
export const metrics: Metric[] = Array.from({ length: 12 }).map((_, i) => {
  const base = 100 + i * 10
  const series: MetricPoint[] = Array.from({ length: 12 }).map((_, idx) => ({
    timestamp: `2026-0${(idx % 9) + 1}-01`,
    value: Math.round(base + Math.sin(idx / 2 + i) * 20 + Math.random() * 8),
  }))
  return {
    id: `m-${i + 1}`,
    name: `Metric ${i + 1}`,
    category: i % 3 === 0 ? 'Revenue' : i % 3 === 1 ? 'Engagement' : 'Operations',
    description: `Mocked metric ${i + 1} for demo purposes`,
    series,
  }
})
