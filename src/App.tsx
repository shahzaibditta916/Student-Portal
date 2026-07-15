import { Routes, Route } from 'react-router-dom'
import NavBar from './components/NavBar'
import Dashboard from './pages/Dashboard'
import MetricsList from './pages/MetricsList'
import Matrix from './pages/Matrix'
import Settings from './pages/Settings'
import './index.css'

function App() {
  return (
    <div className="app-root d-flex flex-column min-vh-100">
      <NavBar />
      <main className="container my-4 flex-grow-1">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/metrics" element={<MetricsList />} />
          <Route path="/matrix" element={<Matrix />} />
          <Route path="/settings" element={<Settings />} />
        </Routes>
      </main>
      <footer className="text-center py-3">
        <small>Enterprise Analytical Administration Portal — Demo</small>
      </footer>
    </div>
  )
}

export default App
