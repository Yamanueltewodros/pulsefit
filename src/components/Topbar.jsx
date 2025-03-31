import NotificationBell from './NotificationBell.jsx'
import { useTheme } from '../context/ThemeContext.jsx'

function Topbar() {
  const { theme, toggleTheme } = useTheme()

  return (
    <header className="topbar">
      <div className="topbar-title">PulseFit</div>
      <div className="topbar-actions">
        <button
          className="theme-toggle"
          onClick={toggleTheme}
          aria-label={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
        >
          {theme === 'light' ? '🌙' : '☀️'}
        </button>
        <NotificationBell />
        <span className="topbar-user">Athlete</span>
      </div>
    </header>
  )
}

export default Topbar
