import { useWorkouts } from '../context/WorkoutContext.jsx'
import { useMeasurements } from '../context/MeasurementContext.jsx'
import LineChart from '../components/LineChart.jsx'
import MeasurementForm from '../components/MeasurementForm.jsx'

function Progress() {
  const { workouts } = useWorkouts()
  const { measurements, addMeasurement } = useMeasurements()

  const caloriesOverTime = [...workouts]
    .sort((a, b) => a.date.localeCompare(b.date))
    .map((w) => ({ label: w.date, value: w.calories }))

  const weightOverTime = [...measurements]
    .sort((a, b) => a.date.localeCompare(b.date))
    .map((m) => ({ label: m.date, value: m.weight }))

  return (
    <div>
      <h1>Progress</h1>
      <h3>Calories burned over time</h3>
      <LineChart points={caloriesOverTime} />
      <h3 style={{ marginTop: 28 }}>Body weight over time</h3>
      <LineChart points={weightOverTime} />
      <MeasurementForm onAdd={addMeasurement} />
    </div>
  )
}

export default Progress
