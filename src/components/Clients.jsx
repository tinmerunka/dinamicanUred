import Reveal from './Reveal'
import './Clients.css'

const CLIENTS = [
  { name: 'Salzer', src: '/images/klijenti/salzer.png', w: 334, h: 86 },
  { name: 'Rora Natura', src: '/images/klijenti/rora-natura.png', w: 480, h: 125 },
  { name: 'UTZ, Um. Tijelo. Zdravlje.', src: '/images/klijenti/utz.png', w: 480, h: 159 },
  { name: 'Indestructible', src: '/images/klijenti/indestructible.png', w: 461, h: 71 },
  { name: 'Pallas Athena, HR Consulting & Conferences', src: '/images/klijenti/pallas-athena.png', w: 480, h: 298, badge: true },
  { name: 'XY Sales', src: '/images/klijenti/xy-sales.png', w: 480, h: 378, mark: true },
  { name: 'Bioeliksir Europa', src: '/images/klijenti/bioeliksir.png', w: 250, h: 50 },
  { name: 'Taban', src: '/images/klijenti/taban.png', w: 288, h: 447, tall: true },
]

export default function Clients() {
  return (
    <section id="klijenti" className="section clients" aria-labelledby="clients-title">
      <div className="container">
        <Reveal className="section-head">
          <div>
            <p className="eyebrow">Klijenti</p>
            <h2 id="clients-title" className="section-head__title">
              Tvrtke koje nam <em>vjeruju.</em>
            </h2>
          </div>
          <p className="section-head__lead">
            S nama rade poduzetnici iz različitih djelatnosti, od zdravlja i
            prirodne kozmetike do savjetovanja i edukacije.
          </p>
        </Reveal>

        <ul className="clients__grid">
          {CLIENTS.map((c, i) => (
            <Reveal as="li" key={c.name} delay={i * 70} className="clients__tile">
              <img
                src={c.src}
                alt={c.name}
                width={c.w}
                height={c.h}
                loading="lazy"
                className={`clients__logo${c.badge ? ' clients__logo--badge' : ''}${c.tall ? ' clients__logo--tall' : ''}${c.mark ? ' clients__logo--mark' : ''}`}
              />
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
