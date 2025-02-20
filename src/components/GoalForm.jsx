import { useState } from 'react'

function GoalForm({ onAdd }) {
  const [title, setTitle] = useState('')
  const [target, setTarget] = useState('')
  const [unit, setUnit] = useState('')

  function handleSubmit(e) {
    e.preventDefault()
    if (!title.trim() || !target) return
    onAdd({ title: title.trim(), target: Number(target), unit: unit.trim() || 'units' })
    setTitle('')
    setTarget('')
    setUnit('')
  }

  return (
    <form className="workout-form" onSubmit={handleSubmit}>
      <input placeholder="Goal title" value={title} onChange={(e) => setTitle(e.target.value)} />
      <input placeholder="Target" value={target} onChange={(e) => setTarget(e.target.value)} />
      <input placeholder="Unit" value={unit} onChange={(e) => setUnit(e.target.value)} />
      <button type="submit">Add goal</button>
    </form>
  )
}

export default GoalForm
