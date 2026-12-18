import Reveal from './Reveal'
import './Process.css'

const STEPS = [
  {
    title: 'Upoznavanje',
    text: 'Javite nam se i ukratko opišite svoje poslovanje. Razgovaramo o tome što vam treba.',
  },
  {
    title: 'Prijedlog i ponuda',
    text: 'Predlažemo rješenje po mjeri, s jasno definiranim opsegom posla i cijenom.',
  },
  {
    title: 'Preuzimanje',
    text: 'Preuzimamo dokumentaciju i obveze, a vi nastavljate raditi bez prekida.',
  },
  {
    title: 'Kontinuirana podrška',
    text: 'Pratimo rokove, javljamo se na vrijeme i uvijek smo dostupni za pitanja.',
  },
]

export default function Process() {
  return (
    <section id="proces" className="section section--ink process" aria-labelledby="process-title">
      <div className="grid-bg" aria-hidden="true" />
      <div className="container process__inner">
        <Reveal className="section-head">
          <div>
            <p className="eyebrow">Kako radimo</p>
            <h2 id="process-title" className="section-head__title">
              Od prvog poziva do <em>mirnog sna.</em>
            </h2>
          </div>
          <p className="section-head__lead">
            Prelazak kod nas je jednostavan. Četiri koraka i vaše poslovanje je u
            sigurnim rukama.
          </p>
        </Reveal>

        <ol className="steps">
          {STEPS.map((s, i) => (
            <Reveal as="li" key={s.title} delay={i * 110} className="step">
              <span className="step__num">{String(i + 1).padStart(2, '0')}</span>
              <h3 className="step__title">{s.title}</h3>
              <p className="step__text">{s.text}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
