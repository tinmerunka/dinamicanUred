import { useId, useState } from 'react'
import Icon from './Icon'
import Reveal from './Reveal'
import './Faq.css'

const FAQS = [
  {
    q: 'Radite li s obrtima ili samo s tvrtkama?',
    a: 'Radimo s obrtima, j.d.o.o. i d.o.o. tvrtkama, od poduzetnika koji tek kreću do etabliranih malih i srednjih poduzeća.',
  },
  {
    q: 'Kako izgleda prelazak od postojećeg knjigovođe?',
    a: 'Dogovorimo datum preuzimanja, preuzmemo dokumentaciju i stanja, a sve ostalo rješavamo mi. Vaše poslovanje teče bez prekida.',
  },
  {
    q: 'Mogu li koristiti samo jednu uslugu?',
    a: 'Naravno. Usluge možete koristiti zasebno ili ih kombinirati, ovisno o tome što vašem poslovanju treba.',
  },
  {
    q: 'Pomažete li pri otvaranju nove firme?',
    a: 'Da. Savjetujemo vas o odabiru pravnog oblika, pripremamo dokumentaciju i provodimo registraciju, prijavu u porezni sustav i otvaranje poslovnog računa.',
  },
  {
    q: 'Koliko košta vođenje knjiga?',
    a: 'Cijena ovisi o vrsti i opsegu poslovanja. Javite nam se s osnovnim podacima i pripremit ćemo vam ponudu po mjeri.',
  },
]

function Item({ q, a, open, onToggle }) {
  const id = useId()
  return (
    <li className={`faq__item${open ? ' is-open' : ''}`}>
      <h3>
        <button
          className="faq__q"
          aria-expanded={open}
          aria-controls={`${id}-a`}
          id={`${id}-q`}
          onClick={onToggle}
        >
          <span>{q}</span>
          <span className="faq__icon"><Icon name="plus" size={20} /></span>
        </button>
      </h3>
      <div className="faq__a" id={`${id}-a`} role="region" aria-labelledby={`${id}-q`}>
        <div><p>{a}</p></div>
      </div>
    </li>
  )
}

export default function Faq() {
  const [open, setOpen] = useState(0)
  return (
    <section id="pitanja" className="section faq" aria-labelledby="faq-title">
      <div className="container faq__inner">
        <Reveal className="faq__head">
          <p className="eyebrow">Česta pitanja</p>
          <h2 id="faq-title" className="section-head__title">
            Imate pitanje? <em>Imamo odgovor.</em>
          </h2>
          <p className="section-head__lead">
            Ne nalazite ono što tražite? Pišite nam i odgovorit ćemo unutar jednog
            radnog dana.
          </p>
        </Reveal>

        <Reveal as="ul" delay={120} className="faq__list">
          {FAQS.map((f, i) => (
            <Item key={f.q} {...f} open={open === i} onToggle={() => setOpen(open === i ? -1 : i)} />
          ))}
        </Reveal>
      </div>
    </section>
  )
}
