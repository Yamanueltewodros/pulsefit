import { useState, useMemo } from 'react'
import { workouts } from '../data/workouts.js'
import WorkoutTable from '../components/WorkoutTable.jsx'
import SearchBar from '../components/SearchBar.jsx'
import FilterBar from '../components/FilterBar.jsx'

const types = [...new Set(workouts.map((w) => w.type))]

function Workouts() {
  const [query, setQuery] = useState('')
  const [type, setType] = useState('')

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return workouts.filter((w) => {
      const matchesQuery = !q || w.name.toLowerCase().includes(q)
      const matchesType = !type || w.type === type
      return matchesQuery && matchesType
    })
  }, [query, type])

  return (
    <div>
      <h1>Workouts</h1>
      <div className="toolbar">
        <SearchBar value={query} onChange={setQuery} />
        <FilterBar type={type} onTypeChange={setType} types={types} />
      </div>
      <WorkoutTable workouts={filtered} />
    </div>
  )
}

export default Workouts
