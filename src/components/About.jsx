import Icon from './Icon'
import Reveal from './Reveal'
import { PHOTOS } from '../data/site'
import './About.css'

const VALUES = [
  {
    icon: 'user',
    title: 'Osobni pristup',
    text: 'Znate tko vodi vaše knjige. Jedna kontakt osoba koja poznaje vaše poslovanje.',
  },
  {
    icon: 'shield',
    title: 'Točnost i pouzdanost',
    text: 'Rokovi, propisi i prijave pod kontrolom, bez neugodnih iznenađenja.',
  },
  {
    icon: 'layers',
    title: 'Sve na jednom mjestu',
    text: 'Financije, administracija i IT rješenja usklađeni u jednom timu.',
  },
  {
    icon: 'clock',
    title: 'Brz odgovor',
    text: 'Na upite odgovaramo unutar jednog radnog dana. Bez čekanja i ganjanja.',
  },
]

export default function About() {
  return (
    <section id="o-nama" className="section section--paper2 about" aria-labelledby="about-title">
      <div className="container about__inner">
        <Reveal className="about__media">
          <div className="about__photo">
            <img
              src={PHOTOS.team.src}
              alt={PHOTOS.team.alt}
              loading="lazy"
              width="1200"
              height="1600"
            />
          </div>
          <div className="about__seal" aria-hidden="true">
            <img src="/logo_transparent.png" alt="" width="160" height="160" />
          </div>
        </Reveal>

        <div className="about__copy">
          <Reveal>
            <p className="eyebrow">O nama</p>
            <h2 id="about-title" className="section-head__title">
              Vaš pouzdani partner <em>za rast.</em>
            </h2>
            <p className="about__lead">
              Dinamičan Ured osnovan je s jasnom misijom: pružiti malim i srednjim
              poduzećima stručne financijske, savjetodavne i IT usluge, kako bi se mogli
              posvetiti onome što rade najbolje.
            </p>
            <p className="about__text">
              Brinemo o vašoj financijskoj dokumentaciji, PDV prijavama i godišnjim
              obračunima s preciznošću i pouzdanošću. Uz to vam pomažemo proći kroz
              administrativne procese bez glavobolje, a izrađujemo i web stranice i
              aplikacije koje vaše poslovanje čine modernijim.
            </p>
          </Reveal>

          <ul className="about__values">
            {VALUES.map((v, i) => (
              <Reveal as="li" key={v.title} delay={i * 80} className="value">
                <span className="value__icon"><Icon name={v.icon} size={22} /></span>
                <div>
                  <h3 className="value__title">{v.title}</h3>
                  <p className="value__text">{v.text}</p>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
