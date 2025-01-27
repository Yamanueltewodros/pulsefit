export const workouts = [
  { id: 1, date: '2025-01-10', type: 'Strength', name: 'Push Day', duration: 55, calories: 420 },
  { id: 2, date: '2025-01-11', type: 'Cardio', name: 'Morning Run', duration: 32, calories: 310 },
  { id: 3, date: '2025-01-13', type: 'Strength', name: 'Pull Day', duration: 60, calories: 450 },
  { id: 4, date: '2025-01-14', type: 'Mobility', name: 'Yoga Flow', duration: 40, calories: 180 },
  { id: 5, date: '2025-01-16', type: 'Strength', name: 'Leg Day', duration: 65, calories: 500 },
  { id: 6, date: '2025-01-18', type: 'Cardio', name: 'Interval Sprints', duration: 25, calories: 340 },
]

export const exerciseLogs = [
  { workoutId: 1, exercise: 'Bench Press', sets: 4, reps: 8, weight: 70 },
  { workoutId: 1, exercise: 'Overhead Press', sets: 3, reps: 10, weight: 40 },
  { workoutId: 3, exercise: 'Pull-ups', sets: 4, reps: 8, weight: 0 },
  { workoutId: 3, exercise: 'Barbell Row', sets: 4, reps: 10, weight: 60 },
  { workoutId: 5, exercise: 'Back Squat', sets: 5, reps: 5, weight: 90 },
]
