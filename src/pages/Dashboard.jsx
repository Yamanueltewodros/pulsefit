import StatCard from '../components/StatCard.jsx'
import { workouts } from '../data/workouts.js'

function Dashboard() {
  const totalWorkouts = workouts.length
  const totalMinutes = workouts.reduce((sum, w) => sum + w.duration, 0)
  const totalCalories = workouts.reduce((sum, w) => sum + w.calories, 0)

  return (
    <div>
      <h1>Dashboard</h1>
      <div className="stat-grid">
        <StatCard label="Workouts logged" value={totalWorkouts} icon="💪" />
        <StatCard label="Total minutes" value={totalMinutes} icon="⏱️" />
        <StatCard label="Calories burned" value={totalCalories} icon="🔥" />
      </div>
    </div>
  )
}

export default Dashboard
