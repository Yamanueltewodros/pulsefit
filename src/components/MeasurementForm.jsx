import { useState } from 'react'

function MeasurementForm({ onAdd }) {
  const [weight, setWeight] = useState('')
  const [bodyFat, setBodyFat] = useState('')

  function handleSubmit(e) {
    e.preventDefault()
    if (!weight) return
    onAdd({
      weight: Number(weight),
      bodyFat: Number(bodyFat) || null,
      date: new Date().toISOString().slice(0, 10),
    })
    setWeight('')
    setBodyFat('')
  }

  return (
    <form className="workout-form" onSubmit={handleSubmit}>
      <input placeholder="Weight (kg)" value={weight} onChange={(e) => setWeight(e.target.value)} />
      <input placeholder="Body fat %" value={bodyFat} onChange={(e) => setBodyFat(e.target.value)} />
      <button type="submit">Log measurement</button>
    </form>
  )
}

export default MeasurementForm
