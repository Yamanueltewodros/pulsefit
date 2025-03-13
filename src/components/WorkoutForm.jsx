import { useState } from 'react'

function validate(values) {
  const errors = {}
  if (!values.name.trim()) errors.name = 'Name is required'
  if (!values.duration || Number(values.duration) <= 0) errors.duration = 'Enter a valid duration'
  if (values.calories && Number(values.calories) < 0) errors.calories = 'Calories cannot be negative'
  return errors
}

function WorkoutForm({ onAdd }) {
  const [name, setName] = useState('')
  const [type, setType] = useState('Strength')
  const [duration, setDuration] = useState('')
  const [calories, setCalories] = useState('')
  const [errors, setErrors] = useState({})

  function handleSubmit(e) {
    e.preventDefault()
    const values = { name, duration, calories }
    const validationErrors = validate(values)
    setErrors(validationErrors)
    if (Object.keys(validationErrors).length === 0) {
      onAdd({
        name: name.trim(),
        type,
        duration: Number(duration),
        calories: Number(calories) || 0,
        date: new Date().toISOString().slice(0, 10),
      })
      setName('')
      setDuration('')
      setCalories('')
    }
  }

  return (
    <form className="workout-form" onSubmit={handleSubmit}>
      <div className="form-field">
        <input placeholder="Workout name" value={name} onChange={(e) => setName(e.target.value)} />
        {errors.name && <span className="field-error">{errors.name}</span>}
      </div>
      <select value={type} onChange={(e) => setType(e.target.value)}>
        <option>Strength</option>
        <option>Cardio</option>
        <option>Mobility</option>
      </select>
      <div className="form-field">
        <input placeholder="Duration (min)" value={duration} onChange={(e) => setDuration(e.target.value)} />
        {errors.duration && <span className="field-error">{errors.duration}</span>}
      </div>
      <div className="form-field">
        <input placeholder="Calories" value={calories} onChange={(e) => setCalories(e.target.value)} />
        {errors.calories && <span className="field-error">{errors.calories}</span>}
      </div>
      <button type="submit">Log workout</button>
    </form>
  )
}

export default WorkoutForm
