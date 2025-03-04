import NotificationBell from './NotificationBell.jsx'

function Topbar() {
  return (
    <header className="topbar">
      <div className="topbar-title">PulseFit</div>
      <div className="topbar-actions">
        <NotificationBell />
        <span className="topbar-user">Athlete</span>
      </div>
    </header>
  )
}

export default Topbar
