import { useWorkouts } from '../context/WorkoutContext.jsx'
import LineChart from '../components/LineChart.jsx'

function Progress() {
  const { workouts } = useWorkouts()

  const caloriesOverTime = [...workouts]
    .sort((a, b) => a.date.localeCompare(b.date))
    .map((w) => ({ label: w.date, value: w.calories }))

  return (
    <div>
      <h1>Progress</h1>
      <h3>Calories burned over time</h3>
      <LineChart points={caloriesOverTime} />
    </div>
  )
}

export default Progress
