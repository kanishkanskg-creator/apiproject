import { useEffect, useState } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import { clearToken, getToken, getUserRole } from './api'

function Header() {
  const [isLoggedIn, setIsLoggedIn] = useState(Boolean(getToken()))
  const [role, setRole] = useState(getUserRole())
  const navigate = useNavigate()

  useEffect(() => {
    const syncAuth = () => {
      setIsLoggedIn(Boolean(getToken()))
      setRole(getUserRole())
    }

    window.addEventListener('authchange', syncAuth)
    window.addEventListener('storage', syncAuth)
    return () => {
      window.removeEventListener('authchange', syncAuth)
      window.removeEventListener('storage', syncAuth)
    }
  }, [])

  const logout = () => {
    clearToken()
    navigate('/support')
  }

  return (
    <header className="site-header">
      <NavLink className="brand" to="/">
        <span className="brand-mark">S</span>
        <span>SECE Catalog</span>
      </NavLink>
      <nav className="main-nav" aria-label="Primary navigation">
        <NavLink className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`} to="/about">About</NavLink>
        <NavLink className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`} to="/products">Catalog</NavLink>
        <NavLink className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`} to="/pricing">Roles</NavLink>
        {isLoggedIn ? (
          <>
            <span className="nav-link">{role || 'member'}</span>
            <button className="nav-action" type="button" onClick={logout}>Log out</button>
          </>
        ) : (
          <>
            <NavLink className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`} to="/support">Log in</NavLink>
            <NavLink className="nav-action" to="/register">Create account</NavLink>
          </>
        )}
      </nav>
    </header>
  )
}

export default Header