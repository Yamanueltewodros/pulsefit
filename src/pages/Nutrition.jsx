import { useState } from 'react'
import { useNutrition } from '../context/NutritionContext.jsx'

function Nutrition() {
  const { meals, addMeal } = useNutrition()
  const [name, setName] = useState('')
  const [calories, setCalories] = useState('')

  const totalToday = meals
    .filter((m) => m.date === new Date().toISOString().slice(0, 10))
    .reduce((sum, m) => sum + m.calories, 0)

  function handleSubmit(e) {
    e.preventDefault()
    if (!name.trim() || !calories) return
    addMeal({ name: name.trim(), calories: Number(calories), date: new Date().toISOString().slice(0, 10) })
    setName('')
    setCalories('')
  }

  return (
    <div>
      <h1>Nutrition</h1>
      <p>Today's calories: {totalToday} kcal</p>
      <form className="workout-form" onSubmit={handleSubmit}>
        <input placeholder="Meal name" value={name} onChange={(e) => setName(e.target.value)} />
        <input placeholder="Calories" value={calories} onChange={(e) => setCalories(e.target.value)} />
        <button type="submit">Log meal</button>
      </form>
      <table className="data-table">
        <thead>
          <tr>
            <th>Date</th>
            <th>Meal</th>
            <th>Calories</th>
          </tr>
        </thead>
        <tbody>
          {meals.map((m) => (
            <tr key={m.id}>
              <td>{m.date}</td>
              <td>{m.name}</td>
              <td>{m.calories} kcal</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default Nutrition
