import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import Hero from '../components/Hero'
import Marquee from '../components/Marquee'
import About from '../components/About'
import Services from '../components/Services'
import Contact from '../components/Contact'

export default function HomePage() {
  const { hash } = useLocation()

  useEffect(() => {
    if (hash) {
      const id = hash.slice(1)
      setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
      }, 120)
    } else {
      window.scrollTo(0, 0)
    }
  }, [hash])

  return (
    <main>
      <Hero />
      <Marquee />
      <About />
      <Services />
      <Contact />
    </main>
  )
}
