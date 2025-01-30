import { useState, useMemo } from 'react'
import { useWorkouts } from '../context/WorkoutContext.jsx'
import WorkoutTable from '../components/WorkoutTable.jsx'
import SearchBar from '../components/SearchBar.jsx'
import FilterBar from '../components/FilterBar.jsx'
import WorkoutForm from '../components/WorkoutForm.jsx'

function Workouts() {
  const { workouts, addWorkout } = useWorkouts()
  const [query, setQuery] = useState('')
  const [type, setType] = useState('')
  const [showForm, setShowForm] = useState(false)

  const types = useMemo(() => [...new Set(workouts.map((w) => w.type))], [workouts])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return workouts.filter((w) => {
      const matchesQuery = !q || w.name.toLowerCase().includes(q)
      const matchesType = !type || w.type === type
      return matchesQuery && matchesType
    })
  }, [workouts, query, type])

  return (
    <div>
      <div className="page-header">
        <h1>Workouts</h1>
        <button className="secondary-button" onClick={() => setShowForm((v) => !v)}>
          {showForm ? 'Cancel' : 'Log workout'}
        </button>
      </div>
      {showForm && <WorkoutForm onAdd={(w) => { addWorkout(w); setShowForm(false) }} />}
      <div className="toolbar">
        <SearchBar value={query} onChange={setQuery} />
        <FilterBar type={type} onTypeChange={setType} types={types} />
      </div>
      <WorkoutTable workouts={filtered} />
    </div>
  )
}

export default Workouts
