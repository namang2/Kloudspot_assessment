
import { NavLink } from 'react-router-dom'

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <h2 className="logo">Kloudspot</h2>
      <nav>
        <NavLink to="/dashboard" className={({isActive}) => isActive ? 'active' : ''}>
          Overview
        </NavLink>
        <NavLink to="/analytics" className={({isActive}) => isActive ? 'active' : ''}>
          Analytics
        </NavLink>
        <NavLink to="/entries" className={({isActive}) => isActive ? 'active' : ''}>
          Crowd Entries
        </NavLink>
      </nav>
    </aside>
  )
}
