import { Link, NavLink } from 'react-router-dom'

export default function Navbar() {
  return (
    <header className="nav">
      <Link to="/" className="brand">💸 Expense Tracker</Link>
      <nav>
        <NavLink
          to="/"
          className={({ isActive }) => isActive ? "navlink active" : "navlink"}
        >
          Home
        </NavLink>
        <NavLink
          to="/dashboard"
          className={({ isActive }) => isActive ? "navlink active" : "navlink"}
        >
          Dashboard
        </NavLink>
        <NavLink
          to="/register"
          className={({ isActive }) => isActive ? "navlink active" : "navlink"}
        >
          Register
        </NavLink>
        <NavLink
          to="/login"
          className={({ isActive }) => isActive ? "navlink active" : "navlink"}
        >
          Login
        </NavLink>
        <NavLink
          to="/profile"
          className={({ isActive }) => isActive ? "navlink active" : "navlink"}
        >
          Profile
        </NavLink>
      </nav>
    </header>
  )
}
