import { Link } from 'react-router-dom'

function WorkoutTable({ workouts }) {
  return (
    <table className="data-table">
      <thead>
        <tr>
          <th>Date</th>
          <th>Name</th>
          <th>Type</th>
          <th>Duration</th>
          <th>Calories</th>
        </tr>
      </thead>
      <tbody>
        {workouts.map((w) => (
          <tr key={w.id}>
            <td>{w.date}</td>
            <td><Link to={'/workouts/' + w.id}>{w.name}</Link></td>
            <td>
              <span className={'badge badge-' + w.type.toLowerCase()}>{w.type}</span>
            </td>
            <td>{w.duration} min</td>
            <td>{w.calories} kcal</td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}

export default WorkoutTable
