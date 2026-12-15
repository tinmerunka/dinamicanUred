import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import Icon from './Icon'
import './Navbar.css'

const LINKS = [
  { to: '/usluge', label: 'Usluge' },
  { to: '/#o-nama', label: 'O nama' },
  { to: '/#proces', label: 'Kako radimo' },
  { to: '/#pitanja', label: 'Pitanja' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => { setOpen(false) }, [location.pathname, location.hash])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  const cls = ['nav', scrolled && 'nav--scrolled', open && 'nav--open'].filter(Boolean).join(' ')

  return (
    <header className={cls}>
      <div className="container nav__inner">
        <Link to="/" className="nav__brand" aria-label="Dinamičan Ured, početna">
          <img src="/logo_transparent.png" alt="" className="nav__logo" width="48" height="48" />
          <span className="nav__wordmark">
            Dinamičan <em>Ured</em>
          </span>
        </Link>

        <nav className="nav__links" aria-label="Glavna navigacija">
          {LINKS.map((l) =>
            l.to.startsWith('/#') ? (
              <Link key={l.to} to={l.to} className="nav__link">{l.label}</Link>
            ) : (
              <NavLink key={l.to} to={l.to} className="nav__link">{l.label}</NavLink>
            )
          )}
        </nav>

        <Link to="/#kontakt" className="btn btn--brass nav__cta">
          Zatražite ponudu
        </Link>

        <button
          className="nav__burger"
          aria-label={open ? 'Zatvori izbornik' : 'Otvori izbornik'}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          <Icon name={open ? 'close' : 'menu'} size={24} />
        </button>
      </div>

      <div id="mobile-menu" className="nav__sheet" hidden={!open}>
        <nav className="container nav__sheet-inner" aria-label="Mobilna navigacija">
          {LINKS.map((l, i) => (
            <Link key={l.to} to={l.to} className="nav__sheet-link" style={{ '--i': i }}>
              <span>{l.label}</span>
              <Icon name="arrowUpRight" size={22} />
            </Link>
          ))}
          <Link to="/#kontakt" className="btn btn--brass nav__sheet-cta">
            Zatražite ponudu
            <Icon name="arrowRight" />
          </Link>
        </nav>
      </div>
    </header>
  )
}
