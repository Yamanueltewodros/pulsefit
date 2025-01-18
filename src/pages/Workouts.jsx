import { workouts } from '../data/workouts.js'
import WorkoutTable from '../components/WorkoutTable.jsx'

function Workouts() {
  return (
    <div>
      <h1>Workouts</h1>
      <WorkoutTable workouts={workouts} />
    </div>
  )
}

export default Workouts
