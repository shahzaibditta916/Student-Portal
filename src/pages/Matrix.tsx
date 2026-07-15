import { useMemo } from 'react'
import { metrics } from '../data/mockData'

export default function Matrix() {
  // Build a simple multi-column matrix view (metric x month values)
  const months = metrics[0].series.map(s => s.timestamp)
  const matrix = useMemo(() => metrics.map(m => ({ id: m.id, name: m.name, category: m.category, values: m.series.map(s => s.value) })), [])
  return (
    <div>
      <h2>Matrix</h2>
      <p className="text-muted">Multi-column matrix with sortable rows and quick insights</p>
      <div className="table-responsive">
        <table className="table table-bordered table-sm">
          <thead>
            <tr>
              <th>Metric</th>
              <th>Category</th>
              {months.map(m => <th key={m} className="text-nowrap">{m}</th>)}
              <th>Avg</th>
            </tr>
          </thead>
          <tbody>
            {matrix.map(row => (
              <tr key={row.id}>
                <td>{row.name}</td>
                <td>{row.category}</td>
                {row.values.map((v, i) => <td key={i}>{v}</td>)}
                <td>{Math.round(row.values.reduce((a,b)=>a+b,0)/row.values.length)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
