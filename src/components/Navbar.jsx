import { useState } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import './Navbar.css'

export default function Navbar() {
  const [query, setQuery] = useState('')
  const navigate = useNavigate()
  const { pathname } = useLocation()

  function handleSearch(e) {
    e.preventDefault()
    if (!query.trim()) return
    navigate(`/?search=${encodeURIComponent(query.trim())}`)
    setQuery('')
  }

  return (
    <nav className="navbar">
      <Link to="/" className="navbar-logo">CineReseñas</Link>

      <ul className="navbar-links">
        <li>
          <Link to="/" className={pathname === '/' ? 'active' : ''}>Inicio</Link>
        </li>
        <li>
          <Link to="/reviews" className={pathname === '/reviews' ? 'active' : ''}>Reseñas</Link>
        </li>
      </ul>

      <form className="navbar-search" onSubmit={handleSearch}>
        <input
          type="text"
          value={query}
          onChange={e => setQuery(e.target.value)}
          placeholder="Buscar película..."
        />
        <button type="submit" className="btn">Buscar</button>
      </form>
    </nav>
  )
}
