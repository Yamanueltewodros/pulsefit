import { useMemo } from 'react'
import { useWorkouts } from '../context/WorkoutContext.jsx'

function daysInMonth(year, month) {
  return new Date(year, month + 1, 0).getDate()
}

function Calendar() {
  const { workouts } = useWorkouts()
  const today = new Date()
  const year = today.getFullYear()
  const month = today.getMonth()
  const total = daysInMonth(year, month)

  const byDay = useMemo(() => {
    const map = {}
    workouts.forEach((w) => {
      const day = Number(w.date.slice(8, 10))
      map[day] = (map[day] || []).concat(w)
    })
    return map
  }, [workouts])

  return (
    <div>
      <h1>Calendar</h1>
      <div className="calendar-grid">
        {Array.from({ length: total }).map((_, i) => {
          const day = i + 1
          const dayWorkouts = byDay[day] || []
          return (
            <div key={day} className={'calendar-cell' + (dayWorkouts.length ? ' has-workout' : '')}>
              <span className="calendar-day">{day}</span>
              {dayWorkouts.map((w) => (
                <div key={w.id} className="calendar-workout">{w.name}</div>
              ))}
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default Calendar
