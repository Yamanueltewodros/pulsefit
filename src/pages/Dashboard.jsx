import StatCard from '../components/StatCard.jsx'
import StreakBadge from '../components/StreakBadge.jsx'
import { useWorkouts } from '../context/WorkoutContext.jsx'

function Dashboard() {
  const { workouts } = useWorkouts()
  const totalWorkouts = workouts.length
  const totalMinutes = workouts.reduce((sum, w) => sum + w.duration, 0)
  const totalCalories = workouts.reduce((sum, w) => sum + w.calories, 0)

  return (
    <div>
      <div className="page-header">
        <h1>Dashboard</h1>
        <StreakBadge workouts={workouts} />
      </div>
      <div className="stat-grid">
        <StatCard label="Workouts logged" value={totalWorkouts} icon="💪" />
        <StatCard label="Total minutes" value={totalMinutes} icon="⏱️" />
        <StatCard label="Calories burned" value={totalCalories} icon="🔥" />
      </div>
    </div>
  )
}

export default Dashboard
