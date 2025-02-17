import { useGoals } from '../context/GoalContext.jsx'

function Goals() {
  const { goals } = useGoals()

  return (
    <div>
      <h1>Goals</h1>
      <div className="goal-list">
        {goals.map((g) => (
          <div key={g.id} className="goal-card">
            <h3>{g.title}</h3>
            <p>{g.current} / {g.target} {g.unit}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Goals
