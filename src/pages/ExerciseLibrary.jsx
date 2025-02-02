import { exerciseLibrary } from '../data/exercises.js'

function ExerciseLibrary() {
  return (
    <div>
      <h1>Exercise Library</h1>
      <table className="data-table">
        <thead>
          <tr>
            <th>Exercise</th>
            <th>Muscle Group</th>
            <th>Equipment</th>
          </tr>
        </thead>
        <tbody>
          {exerciseLibrary.map((e) => (
            <tr key={e.id}>
              <td>{e.name}</td>
              <td>{e.muscle}</td>
              <td>{e.equipment}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default ExerciseLibrary
