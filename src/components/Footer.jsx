import { Link } from 'react-router-dom'
import { CONTACT, SERVICES } from '../data/site'
import './Footer.css'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__top">
          <div className="footer__brand">
            <Link to="/" className="footer__logo" aria-label="Dinamičan Ured, početna">
              <img src="/logo_transparent.png" alt="" width="96" height="96" />
            </Link>
            <p className="footer__tagline">
              Knjigovodstvo, savjetovanje i digitalna prisutnost za male i srednje
              poduzetnike.
            </p>
          </div>

          <nav className="footer__col" aria-label="Usluge">
            <p className="footer__heading">Usluge</p>
            <ul>
              {SERVICES.map((s) => (
                <li key={s.id}><Link to={`/usluge#${s.id}`}>{s.title}</Link></li>
              ))}
            </ul>
          </nav>

          <nav className="footer__col" aria-label="Ured">
            <p className="footer__heading">Ured</p>
            <ul>
              <li><Link to="/#o-nama">O nama</Link></li>
              <li><Link to="/#proces">Kako radimo</Link></li>
              <li><Link to="/#pitanja">Česta pitanja</Link></li>
              <li><Link to="/#kontakt">Kontakt</Link></li>
            </ul>
          </nav>

          <div className="footer__col">
            <p className="footer__heading">Kontakt</p>
            <ul>
              <li><a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></li>
              <li><a href={CONTACT.phoneHref}>{CONTACT.phone}</a></li>
              <li className="footer__plain">{CONTACT.street}<br />{CONTACT.city}</li>
            </ul>
          </div>
        </div>

        <p className="footer__mega" aria-hidden="true">
          Dinamičan <em>Ured</em>
        </p>

        <div className="footer__bottom">
          <p>© {year} Dinamičan Ured. Sva prava zadržana.</p>
          <button
            className="footer__top-btn"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          >
            Natrag na vrh ↑
          </button>
        </div>
      </div>
    </footer>
  )
}
