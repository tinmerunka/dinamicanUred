import './Footer.css'

export default function Footer() {
  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  const year = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <p className="footer__logo">Dinamičan Ured</p>

        <nav className="footer__nav">
          <a href="#about" onClick={(e) => { e.preventDefault(); scrollTo('about') }}>O nama</a>
          <a href="#services" onClick={(e) => { e.preventDefault(); scrollTo('services') }}>Usluge</a>
          <a href="#contact" onClick={(e) => { e.preventDefault(); scrollTo('contact') }}>Kontakt</a>
        </nav>

        <p className="footer__copy">
          © {year} Dinamičan Ured. Sva prava zadržana.
        </p>
      </div>
    </footer>
  )
}
