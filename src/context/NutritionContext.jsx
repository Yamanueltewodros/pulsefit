import { createContext, useContext, useState } from 'react'

const NutritionContext = createContext(null)

const initialMeals = [
  { id: 1, date: '2025-03-14', name: 'Oatmeal with berries', calories: 350 },
  { id: 2, date: '2025-03-14', name: 'Grilled chicken salad', calories: 480 },
  { id: 3, date: '2025-03-15', name: 'Protein smoothie', calories: 300 },
]

export function NutritionProvider({ children }) {
  const [meals, setMeals] = useState(initialMeals)

  function addMeal(meal) {
    setMeals((prev) => [...prev, { ...meal, id: Date.now() }])
  }

  return (
    <NutritionContext.Provider value={{ meals, addMeal }}>
      {children}
    </NutritionContext.Provider>
  )
}

export function useNutrition() {
  return useContext(NutritionContext)
}
