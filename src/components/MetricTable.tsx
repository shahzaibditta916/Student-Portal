import { useMemo, useState } from 'react'
import type { Metric } from '../data/mockData'

type Sorter = { key: keyof Metric; dir: 'asc' | 'desc' }

export default function MetricTable({ metrics }: { metrics: Metric[] }) {
  const [query, setQuery] = useState('')
  const [sorters, setSorters] = useState<Sorter[]>([])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    let list = metrics.filter(m => (m.name + m.category + (m.description || '')).toLowerCase().includes(q))
    if (sorters.length) {
      list = [...list].sort((a, b) => {
        for (const s of sorters) {
          const av = String(a[s.key]).toLowerCase()
          const bv = String(b[s.key]).toLowerCase()
          if (av === bv) continue
          if (s.dir === 'asc') return av < bv ? -1 : 1
          return av > bv ? -1 : 1
        }
        return 0
      })
    }
    return list
  }, [metrics, query, sorters])

  function toggleSort(key: keyof Metric, append: boolean) {
    setSorters(prev => {
      const existing = prev.find(s => s.key === key)
      if (!append) {
        // set single
        if (!existing) return [{ key, dir: 'asc' }]
        return [{ key, dir: existing.dir === 'asc' ? 'desc' : 'asc' }]
      }
      // append/toggle
      if (!existing) return [...prev, { key, dir: 'asc' }]
      return prev.map(s => (s.key === key ? { ...s, dir: s.dir === 'asc' ? 'desc' : 'asc' } : s))
    })
  }

  return (
    <div>
      <div className="d-flex mb-3">
        <input className="form-control me-2" placeholder="Search metrics..." value={query} onChange={e => setQuery(e.target.value)} />
        <div className="align-self-start small text-muted">Click header to sort. Shift+click to multi-sort.</div>
      </div>
      <div className="table-responsive">
        <table className="table table-striped table-sm">
          <thead>
            <tr>
              <th onClick={(e) => toggleSort('name', (e as any).nativeEvent.shiftKey)} style={{cursor:'pointer'}}>Name</th>
              <th onClick={(e) => toggleSort('category', (e as any).nativeEvent.shiftKey)} style={{cursor:'pointer'}}>Category</th>
              <th>Description</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(m => (
              <tr key={m.id}>
                <td>{m.name}</td>
                <td>{m.category}</td>
                <td className="text-truncate" style={{maxWidth: 320}}>{m.description}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
