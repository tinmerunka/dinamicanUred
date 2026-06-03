import './Hero.css'

export default function Hero() {
  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="hero" className="hero">
      <div className="container hero__inner">
        <div className="hero__content">
          <p className="overline hero-enter">Pouzdani poslovni partner</p>

          <h1 className="hero__title">
            <span className="line-wrap">
              <span className="line-inner is-visible">Stručno</span>
            </span>
            <span className="line-wrap">
              <span className="line-inner d1 is-visible">knjigovodstvo</span>
            </span>
            <span className="line-wrap">
              <span className="line-inner d2 is-visible">za vaš rast.</span>
            </span>
          </h1>

          <p className="hero__subtitle hero-enter hero-enter-delay-3">
            Dinamičan Sport pruža profesionalne usluge knjigovodstva, upravljanja
            društvenim mrežama i poslovnog savjetovanja — sve na jednom mjestu.
          </p>
          <div className="hero__actions hero-enter hero-enter-delay-4">
            <button className="btn btn--primary" onClick={() => scrollTo('services')}>
              <span>Naše usluge</span>
            </button>
            <button className="btn btn--secondary" onClick={() => scrollTo('contact')}>
              <span>Kontaktirajte nas</span>
            </button>
          </div>
        </div>

        <div className="hero__image-wrap hero-enter hero-enter-delay-5">
          <img
            src="https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=800&q=80&auto=format&fit=crop"
            alt="Profesionalno računovodstvo i financije"
            className="hero__image"
            loading="eager"
          />
        </div>
      </div>

      <div className="hero__scroll-hint hero-enter hero-enter-delay-5">
        <span className="hero__scroll-line" />
        <span className="hero__scroll-label">scroll</span>
      </div>
    </section>
  )
}
