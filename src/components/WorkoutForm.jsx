import { useState } from 'react'

function WorkoutForm({ onAdd }) {
  const [name, setName] = useState('')
  const [type, setType] = useState('Strength')
  const [duration, setDuration] = useState('')
  const [calories, setCalories] = useState('')

  function handleSubmit(e) {
    e.preventDefault()
    if (!name.trim() || !duration) return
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

  return (
    <form className="workout-form" onSubmit={handleSubmit}>
      <input placeholder="Workout name" value={name} onChange={(e) => setName(e.target.value)} />
      <select value={type} onChange={(e) => setType(e.target.value)}>
        <option>Strength</option>
        <option>Cardio</option>
        <option>Mobility</option>
      </select>
      <input placeholder="Duration (min)" value={duration} onChange={(e) => setDuration(e.target.value)} />
      <input placeholder="Calories" value={calories} onChange={(e) => setCalories(e.target.value)} />
      <button type="submit">Log workout</button>
    </form>
  )
}

export default WorkoutForm
