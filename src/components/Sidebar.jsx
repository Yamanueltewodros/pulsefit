const navItems = [
  { label: 'Dashboard', icon: '🏠' },
  { label: 'Workouts', icon: '💪' },
  { label: 'Goals', icon: '🎯' },
  { label: 'Calendar', icon: '📅' },
]

function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-brand">PulseFit</div>
      <nav className="sidebar-nav">
        {navItems.map((item) => (
          <div key={item.label} className="sidebar-item">
            <span className="sidebar-icon">{item.icon}</span>
            <span>{item.label}</span>
          </div>
        ))}
      </nav>
    </aside>
  )
}

export default Sidebar
