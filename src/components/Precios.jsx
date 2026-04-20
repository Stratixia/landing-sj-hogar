import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

const WA_LINK = 'https://wa.me/5491136720545?text=Hola!%20Quiero%20consultar%20sobre%20limpieza%20de%20tapizados.'

const precios = [
  {
    servicio: 'Sillón 2 cuerpos',
    precio: '$80.000',
    incluye: ['Inyección / Extracción', 'Terminación en Vapor', 'A domicilio'],
    destacado: false,
  },
  {
    servicio: 'Sillón en L',
    precio: '$90.000',
    incluye: ['Inyección / Extracción', 'Terminación en Vapor', 'A domicilio'],
    destacado: true,
  },
  {
    servicio: 'Alfombra 3×2',
    precio: '$70.000',
    incluye: ['Retiro y entrega', 'Aspirado ambos lados', 'Inyección / Extracción', 'Máquina Rotativa', 'Terminación en Vapor'],
    destacado: false,
  },
  {
    servicio: 'Colchón Queen',
    precio: '$65.000',
    incluye: ['Inyección / Extracción', 'Terminación en Vapor', 'A domicilio'],
    destacado: false,
  },
]

function PrecioCard({ p, index }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  return (
    <motion.div
      ref={ref}
      className={`rounded-2xl p-6 border-2 flex flex-col ${p.destacado ? 'border-primary-600 bg-primary-600 text-white shadow-xl shadow-primary-600/20' : 'border-gray-100 bg-gray-50 text-gray-900'}`}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.45, delay: index * 0.1, ease: 'easeOut' }}
      whileHover={{ y: -4 }}
    >
      {p.destacado && (
        <span className="text-xs font-bold bg-white/20 text-white px-3 py-1 rounded-full self-start mb-4">
          Más consultado
        </span>
      )}
      <h3 className={`font-heading font-bold text-lg mb-1 ${p.destacado ? 'text-white' : 'text-gray-900'}`}>
        {p.servicio}
      </h3>
      <p className={`font-heading font-extrabold text-3xl mb-4 ${p.destacado ? 'text-white' : 'text-primary-600'}`}>
        {p.precio}
      </p>
      <ul className="space-y-2 flex-1">
        {p.incluye.map(item => (
          <li key={item} className={`flex items-center gap-2 text-sm ${p.destacado ? 'text-primary-100' : 'text-gray-600'}`}>
            <svg className={`w-4 h-4 flex-shrink-0 ${p.destacado ? 'text-white' : 'text-accent-500'}`} fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
            </svg>
            {item}
          </li>
        ))}
      </ul>
      <motion.a
        href={WA_LINK}
        target="_blank"
        rel="noopener noreferrer"
        className={`mt-6 block text-center text-sm font-semibold py-3 rounded-xl transition-colors duration-200 cursor-pointer ${p.destacado ? 'bg-white text-primary-600 hover:bg-primary-50' : 'bg-primary-600 text-white hover:bg-primary-700'}`}
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.97 }}
      >
        Pedir presupuesto
      </motion.a>
    </motion.div>
  )
}

export default function Precios() {
  const headerRef = useRef(null)
  const headerInView = useInView(headerRef, { once: true, margin: '-60px' })
  const disclaimerRef = useRef(null)
  const disclaimerInView = useInView(disclaimerRef, { once: true, margin: '-60px' })

  return (
    <section id="precios" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          ref={headerRef}
          className="text-center mb-14"
          initial={{ opacity: 0, y: 24 }}
          animate={headerInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
        >
          <span className="inline-block bg-primary-100 text-primary-700 text-sm font-semibold px-4 py-1.5 rounded-full mb-4">
            Precios de referencia
          </span>
          <h2 className="font-heading font-bold text-3xl sm:text-4xl text-gray-900 mb-4">
            Valores orientativos
          </h2>
          <p className="text-gray-500 max-w-xl mx-auto leading-relaxed">
            Estos precios son una referencia aproximada. El presupuesto final se ajusta
            según tu localidad y el trabajo a realizar.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          {precios.map((p, i) => <PrecioCard key={p.servicio} p={p} index={i} />)}
        </div>

        <motion.div
          ref={disclaimerRef}
          className="bg-amber-50 border border-amber-200 rounded-2xl p-5 flex gap-4 items-start max-w-3xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          animate={disclaimerInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.45 }}
        >
          <svg className="w-5 h-5 text-amber-500 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M11.25 11.25l.041-.02a.75.75 0 011.063.852l-.708 2.836a.75.75 0 001.063.853l.041-.021M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-9-3.75h.008v.008H12V8.25z" />
          </svg>
          <div>
            <p className="text-sm font-semibold text-amber-800 mb-1">Importante sobre los precios</p>
            <p className="text-sm text-amber-700">
              Los valores son de referencia desde. El presupuesto final puede variar según la localidad,
              tipo y estado de la tela. Se ofrecen descuentos por cantidad de objetos. Enviá fotos
              por WhatsApp y te cotizamos sin cargo.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
