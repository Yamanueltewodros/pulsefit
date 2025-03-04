import { useState } from 'react'
import { initialNotifications } from '../data/notifications.js'

function NotificationBell() {
  const [notifications, setNotifications] = useState(initialNotifications)
  const [open, setOpen] = useState(false)
  const unread = notifications.filter((n) => !n.read).length

  function markAllRead() {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })))
  }

  return (
    <div className="notification-bell">
      <button className="bell-button" onClick={() => setOpen((o) => !o)}>
        🔔 {unread > 0 && <span className="bell-badge">{unread}</span>}
      </button>
      {open && (
        <div className="notification-dropdown">
          <div className="notification-header">
            <span>Notifications</span>
            <button onClick={markAllRead}>Mark all read</button>
          </div>
          {notifications.map((n) => (
            <div key={n.id} className={'notification-item' + (n.read ? '' : ' unread')}>
              {n.message}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default NotificationBell
