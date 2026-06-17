import { useState, useEffect } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import './Navbar.css'

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const navigate = useNavigate()
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close menu and reset scroll indicator on route change
  useEffect(() => {
    setMenuOpen(false)
    setScrolled(false)
  }, [location.pathname])

  const handleScrollLink = (e, id) => {
    e.preventDefault()
    setMenuOpen(false)
    if (location.pathname === '/') {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    } else {
      navigate(`/#${id}`)
    }
  }

  return (
    <nav className={`navbar${scrolled ? ' navbar--scrolled' : ''}`}>
      <div className="container navbar__inner">
        <Link to="/" className="navbar__logo" onClick={() => setMenuOpen(false)}>
          <img src="/logo_transparent.png" alt="Dinamičan Ured" className="navbar__logo-img" />
          <span className="navbar__logo-text">Dinamičan Ured</span>
        </Link>

        <ul className={`navbar__links${menuOpen ? ' navbar__links--open' : ''}`}>
          <li>
            <a href="#about" onClick={(e) => handleScrollLink(e, 'about')}>O nama</a>
          </li>
          <li>
            <Link
              to="/usluge"
              onClick={() => setMenuOpen(false)}
              className={location.pathname === '/usluge' ? 'navbar__link--active' : ''}
            >
              Usluge
            </Link>
          </li>
          <li>
            <a
              href="#contact"
              className="navbar__cta"
              onClick={(e) => handleScrollLink(e, 'contact')}
            >
              Kontaktirajte nas
            </a>
          </li>
        </ul>

        <button
          className={`navbar__burger${menuOpen ? ' navbar__burger--open' : ''}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Izbornik"
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </nav>
  )
}
