function ProgressBar({ current, target }) {
  const pct = Math.min(100, Math.round((current / target) * 100))
  return (
    <div className="progress-bar-track">
      <div className="progress-bar-fill" style={{ width: pct + '%' }} />
      <span className="progress-bar-label">{pct}%</span>
    </div>
  )
}

export default ProgressBar
