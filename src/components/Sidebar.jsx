import { NavLink } from 'react-router-dom'

const navItems = [
  { label: 'Dashboard', icon: '🏠', to: '/' },
  { label: 'Workouts', icon: '💪', to: '/workouts' },
  { label: 'Progress', icon: '📈', to: '/progress' },
  { label: 'Calendar', icon: '📅', to: '/calendar' },
]

function Sidebar() {
  return (
    <aside className="sidebar" aria-label="Main navigation">
      <div className="sidebar-brand">PulseFit</div>
      <nav className="sidebar-nav">
        {navItems.map((item) => (
          <NavLink
            key={item.label}
            to={item.to}
            end={item.to === '/'}
            className={({ isActive }) => 'sidebar-item' + (isActive ? ' active' : '')}
          >
            <span className="sidebar-icon" aria-hidden="true">{item.icon}</span>
            <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>
    </aside>
  )
}

export default Sidebar
