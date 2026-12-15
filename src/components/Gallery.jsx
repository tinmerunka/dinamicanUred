import Reveal from './Reveal'
import './Gallery.css'

const PHOTOS = [
  {
    src: '/images/ured-salon.jpg',
    alt: 'Ured s bijelim foteljama za klijente i radnim stolom',
    position: '50% 60%',
  },
  {
    src: '/images/ured-accountant.jpg',
    alt: 'Uokvireni plakat s definicijom riječi accountant na zidu ureda',
    position: '50% 40%',
  },
  {
    src: '/images/ured-osnivanje.jpg',
    alt: 'Soba za sastanke s radnim stolom i dvije stolice',
    position: '50% 55%',
  },
  {
    src: '/images/ured-knjigovodstvo.jpg',
    alt: 'Kolega radi za stolom u uredu',
    position: '50% 50%',
  },
]

export default function Gallery() {
  return (
    <section id="ured" className="section gallery" aria-labelledby="gallery-title">
      <div className="container">
        <Reveal className="section-head">
          <div>
            <p className="eyebrow">Naš ured</p>
            <h2 id="gallery-title" className="section-head__title">
              Mjesto gdje se <em>brojke slažu.</em>
            </h2>
          </div>
          <p className="section-head__lead">
            Nalazimo se u Ulici Celestina Medovića 26 u Zagrebu. Svratite,
            upoznajmo se uživo i porazgovarajmo o vašem poslovanju.
          </p>
        </Reveal>

        <div className="gallery__grid">
          {PHOTOS.map((p, i) => (
            <Reveal as="figure" key={p.src} delay={i * 90} className={`gallery__item gallery__item--${i + 1}`}>
              <img
                src={p.src}
                alt={p.alt}
                loading="lazy"
                width="1200"
                height="1600"
                style={{ objectPosition: p.position }}
              />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
