import './About.css'
import { useInView } from '../hooks/useInView'
import { useCounter } from '../hooks/useCounter'

function Stat({ target, suffix = '', label, inView }) {
  const value = useCounter(target, { inView })
  return (
    <div className="about__stat">
      <span className="about__stat-number">{value}{suffix}</span>
      <span className="about__stat-label">{label}</span>
    </div>
  )
}

export default function About() {
  const [ref, inView] = useInView()

  return (
    <section id="about" className="about" ref={ref}>
      <div className="container about__inner">
        <div className={`about__content reveal${inView ? ' is-visible' : ''}`}>
          <p className="overline">O nama</p>
          <h2 className="about__title">
            <span className="line-wrap">
              <span className={`line-inner${inView ? ' is-visible' : ''}`}>
                Vaš pouzdani
              </span>
            </span>
            <span className="line-wrap">
              <span className={`line-inner d1${inView ? ' is-visible' : ''}`}>
                partner za rast
              </span>
            </span>
          </h2>
          <p className="about__text">
            Dinamičan Sport osnovana je s jasnom misijom — pružati malim i
            srednjim poduzećima stručne financijske i digitalne usluge koje im
            omogućuju da se fokusiraju na ono što rade najbolje.
          </p>
          <p className="about__text">
            Naš tim iskusnih stručnjaka brine se za vašu financijsku
            dokumentaciju, PDV prijave i godišnje obračune s preciznošću i
            pouzdanošću. Uz to, pomažemo vam izgraditi snažnu prisutnost na
            digitalnim kanalima i navigirati kroz administrativne procese.
          </p>
          <div className="about__stats">
            <Stat target={100} suffix="+" label="Zadovoljnih klijenata" inView={inView} />
            <Stat target={5}   suffix="+" label="Godina iskustva" inView={inView} />
            <Stat target={4}   suffix=""  label="Ključne usluge" inView={inView} />
          </div>
        </div>

        <div className={`about__image-wrap reveal reveal-d2${inView ? ' is-visible' : ''}`}>
          <img
            src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=700&q=80&auto=format&fit=crop"
            alt="Tim Dinamičan Sport na poslu"
            className="about__image"
            loading="lazy"
          />
        </div>
      </div>
    </section>
  )
}
