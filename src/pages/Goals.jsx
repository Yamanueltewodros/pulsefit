import { useState } from 'react'
import { useGoals } from '../context/GoalContext.jsx'
import ProgressBar from '../components/ProgressBar.jsx'
import GoalForm from '../components/GoalForm.jsx'

function Goals() {
  const { goals, addGoal, updateProgress } = useGoals()
  const [showForm, setShowForm] = useState(false)

  return (
    <div>
      <div className="page-header">
        <h1>Goals</h1>
        <button className="secondary-button" onClick={() => setShowForm((v) => !v)}>
          {showForm ? 'Cancel' : 'Add goal'}
        </button>
      </div>
      {showForm && <GoalForm onAdd={(g) => { addGoal(g); setShowForm(false) }} />}
      <div className="goal-list">
        {goals.map((g) => (
          <div key={g.id} className="goal-card">
            <h3>{g.title}</h3>
            <p>{g.current} / {g.target} {g.unit}</p>
            <ProgressBar current={g.current} target={g.target} />
            <input
              type="range"
              min="0"
              max={g.target}
              value={g.current}
              onChange={(e) => updateProgress(g.id, Number(e.target.value))}
            />
          </div>
        ))}
      </div>
    </div>
  )
}

export default Goals
