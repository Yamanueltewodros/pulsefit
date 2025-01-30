import { createContext, useContext, useState } from 'react'
import { workouts as initialWorkouts } from '../data/workouts.js'

const WorkoutContext = createContext(null)

export function WorkoutProvider({ children }) {
  const [workouts, setWorkouts] = useState(initialWorkouts)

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
