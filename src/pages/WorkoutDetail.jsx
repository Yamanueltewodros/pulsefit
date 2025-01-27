import { useParams, Link } from 'react-router-dom'
import { workouts, exerciseLogs } from '../data/workouts.js'

function WorkoutDetail() {
  const { id } = useParams()
  const workout = workouts.find((w) => String(w.id) === id)

  if (!workout) {
    return <p>Workout not found. <Link to="/workouts">Back to workouts</Link></p>
  }

  const exercises = exerciseLogs.filter((e) => e.workoutId === workout.id)

  return (
    <div>
      <Link to="/workouts">&larr; Back to workouts</Link>
      <h1>{workout.name}</h1>
      <p>{workout.date} &middot; {workout.type} &middot; {workout.duration} min &middot; {workout.calories} kcal</p>
      <h3>Exercises</h3>
      {exercises.length === 0 ? (
        <p>No exercises logged for this workout.</p>
      ) : (
        <table className="data-table">
          <thead>
            <tr>
              <th>Exercise</th>
              <th>Sets</th>
              <th>Reps</th>
              <th>Weight</th>
            </tr>
          </thead>
          <tbody>
            {exercises.map((e, i) => (
              <tr key={i}>
                <td>{e.exercise}</td>
                <td>{e.sets}</td>
                <td>{e.reps}</td>
                <td>{e.weight > 0 ? e.weight + ' kg' : 'Bodyweight'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  )
}

export default WorkoutDetail
