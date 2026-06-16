import { useState } from 'react'
import { useInView } from '../hooks/useInView'
import './Contact.css'

export default function Contact() {
  const [fields, setFields] = useState({ name: '', email: '', message: '' })
  const [ref, inView] = useInView()

  const handleChange = (e) => {
    setFields((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const subject = encodeURIComponent(`Upit od ${fields.name}`)
    const body = encodeURIComponent(
      `Ime: ${fields.name}\nE-mail: ${fields.email}\n\nPoruka:\n${fields.message}`
    )
    window.location.href = `mailto:dinamicanured@gmail.com?subject=${subject}&body=${body}`
  }

  return (
    <section id="contact" className="contact" ref={ref}>
      <div className="container">
        <div className={`contact__header reveal${inView ? ' is-visible' : ''}`}>
          <p className="overline">Kontakt</p>
          <h2 className="contact__title">Stupite u kontakt</h2>
          <p className="contact__subtitle">
            Javite nam se — odgovaramo unutar jednog radnog dana.
          </p>
        </div>

        <div className="contact__body">
          <form
            className={`contact__form reveal reveal-d1${inView ? ' is-visible' : ''}`}
            onSubmit={handleSubmit}
          >
            <div className="form-field">
              <label className="form-label" htmlFor="name">Ime i prezime</label>
              <input
                className="form-input"
                id="name"
                name="name"
                type="text"
                placeholder="Ime i Prezime"
                required
                value={fields.name}
                onChange={handleChange}
              />
            </div>

            <div className="form-field">
              <label className="form-label" htmlFor="email">E-mail adresa</label>
              <input
                className="form-input"
                id="email"
                name="email"
                type="email"
                placeholder="mail@mail.com"
                required
                value={fields.email}
                onChange={handleChange}
              />
            </div>

            <div className="form-field">
              <label className="form-label" htmlFor="message">Poruka</label>
              <textarea
                className="form-input form-input--textarea"
                id="message"
                name="message"
                placeholder="Opišite nam što vam je potrebno..."
                rows={5}
                required
                value={fields.message}
                onChange={handleChange}
              />
            </div>

            <button type="submit" className="btn btn--primary contact__submit">
              Pošalji poruku
            </button>

            <p className="contact__hint">
              Klikom će se otvoriti vaš email klijent s predpopunjenom porukom.
            </p>
          </form>

          <div className={`contact__info reveal reveal-d2${inView ? ' is-visible' : ''}`}>
            <div className="contact__info-item">
              <svg className="contact__info-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                <polyline points="22,6 12,13 2,6" />
              </svg>
              <div>
                <p className="contact__info-label">E-mail</p>
                <a href="mailto:dinamicanured@gmail.com" className="contact__info-value">
                  dinamicanured@gmail.com
                </a>
              </div>
            </div>

            <div className="contact__info-item">
              <svg className="contact__info-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.4 2 2 0 0 1 3.6 1.2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L7.91 8.8a16 16 0 0 0 6 6l1-.84a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 21.9 16z" />
              </svg>
              <div>
                <p className="contact__info-label">Telefon / WhatsApp</p>
                <a href="tel:+38500000000" className="contact__info-value">
                  +385 98 440 460
                </a>
              </div>
            </div>

            <div className="contact__info-item">
              <svg className="contact__info-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
              <div>
                <p className="contact__info-label">Adresa</p>
                <p className="contact__info-value">Zagreb, Hrvatska</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
