import { useState } from 'react'
import Icon from './Icon'
import Reveal from './Reveal'
import { CONTACT, SERVICES } from '../data/site'
import './Contact.css'

export default function Contact() {
  const [fields, setFields] = useState({ name: '', email: '', message: '' })
  const [topics, setTopics] = useState([])

  const onChange = (e) => setFields((f) => ({ ...f, [e.target.name]: e.target.value }))
  const toggleTopic = (t) =>
    setTopics((cur) => (cur.includes(t) ? cur.filter((x) => x !== t) : [...cur, t]))

  const onSubmit = (e) => {
    e.preventDefault()
    const subject = encodeURIComponent(`Upit od ${fields.name}`)
    const body = encodeURIComponent(
      `Ime: ${fields.name}\nE-mail: ${fields.email}\n` +
        (topics.length ? `Zanima me: ${topics.join(', ')}\n` : '') +
        `\nPoruka:\n${fields.message}`
    )
    window.location.href = `mailto:${CONTACT.email}?subject=${subject}&body=${body}`
  }

  return (
    <section id="kontakt" className="section section--ink contact" aria-labelledby="contact-title">
      <div className="contact__glow" aria-hidden="true" />
      <div className="container contact__inner">
        <Reveal className="contact__intro">
          <p className="eyebrow">Kontakt</p>
          <h2 id="contact-title" className="contact__title">
            Razgovarajmo o <em>vašem poslovanju.</em>
          </h2>
          <p className="contact__lead">
            Javite nam se putem obrasca, e-maila ili telefona. Odgovaramo unutar
            jednog radnog dana.
          </p>

          <ul className="contact__channels">
            <li>
              <a href={`mailto:${CONTACT.email}`} className="channel">
                <span className="channel__icon"><Icon name="mail" size={20} /></span>
                <span>
                  <span className="channel__label">E-mail</span>
                  <span className="channel__value">{CONTACT.email}</span>
                </span>
              </a>
            </li>
            <li>
              <a href={CONTACT.phoneHref} className="channel">
                <span className="channel__icon"><Icon name="phone" size={20} /></span>
                <span>
                  <span className="channel__label">Telefon / WhatsApp · {CONTACT.phonePerson}</span>
                  <span className="channel__value">{CONTACT.phone}</span>
                </span>
              </a>
            </li>
            <li>
              <div className="channel">
                <span className="channel__icon"><Icon name="pin" size={20} /></span>
                <span>
                  <span className="channel__label">Adresa</span>
                  <span className="channel__value">{CONTACT.street}</span>
                  <span className="channel__value channel__value--muted">{CONTACT.city}</span>
                </span>
              </div>
            </li>
          </ul>
        </Reveal>

        <Reveal delay={120}>
          <form className="form" onSubmit={onSubmit}>
            <fieldset className="form__topics">
              <legend className="form__label">Što vas zanima?</legend>
              <div className="chips">
                {SERVICES.map((s) => {
                  const on = topics.includes(s.short)
                  return (
                    <button
                      type="button"
                      key={s.id}
                      className={`chip${on ? ' is-on' : ''}`}
                      aria-pressed={on}
                      onClick={() => toggleTopic(s.short)}
                    >
                      {on && <Icon name="check" size={14} strokeWidth={2.6} />}
                      {s.short}
                    </button>
                  )
                })}
              </div>
            </fieldset>

            <div className="form__row">
              <div className="field">
                <label className="form__label" htmlFor="name">Ime i prezime</label>
                <input id="name" name="name" type="text" autoComplete="name" required
                  className="field__input" placeholder="Ana Horvat"
                  value={fields.name} onChange={onChange} />
              </div>
              <div className="field">
                <label className="form__label" htmlFor="email">E-mail</label>
                <input id="email" name="email" type="email" autoComplete="email" required
                  className="field__input" placeholder="ana@tvrtka.hr"
                  value={fields.email} onChange={onChange} />
              </div>
            </div>

            <div className="field">
              <label className="form__label" htmlFor="message">Poruka</label>
              <textarea id="message" name="message" rows={5} required
                className="field__input field__input--area"
                placeholder="Ukratko opišite vaše poslovanje i što vam je potrebno."
                value={fields.message} onChange={onChange} />
            </div>

            <button type="submit" className="btn btn--ink form__submit">
              Pošaljite upit
              <Icon name="arrowRight" />
            </button>
            <p className="form__hint">
              Otvorit će se vaš e-mail klijent s pripremljenom porukom.
            </p>
          </form>
        </Reveal>
      </div>
    </section>
  )
}
