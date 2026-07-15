import ChartCard from '../components/ChartCard'
import { metrics } from '../data/mockData'

export default function Dashboard() {
  return (
    <div>
      <h2>Dashboard</h2>
      <p className="text-muted">Overview of key metrics (responsive charts)</p>
      <div className="row gy-3">
        {metrics.slice(0, 6).map(m => (
          <div className="col-12 col-md-6 col-lg-4" key={m.id}>
            <ChartCard metric={m} />
          </div>
        ))}
      </div>
    </div>
  )
}
