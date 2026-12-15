import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './styles/global.css'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import HomePage from './pages/HomePage'
import ServicesPage from './pages/ServicesPage'

export default function App() {
  return (
    <BrowserRouter>
      <a href="#main" className="skip-link">Preskoči na sadržaj</a>
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/usluge" element={<ServicesPage />} />
        <Route path="*" element={<HomePage />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  )
}
