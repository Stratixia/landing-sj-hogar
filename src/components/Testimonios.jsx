import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

const testimonios = [
  { nombre: 'Cuqui Gaviña', fecha: 'Mar 2026', texto: 'Mi alfombra estaba en muy mal estado y quedó como nueva!' },
  { nombre: 'Victoria Collado', fecha: 'Mar 2026', texto: 'Servicio excelente. Respetaron todo lo que me dijeron!' },
  { nombre: 'Lorena', fecha: 'Mar 2026', texto: 'Todo impecable, muy buen servicio. Y súper rápida la atención.' },
  { nombre: 'Fiorella', fecha: 'Mar 2026', texto: 'Atención de primera, entrega rápida, muy amables los chicos, prolijos.' },
  { nombre: 'Santiago', fecha: 'Feb 2026', texto: 'El servicio es excelente. Teníamos un sillón con varias manchas que quedó como nuevo.' },
  { nombre: 'Leonardo', fecha: 'Ene 2026', texto: 'Puntuales. Respetuosos. Cumplieron con los tiempos y formas del servicio.' },
  { nombre: 'Juana', fecha: 'Dic 2025', texto: 'La verdad que un lujo todo. Retiraron la alfombra y en menos de una semana me la devolvieron divina!' },
  { nombre: 'Laura', fecha: 'Dic 2025', texto: 'Los chicos llegaron puntuales, no ensuciaron nada y el trabajo lo hicieron súper rápido.' },
  { nombre: 'Milagros', fecha: 'Dic 2025', texto: 'Súper ágiles para darme disponibilidad, llegaron puntuales, con la mejor onda.' },
  { nombre: 'Tamara', fecha: 'Dic 2025', texto: 'Trabajaron con total profesionalismo y súper rápido. Siguieron en contacto.' },
  { nombre: 'Roxana', fecha: 'Dic 2025', texto: 'Excelente trato y servicio. Gracias por la buena onda.' },
  { nombre: 'Gaby', fecha: 'Nov 2025', texto: 'Muy feliz con la atención y la solidez de su trabajo. Son lo más!!!' },
]

function Stars() {
  return (
    <div className="flex gap-0.5" aria-label="5 estrellas">
      {[...Array(5)].map((_, i) => (
        <svg key={i} className="w-4 h-4 text-amber-400" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  )
}

function Avatar({ nombre }) {
  const initials = nombre.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase()
  const colors = ['bg-primary-600', 'bg-primary-500', 'bg-accent-500', 'bg-primary-700', 'bg-accent-600', 'bg-primary-400', 'bg-primary-800', 'bg-accent-500']
  const color = colors[nombre.charCodeAt(0) % colors.length]
  return (
    <div className={`w-10 h-10 rounded-full ${color} flex items-center justify-center flex-shrink-0`} aria-hidden="true">
      <span className="text-white font-semibold text-sm">{initials}</span>
    </div>
  )
}

function TestimonioCard({ t, index }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-50px' })
  return (
    <motion.div
      ref={ref}
      className="break-inside-avoid bg-white rounded-2xl p-5 shadow-sm border border-primary-100 hover:shadow-md transition-shadow duration-200 cursor-default mb-5"
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.45, delay: (index % 3) * 0.1, ease: 'easeOut' }}
    >
      <Stars />
      <p className="mt-3 text-gray-700 text-sm leading-relaxed">
        &ldquo;{t.texto}&rdquo;
      </p>
      <div className="mt-4 flex items-center gap-3">
        <Avatar nombre={t.nombre} />
        <div>
          <p className="text-sm font-semibold text-gray-900">{t.nombre}</p>
          <p className="text-xs text-gray-400">{t.fecha}</p>
        </div>
      </div>
    </motion.div>
  )
}

export default function Testimonios() {
  const headerRef = useRef(null)
  const headerInView = useInView(headerRef, { once: true, margin: '-60px' })

  return (
    <section id="testimonios" className="py-20 bg-primary-50">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          ref={headerRef}
          className="text-center mb-14"
          initial={{ opacity: 0, y: 24 }}
          animate={headerInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
        >
          <span className="inline-block bg-white text-primary-700 text-sm font-semibold px-4 py-1.5 rounded-full mb-4 shadow-sm">
            Lo que dicen nuestros clientes
          </span>
          <h2 className="font-heading font-bold text-3xl sm:text-4xl text-gray-900 mb-4">
            19 familias nos recomiendan
          </h2>
          <p className="text-gray-500 max-w-xl mx-auto">
            Resultados reales de clientes en Zona Norte y Capital Federal.
          </p>
        </motion.div>

        <div className="columns-1 sm:columns-2 lg:columns-3 gap-5">
          {testimonios.map((t, i) => (
            <TestimonioCard key={t.nombre} t={t} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
