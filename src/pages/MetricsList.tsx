import MetricTable from '../components/MetricTable'
import { metrics } from '../data/mockData'

export default function MetricsList() {
  return (
    <div>
      <h2>Metrics</h2>
      <p className="text-muted">Search and filter across available metrics</p>
      <MetricTable metrics={metrics} />
    </div>
  )
}
