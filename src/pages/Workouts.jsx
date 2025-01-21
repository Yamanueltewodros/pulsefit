import { useState, useMemo } from 'react'
import { workouts } from '../data/workouts.js'
import WorkoutTable from '../components/WorkoutTable.jsx'
import SearchBar from '../components/SearchBar.jsx'

function Workouts() {
  const [query, setQuery] = useState('')

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return workouts
    return workouts.filter((w) => w.name.toLowerCase().includes(q))
  }, [query])

  return (
    <div>
      <h1>Workouts</h1>
      <SearchBar value={query} onChange={setQuery} />
      <WorkoutTable workouts={filtered} />
    </div>
  )
}

export default Workouts
