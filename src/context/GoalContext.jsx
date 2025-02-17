import { createContext, useContext, useState } from 'react'

const GoalContext = createContext(null)

const initialGoals = [
  { id: 1, title: 'Run a 10k under 50 minutes', target: 50, current: 55, unit: 'min' },
  { id: 2, title: 'Bench press 100kg', target: 100, current: 80, unit: 'kg' },
  { id: 3, title: 'Work out 4x per week', target: 4, current: 3, unit: 'sessions' },
]

export function GoalProvider({ children }) {
  const [goals, setGoals] = useState(initialGoals)

  function addGoal(goal) {
    setGoals((prev) => [...prev, { ...goal, id: Date.now(), current: 0 }])
  }

  function updateProgress(id, current) {
    setGoals((prev) => prev.map((g) => (g.id === id ? { ...g, current } : g)))
  }

  return (
    <GoalContext.Provider value={{ goals, addGoal, updateProgress }}>
      {children}
    </GoalContext.Provider>
  )
}

export function useGoals() {
  return useContext(GoalContext)
}
