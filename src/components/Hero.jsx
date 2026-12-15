import { Link } from 'react-router-dom'
import Icon from './Icon'
import { SERVICES } from '../data/site'
import './Hero.css'

export default function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="grid-bg" aria-hidden="true" />
      <div className="hero__glow" aria-hidden="true" />

      <div className="container hero__inner">
        <p className="eyebrow enter">Knjigovodstveni ured · Zagreb</p>

        <h1 id="hero-title" className="hero__title">
          <span className="enter" style={{ '--delay': '80ms' }}>Vi vodite posao.</span>
          <span className="enter" style={{ '--delay': '180ms' }}>
            Mi vodimo <em>brojke.</em>
          </span>
        </h1>

        <div className="hero__bottom enter" style={{ '--delay': '300ms' }}>
          <p className="hero__lead">
            Knjigovodstvo, osnivanje firme, poslovno savjetovanje i društvene mreže,
            sve na jednom mjestu. Bez stresa oko rokova, propisa i papirologije.
          </p>
          <div className="hero__actions">
            <Link to="/#kontakt" className="btn btn--brass">
              Zatražite ponudu
              <Icon name="arrowRight" />
            </Link>
            <Link to="/usluge" className="btn btn--ghost-light">
              Pogledajte usluge
            </Link>
          </div>
        </div>
      </div>

      <div className="container">
        <nav className="hero__rail enter" style={{ '--delay': '420ms' }} aria-label="Usluge">
          {SERVICES.map((s) => (
            <Link key={s.id} to={`/usluge#${s.id}`} className="hero__rail-item">
              <span className="hero__rail-num">{s.number}</span>
              <span className="hero__rail-label">{s.short}</span>
              <Icon name="arrowUpRight" size={18} className="hero__rail-arrow" />
            </Link>
          ))}
        </nav>
      </div>
    </section>
  )
}
