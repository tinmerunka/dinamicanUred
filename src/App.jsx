import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './styles/global.css'
import Cursor from './components/Cursor'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import HomePage from './pages/HomePage'
import ServicesPage from './pages/ServicesPage'

export default function App() {
  return (
    <BrowserRouter>
      <Cursor />
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/usluge" element={<ServicesPage />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  )
}
