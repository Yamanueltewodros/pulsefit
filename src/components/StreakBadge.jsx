function computeStreak(workouts) {
  const dates = [...new Set(workouts.map((w) => w.date))].sort().reverse()
  if (dates.length === 0) return 0

  let streak = 1
  for (let i = 0; i < dates.length - 1; i++) {
    const cur = new Date(dates[i])
    const next = new Date(dates[i + 1])
    const diffDays = Math.round((cur - next) / (1000 * 60 * 60 * 24))
    if (diffDays <= 3) {
      streak++
    } else {
      break
    }
  }
  return streak
}

function StreakBadge({ workouts }) {
  const streak = computeStreak(workouts)
  return (
    <div className="streak-badge">
      🔥 {streak} day streak
    </div>
  )
}

export default StreakBadge
