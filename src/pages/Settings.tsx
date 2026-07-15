export default function Settings() {
  return (
    <div>
      <h2>Settings</h2>
      <p className="text-muted">User preferences — theme and other app-level settings</p>
      <div className="card p-3">
        <p>Theme is controlled in the top-right. The selection persists to localStorage.</p>
        <p className="small text-muted">Cross-browser compatible: uses Bootstrap and CSS custom properties for theming.</p>
      </div>
    </div>
  )
}
