function SearchBar({ value, onChange }) {
  return (
    <label className="visually-hidden" htmlFor="workout-search">
      Search workouts
      <input
        id="workout-search"
        type="text"
        className="search-bar"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search workouts..."
      />
    </label>
  )
}

export default SearchBar
