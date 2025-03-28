import { createContext, useContext, useState, useEffect } from 'react'
import { workouts as initialWorkouts } from '../data/workouts.js'

const WorkoutContext = createContext(null)
const STORAGE_KEY = 'pulsefit.workouts'

export function WorkoutProvider({ children }) {
  const [workouts, setWorkouts] = useState(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY)
      return stored ? JSON.parse(stored) : initialWorkouts
    } catch {
      return initialWorkouts
    }
  })

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(workouts))
  }, [workouts])

  function addWorkout(workout) {
    setWorkouts((prev) => [...prev, { ...workout, id: Date.now() }])
  }

  return (
    <WorkoutContext.Provider value={{ workouts, addWorkout }}>
      {children}
    </WorkoutContext.Provider>
  )
}

export function useWorkouts() {
  return useContext(WorkoutContext)
}
