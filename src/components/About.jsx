import Icon from './Icon'
import Reveal from './Reveal'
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
    text: 'Financije, administracija i digitalni marketing usklađeni u jednom timu.',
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
              src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=1100&q=75&auto=format&fit=crop"
              alt="Tim Dinamičan Ureda u radu"
              loading="lazy"
              width="1100"
              height="1300"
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
              poduzećima stručne financijske i digitalne usluge, kako bi se mogli
              posvetiti onome što rade najbolje.
            </p>
            <p className="about__text">
              Brinemo o vašoj financijskoj dokumentaciji, PDV prijavama i godišnjim
              obračunima s preciznošću i pouzdanošću. Uz to vam pomažemo izgraditi
              snažnu prisutnost na digitalnim kanalima i proći kroz administrativne
              procese bez glavobolje.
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
