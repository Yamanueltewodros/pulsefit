import { useState, useMemo, useEffect } from 'react'
import { useWorkouts } from '../context/WorkoutContext.jsx'
import WorkoutTable from '../components/WorkoutTable.jsx'
import SearchBar from '../components/SearchBar.jsx'
import FilterBar from '../components/FilterBar.jsx'
import WorkoutForm from '../components/WorkoutForm.jsx'
import Pagination from '../components/Pagination.jsx'
import SortSelect from '../components/SortSelect.jsx'
import Skeleton from '../components/Skeleton.jsx'

const PAGE_SIZE = 4

function Workouts() {
  const { workouts, addWorkout } = useWorkouts()
  const [loading, setLoading] = useState(true)
  const [query, setQuery] = useState('')
  const [type, setType] = useState('')
  const [sort, setSort] = useState('')
  const [page, setPage] = useState(1)
  const [showForm, setShowForm] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 400)
    return () => clearTimeout(timer)
  }, [])

  const types = useMemo(() => [...new Set(workouts.map((w) => w.type))], [workouts])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    const result = workouts.filter((w) => {
      const matchesQuery = !q || w.name.toLowerCase().includes(q)
      const matchesType = !type || w.type === type
      return matchesQuery && matchesType
    })

    const sorted = [...result].sort((a, b) => b.date.localeCompare(a.date))
    if (sort === 'date-asc') sorted.sort((a, b) => a.date.localeCompare(b.date))
    if (sort === 'duration-desc') sorted.sort((a, b) => b.duration - a.duration)
    if (sort === 'calories-desc') sorted.sort((a, b) => b.calories - a.calories)

    return sorted
  }, [workouts, query, type, sort])

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE))
  const paged = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)

  function updateFilter(setter) {
    return (value) => {
      setter(value)
      setPage(1)
    }
  }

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
        <SearchBar value={query} onChange={updateFilter(setQuery)} />
        <FilterBar type={type} onTypeChange={updateFilter(setType)} types={types} />
        <SortSelect value={sort} onChange={updateFilter(setSort)} />
      </div>
      {loading ? (
        <Skeleton rows={4} />
      ) : (
        <>
          <WorkoutTable workouts={paged} />
          <Pagination page={page} totalPages={totalPages} onPageChange={setPage} />
        </>
      )}
    </div>
  )
}

export default Workouts
