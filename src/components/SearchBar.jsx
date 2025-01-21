function SearchBar({ value, onChange }) {
  return (
    <input
      type="text"
      className="search-bar"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder="Search workouts..."
    />
  )
}

export default SearchBar
