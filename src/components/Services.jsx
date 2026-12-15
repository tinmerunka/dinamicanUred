import { Link } from 'react-router-dom'
import Icon from './Icon'
import Reveal from './Reveal'
import { SERVICES } from '../data/site'
import './Services.css'

export default function Services() {
  return (
    <section id="usluge" className="section services" aria-labelledby="services-title">
      <div className="container">
        <Reveal className="section-head">
          <div>
            <p className="eyebrow">Što radimo</p>
            <h2 id="services-title" className="section-head__title">
              Sve što vašoj firmi treba, <em>pod jednim krovom.</em>
            </h2>
          </div>
          <p className="section-head__lead">
            Umjesto knjigovođe, agencije i savjetnika na tri adrese, imate jedan tim
            koji poznaje vaše poslovanje iz svih kutova.
          </p>
        </Reveal>

        <div className="bento">
          {SERVICES.map((s, i) => (
            <Reveal key={s.id} delay={i * 90} className={`bento__cell bento__cell--${i + 1}`}>
              <Link to={`/usluge#${s.id}`} className={`svc-card${i === 0 ? ' svc-card--feature' : ''}`}>
                <div className="svc-card__top">
                  <span className="svc-card__icon"><Icon name={s.icon} /></span>
                  <span className="svc-card__go"><Icon name="arrowUpRight" size={20} /></span>
                </div>

                <h3 className="svc-card__title">{s.title}</h3>
                <p className="svc-card__desc">{s.description}</p>

                <span className="svc-card__more">
                  Saznajte više
                  <Icon name="arrowUpRight" size={16} />
                </span>
              </Link>
            </Reveal>
          ))}

          <Reveal delay={360} className="bento__cell bento__cell--5">
            <Link to="/#kontakt" className="svc-card svc-card--cta">
              <p className="svc-card__cta-title">Niste sigurni što vam treba?</p>
              <p className="svc-card__desc">
                Opišite nam situaciju, a mi ćemo predložiti rješenje.
              </p>
              <span className="svc-card__more">
                Javite nam se
                <Icon name="arrowRight" size={16} />
              </span>
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
