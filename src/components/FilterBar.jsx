function FilterBar({ type, onTypeChange, types }) {
  return (
    <div className="filter-bar">
      <select value={type} onChange={(e) => onTypeChange(e.target.value)}>
        <option value="">All Types</option>
        {types.map((t) => (
          <option key={t} value={t}>{t}</option>
        ))}
      </select>
    </div>
  )
}

export default FilterBar
