import { workoutTemplates } from '../data/templates.js'
import { useWorkouts } from '../context/WorkoutContext.jsx'

function Templates() {
  const { addWorkout } = useWorkouts()

  function useTemplate(template) {
    addWorkout({
      name: template.name,
      type: template.type,
      duration: 45,
      calories: 350,
      date: new Date().toISOString().slice(0, 10),
    })
  }

  return (
    <div>
      <h1>Workout Templates</h1>
      <div className="board-grid">
        {workoutTemplates.map((t) => (
          <div key={t.id} className="goal-card">
            <h3>{t.name}</h3>
            <p className="board-description">{t.type}</p>
            <ul>
              {t.exercises.map((e) => (
                <li key={e}>{e}</li>
              ))}
            </ul>
            <button className="secondary-button" onClick={() => useTemplate(t)}>
              Use template
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Templates
