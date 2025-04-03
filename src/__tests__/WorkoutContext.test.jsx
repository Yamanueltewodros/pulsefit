import { describe, it, expect, beforeEach } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { WorkoutProvider, useWorkouts } from '../context/WorkoutContext.jsx'

function Probe() {
  const { workouts, addWorkout } = useWorkouts()
  return (
    <div>
      <span data-testid="count">{workouts.length}</span>
      <button onClick={() => addWorkout({ name: 'Test Run', type: 'Cardio', duration: 30, calories: 250, date: '2025-03-01' })}>
        add
      </button>
    </div>
  )
}

describe('WorkoutContext', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  it('adds a new workout', () => {
    render(
      <WorkoutProvider>
        <Probe />
      </WorkoutProvider>
    )
    const before = Number(screen.getByTestId('count').textContent)
    fireEvent.click(screen.getByText('add'))
    expect(Number(screen.getByTestId('count').textContent)).toBe(before + 1)
  })
})
