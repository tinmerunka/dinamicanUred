import { useEffect } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { useInView } from '../hooks/useInView'
import './ServicesPage.css'

const services = [
  {
    id: 'knjigovodstvo',
    number: '01',
    title: 'Knjigovodstvo i računovodstvo',
    subtitle: 'Precizna financijska evidencija, uvijek i na vrijeme.',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80&auto=format&fit=crop',
    imageAlt: 'Laptop s financijskim grafikonima',
    paragraphs: [
      'Profesionalno računovodstvo je temelj svakog uspješnog poslovanja. U Dinamičan Ured nudimo sveobuhvatne računovodstvene usluge koje vam osiguravaju jasan uvid u financijsko stanje tvrtke — bez stresa oko rokova, propisa i zakonskih obveza.',
      'Naši certificirani stručnjaci koriste najnovije računovodstvene softvere koji garantiraju točnost i transparentnost na svakom koraku. Bez obzira radi li se o malom obrtu ili rastućoj tvrtki, prilagođavamo se vašim potrebama i raspoređujemo resurse tamo gdje su najpotrebniji.',
    ],
    included: [
      'Vođenje poslovnih knjiga (temeljnica, dnevnik, glavna knjiga)',
      'Obračun i podnošenje PDV prijava',
      'Godišnji financijski izvještaji i bilance',
      'Obračun plaća i administrativni poslovi',
      'Porezno planiranje i savjetovanje',
      'Komunikacija s poreznom upravom i FINOM',
    ],
  },
  {
    id: 'drustvene-mreze',
    number: '02',
    title: 'Vođenje društvenih mreža',
    subtitle: 'Vaša digitalna prisutnost — u pravim rukama.',
    image: 'https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?w=800&q=80&auto=format&fit=crop',
    imageAlt: 'Upravljanje društvenim mrežama na mobitelu',
    paragraphs: [
      'U digitalnom dobu, prisutnost na društvenim mrežama nije luksuz — to je nužnost. Preuzimamo kompletan menadžment vaših profila kako biste se vi mogli fokusirati na ono što zaista znate raditi, dok mi gradimo vašu online reputaciju.',
      'Razvijamo konzistentnu vizualnu komunikaciju, pišemo sadržaj koji angažira vašu ciljnu publiku i analiziramo podatke da bismo svaki tjedan bili bolji od prethodnog. Vaš brand postaje prepoznatljiv, dosljedan i vjerodostojan.',
    ],
    included: [
      'Kreiranje i planiranje sadržaja (slike, videi, copywriting)',
      'Redovito objavljivanje prema dogovorenom kalendaru',
      'Upravljanje Instagram, Facebook i LinkedIn profilima',
      'Komuniciranje s pratiteljima i odgovori na komentare',
      'Mjesečna analitika i izvještaj o performansama',
      'Postavljanje i optimizacija oglašivačkih kampanja',
    ],
  },
  {
    id: 'osnivanje',
    number: '03',
    title: 'Osnivanje firme i administracija',
    subtitle: 'Od ideje do registrirane tvrtke — mi vas vodimo.',
    image: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=800&q=80&auto=format&fit=crop',
    imageAlt: 'Potpisivanje osnivačkih dokumenata',
    paragraphs: [
      'Pokretanje vlastitog posla uzbudljivo je, ali administrativni procesi mogu biti obeshrabrujući. Naš tim preuzima sve birokratske korake — od odabira pravnog oblika do prve prijave u porezni sustav — kako biste vi mogli brže startati.',
      'Imamo iskustvo s osnivanjem obrta, jednostavnih d.o.o.-a i složenijih korporativnih struktura. Savjetujemo vas koji oblik poslovanja odgovara vašoj djelatnosti, a zatim provodimo cijeli proces brzo i bez komplikacija.',
    ],
    included: [
      'Savjetovanje o odabiru pravnog oblika (obrt, j.d.o.o., d.o.o.)',
      'Priprema i ovjera osnivačkih akata i statuta',
      'Registracija u sudski registar ili obrtni registar',
      'Prijava u sustav PDV-a i porezne uprave',
      'Izrada pečata, otvaranje poslovnog računa',
      'Ažuriranje registarskih podataka pri promjenama',
    ],
  },
  {
    id: 'savjetovanje',
    number: '04',
    title: 'Poslovno savjetovanje',
    subtitle: 'Strateška perspektiva za bolji poslovni razvoj.',
    image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&q=80&auto=format&fit=crop',
    imageAlt: 'Poslovni sastanak i savjetovanje',
    paragraphs: [
      'Svaka tvrtka prolazi kroz izazove — od optimizacije troškova do planiranja ekspanzije. Naše poslovno savjetovanje temelji se na konkretnim podacima, stvarnim brojkama i godinama iskustva u radu s poduzećima različitih veličina i sektora.',
      'Ne dajemo generičke odgovore. Dubinski analiziramo vašu situaciju, identificiramo prilike i rizike te predlažemo konkretne mjere koje možete odmah primijeniti. Cilj nam je da svaki sastanak donesete kući s jasnim akcijskim planom.',
    ],
    included: [
      'Analiza financijskog stanja i profitabilnosti',
      'Planiranje poslovnog rasta i strategije razvoja',
      'Optimizacija operativnih i administrativnih troškova',
      'Financijsko modeliranje i projekcije',
      'Due diligence i procjena vrijednosti tvrtke',
      'Mentorstvo za poduzetnike startere',
    ],
  },
]

function ServiceSection({ service, index }) {
  const [ref, inView] = useInView()
  const isEven = index % 2 === 0

  return (
    <section id={service.id} className="sp-service" ref={ref}>
      <div className="container sp-service__inner" data-reverse={!isEven}>
        <div className={`sp-service__content reveal${inView ? ' is-visible' : ''}`}>
          <div className="sp-service__meta">
            <span className="sp-service__number">{service.number}</span>
            <span className="sp-service__overline overline">{service.subtitle}</span>
          </div>
          <h2 className="sp-service__title">
            <span className="line-wrap">
              <span className={`line-inner${inView ? ' is-visible' : ''}`}>
                {service.title.split(' ').slice(0, 2).join(' ')}
              </span>
            </span>
            <span className="line-wrap">
              <span className={`line-inner d1${inView ? ' is-visible' : ''}`}>
                {service.title.split(' ').slice(2).join(' ')}
              </span>
            </span>
          </h2>
          {service.paragraphs.map((p, i) => (
            <p key={i} className="sp-service__text">{p}</p>
          ))}
          <div className="sp-service__included">
            <p className="sp-service__included-label">Što je uključeno</p>
            <ul className="sp-service__list">
              {service.included.map((item) => (
                <li key={item} className="sp-service__list-item">
                  <span className="sp-service__list-dot" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className={`sp-service__image-wrap reveal reveal-d2${inView ? ' is-visible' : ''}`}>
          <img
            src={service.image}
            alt={service.imageAlt}
            className="sp-service__image"
            loading="eager"
          />
        </div>
      </div>
    </section>
  )
}

function PageHero() {
  return (
    <section className="sp-hero">
      <div className="container sp-hero__inner">
        <div className="sp-hero__content">
          <p className="overline sp-hero__overline hero-enter">Naše usluge</p>
          <h1 className="sp-hero__title">
            <span className="line-wrap">
              <span className="line-inner is-visible">Što</span>
            </span>
            <span className="line-wrap">
              <span className="line-inner d1 is-visible">nudimo?</span>
            </span>
          </h1>
          <p className="sp-hero__subtitle hero-enter hero-enter-delay-3">
            Sve što vaša firma treba za rast i uspjeh — od preciznog
            računovodstva do snažne digitalne prisutnosti.
          </p>
        </div>

        <nav className="sp-hero__index hero-enter hero-enter-delay-3">
          {services.map((s) => (
            <a key={s.id} href={`#${s.id}`} className="sp-hero__index-item"
              onClick={(e) => {
                e.preventDefault()
                document.getElementById(s.id)?.scrollIntoView({ behavior: 'smooth' })
              }}
            >
              <span className="sp-hero__index-num">{s.number}</span>
              <span className="sp-hero__index-title">{s.title}</span>
              <span className="sp-hero__index-arrow">↗</span>
            </a>
          ))}
        </nav>
      </div>
    </section>
  )
}

function ContactCTA() {
  const navigate = useNavigate()
  return (
    <section className="sp-cta">
      <div className="container sp-cta__inner">
        <div className="sp-cta__content">
          <p className="overline">Sljedeći korak</p>
          <h2 className="sp-cta__title">Zainteresirani ste?</h2>
          <p className="sp-cta__text">
            Kontaktirajte nas i zajedno ćemo pronaći pravo rješenje za vaše poslovanje.
          </p>
        </div>
        <button
          className="btn btn--primary"
          onClick={() => navigate('/#contact')}
        >
          <span>Kontaktirajte nas</span>
        </button>
      </div>
    </section>
  )
}

export default function ServicesPage() {
  const { hash } = useLocation()

  useEffect(() => {
    if (hash) {
      const id = hash.slice(1)
      setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
      }, 120)
    } else {
      window.scrollTo(0, 0)
    }
  }, [hash])

  return (
    <main className="services-page">
      <PageHero />
      {services.map((service, index) => (
        <ServiceSection key={service.id} service={service} index={index} />
      ))}
      <ContactCTA />
    </main>
  )
}
