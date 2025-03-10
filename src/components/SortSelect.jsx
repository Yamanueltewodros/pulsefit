function SortSelect({ value, onChange }) {
  return (
    <select className="sort-select" value={value} onChange={(e) => onChange(e.target.value)}>
      <option value="">Sort: Date (newest)</option>
      <option value="date-asc">Date: Oldest first</option>
      <option value="duration-desc">Duration: Longest first</option>
      <option value="calories-desc">Calories: Highest first</option>
    </select>
  )
}

export default SortSelect
