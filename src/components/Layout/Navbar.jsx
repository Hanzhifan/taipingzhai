import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'

const navLinks = [
  { path: '/', label: '首页' },
  { path: '/history', label: '村史馆' },
  { path: '/scenery', label: '风景展示' },
  { path: '/culture', label: '文化特色' },
  { path: '/guide', label: '游览攻略' },
]

function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 80)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <nav className={`nav ${scrolled ? 'scrolled' : ''}`} id="navbar">
      <div className="nav-brand">
        <svg className="nav-brand-icon" viewBox="0 0 32 32">
          <path d="M16 2L4 8l12 6 12-6L16 2zM4 14l12 6 12-6M4 20l12 6 12-6" stroke="currentColor" strokeWidth="2" fill="none"/>
        </svg>
        太平寨
      </div>
      <ul className="nav-links">
        {navLinks.map((link) => (
          <li key={link.path}>
            <Link
              to={link.path}
              className={`nav-link ${location.pathname === link.path ? 'active' : ''}`}
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}

export default Navbar
