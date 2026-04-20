import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Problema from './components/Problema'
import Servicios from './components/Servicios'
import Beneficios from './components/Beneficios'
import Precios from './components/Precios'
import Testimonios from './components/Testimonios'
import FAQ from './components/FAQ'
import Contacto from './components/Contacto'
import Footer from './components/Footer'

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Problema />
        <Servicios />
        <Beneficios />
        <Precios />
        <Testimonios />
        <FAQ />
        <Contacto />
      </main>
      <Footer />
    </>
  )
}
