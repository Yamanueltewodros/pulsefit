function LineChart({ points, width = 500, height = 160 }) {
  if (points.length === 0) return <p>No data yet.</p>

  const maxY = Math.max(...points.map((p) => p.value), 1)
  const stepX = width / Math.max(points.length - 1, 1)

  const coords = points.map((p, i) => {
    const x = i * stepX
    const y = height - (p.value / maxY) * height
    return `${x},${y}`
  })

  return (
    <svg viewBox={`0 0 ${width} ${height}`} className="line-chart">
      <polyline points={coords.join(' ')} fill="none" stroke="#2f9e44" strokeWidth="2" />
      {points.map((p, i) => (
        <circle key={p.label} cx={i * stepX} cy={height - (p.value / maxY) * height} r="3" fill="#2f9e44" />
      ))}
    </svg>
  )
}

export default LineChart
