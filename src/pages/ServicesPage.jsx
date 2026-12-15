import { Link } from 'react-router-dom'
import { useHashScroll } from '../hooks/useHashScroll'
import Icon from '../components/Icon'
import Reveal from '../components/Reveal'
import { SERVICES } from '../data/site'
import './ServicesPage.css'

function PageHero() {
  return (
    <section className="sp-hero" aria-labelledby="sp-title">
      <div className="grid-bg" aria-hidden="true" />
      <div className="container sp-hero__inner">
        <p className="eyebrow enter">Naše usluge</p>
        <h1 id="sp-title" className="sp-hero__title enter" style={{ '--delay': '80ms' }}>
          Četiri usluge. <em>Jedan partner.</em>
        </h1>
        <p className="sp-hero__lead enter" style={{ '--delay': '180ms' }}>
          Sve što vaša firma treba za rast, od preciznog računovodstva do web
          stranica i aplikacija.
        </p>

        <nav className="sp-index enter" style={{ '--delay': '280ms' }} aria-label="Popis usluga">
          {SERVICES.map((s) => (
            <a key={s.id} href={`#${s.id}`} className="sp-index__item">
              <span className="sp-index__icon"><Icon name={s.icon} size={22} /></span>
              <span className="sp-index__num">{s.number}</span>
              <span className="sp-index__title">{s.title}</span>
              <Icon name="arrowRight" size={18} className="sp-index__arrow" />
            </a>
          ))}
        </nav>
      </div>
    </section>
  )
}

function ServiceBlock({ service, index }) {
  const reverse = index % 2 === 1
  return (
    <section id={service.id} className="sp-block" aria-labelledby={`${service.id}-title`}>
      <div className={`container sp-block__inner${reverse ? ' is-reverse' : ''}`}>
        <Reveal className="sp-block__media">
          <img
            src={service.image}
            alt={service.imageAlt}
            loading="lazy"
            width="1200"
            height="1600"
            style={service.imagePosition ? { objectPosition: service.imagePosition } : undefined}
          />
          <span className="sp-block__badge">{service.number}</span>
        </Reveal>

        <div className="sp-block__copy">
          <Reveal>
            <p className="eyebrow">{service.tagline}</p>
            <h2 id={`${service.id}-title`} className="sp-block__title">{service.title}</h2>
            {service.paragraphs.map((p) => (
              <p key={p.slice(0, 24)} className="sp-block__text">{p}</p>
            ))}
          </Reveal>

          <Reveal delay={120} className="sp-block__included">
            <p className="sp-block__label">Što je uključeno</p>
            <ul className="sp-block__list">
              {service.included.map((item) => (
                <li key={item}>
                  <span className="sp-block__check"><Icon name="check" size={14} strokeWidth={2.6} /></span>
                  {item}
                </li>
              ))}
            </ul>
            <Link to="/#kontakt" className="link-arrow sp-block__cta">
              Zatražite ponudu za ovu uslugu
              <Icon name="arrowUpRight" />
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

function CtaBand() {
  return (
    <section className="sp-cta">
      <div className="container">
        <Reveal className="sp-cta__box">
          <div>
            <h2 className="sp-cta__title">Spremni za <em>bezbrižno poslovanje?</em></h2>
            <p className="sp-cta__text">
              Javite nam se i zajedno ćemo pronaći rješenje koje odgovara vašem poslovanju.
            </p>
          </div>
          <Link to="/#kontakt" className="btn btn--brass">
            Kontaktirajte nas
            <Icon name="arrowRight" />
          </Link>
        </Reveal>
      </div>
    </section>
  )
}

export default function ServicesPage() {
  useHashScroll()
  return (
    <main id="main">
      <PageHero />
      {SERVICES.map((s, i) => (
        <ServiceBlock key={s.id} service={s} index={i} />
      ))}
      <CtaBand />
    </main>
  )
}
