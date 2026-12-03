import { Routes, Route } from 'react-router-dom'
import MainLayout from './layouts/MainLayout'
import Home from './pages/Home'
import Detail from './pages/Detail'
import Product from './pages/Product'
import Contact from './pages/Contact'
import About from './pages/About'
import Privacy from './pages/Privacy'
import Terms from './pages/Terms'
import Disclaimer from './pages/Disclaimer'
import Cookies from './pages/Cookies'
import AffiliateDisclosure from './pages/AffiliateDisclosure'
import NotFound from './pages/NotFound'

export default function App() {
  return (
    <MainLayout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/detail" element={<Detail />} />
        <Route path="/product" element={<Product />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/about" element={<About />} />
        <Route path="/privacy" element={<Privacy />} />
        <Route path="/terms" element={<Terms />} />
        <Route path="/disclaimer" element={<Disclaimer />} />
        <Route path="/cookies" element={<Cookies />} />
        <Route path="/affiliate-disclosure" element={<AffiliateDisclosure />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </MainLayout>
  )
}
