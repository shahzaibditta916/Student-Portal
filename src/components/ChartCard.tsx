import { ResponsiveContainer, LineChart, Line, CartesianGrid, XAxis, YAxis, Tooltip, Legend } from 'recharts'
import type { Metric } from '../data/mockData'

export default function ChartCard({ metric }: { metric: Metric }) {
  const data = metric.series.map(s => ({ name: s.timestamp, value: s.value }))
  return (
    <div className="card h-100">
      <div className="card-body d-flex flex-column">
        <h5 className="card-title">{metric.name}</h5>
        <p className="card-text text-muted small">{metric.category}</p>
        <div style={{ flex: 1, minHeight: 180 }}>
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={data}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="value" stroke="#007bff" dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  )
}
