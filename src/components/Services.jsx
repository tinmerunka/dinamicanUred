import { useNavigate } from 'react-router-dom'
import './Services.css'
import { useInView } from '../hooks/useInView'

const services = [
  {
    id: 'knjigovodstvo',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9 7H6a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3" />
        <rect x="9" y="3" width="6" height="6" rx="0" />
        <line x1="9" y1="13" x2="15" y2="13" />
        <line x1="9" y1="17" x2="12" y2="17" />
      </svg>
    ),
    title: 'Knjigovodstvo i računovodstvo',
    description: 'Vođenje poslovnih knjiga, PDV prijave, godišnji financijski obračuni i porezno savjetovanje — prema važećim propisima.',
    delay: '',
  },
  {
    id: 'drustvene-mreze',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
      </svg>
    ),
    title: 'Vođenje društvenih mreža',
    description: 'Strateško upravljanje Instagram, Facebook i LinkedIn profilima — kreiranje sadržaja, rast pratitelja i analitika.',
    delay: 'reveal-d1',
  },
  {
    id: 'osnivanje',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="7" width="20" height="14" rx="0" />
        <path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" />
        <line x1="12" y1="12" x2="12" y2="16" />
        <line x1="10" y1="14" x2="14" y2="14" />
      </svg>
    ),
    title: 'Osnivanje firme i administracija',
    description: 'Kompletna pomoć pri registraciji tvrtke, priprema dokumentacije, statutarni akti i administrativno upravljanje.',
    delay: 'reveal-d2',
  },
  {
    id: 'savjetovanje',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <line x1="12" y1="8" x2="12" y2="12" />
        <line x1="12" y1="16" x2="12.01" y2="16" />
      </svg>
    ),
    title: 'Poslovno savjetovanje',
    description: 'Financijsko planiranje, analiza poslovanja i strateški savjeti koji vam pomažu donijeti prave poslovne odluke.',
    delay: 'reveal-d3',
  },
]

const ArrowIcon = () => (
  <svg className="service-card__arrow" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="7" y1="17" x2="17" y2="7" />
    <polyline points="7 7 17 7 17 17" />
  </svg>
)

export default function Services() {
  const navigate = useNavigate()
  const [headerRef, headerInView] = useInView()
  const [gridRef, gridInView] = useInView()

  return (
    <section id="services" className="services">
      <div className="container">
        <div
          className={`services__header reveal${headerInView ? ' is-visible' : ''}`}
          ref={headerRef}
        >
          <p className="overline">Usluge</p>
          <h2 className="services__title">Što nudimo</h2>
          <p className="services__subtitle">
            Sve što vašoj firmi treba za uspješno poslovanje — pod jednim krovom.
          </p>
        </div>

        <div className="services__grid" ref={gridRef}>
          {services.map((service) => (
            <div
              key={service.title}
              className={`service-card reveal ${service.delay}${gridInView ? ' is-visible' : ''}`}
              onClick={() => navigate(`/usluge#${service.id}`)}
              data-hover
              role="button"
              tabIndex={0}
              onKeyDown={(e) => e.key === 'Enter' && navigate(`/usluge#${service.id}`)}
            >
              <div className="service-card__top">
                <div className="service-card__icon">{service.icon}</div>
                <ArrowIcon />
              </div>
              <h3 className="service-card__title">{service.title}</h3>
              <p className="service-card__desc">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
