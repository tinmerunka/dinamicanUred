import { useHashScroll } from '../hooks/useHashScroll'
import Hero from '../components/Hero'
import Services from '../components/Services'
import About from '../components/About'
import Gallery from '../components/Gallery'
import Process from '../components/Process'
import Faq from '../components/Faq'
import Clients from '../components/Clients'
import Contact from '../components/Contact'

export default function HomePage() {
  useHashScroll()
  return (
    <main id="main">
      <Hero />
      <Services />
      <About />
      <Gallery />
      <Process />
      <Faq />
      <Clients />
      <Contact />
    </main>
  )
}
