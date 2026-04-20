import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

const problemas = [
  {
    titulo: 'Ácaros y bacterias invisibles',
    desc: 'Los tapizados acumulan millones de ácaros y bacterias que no se ven pero afectan la salud de tu familia, especialmente niños y personas con alergias.',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
      </svg>
    ),
  },
  {
    titulo: 'Manchas que no salen con limpieza casera',
    desc: 'Los productos domésticos no penetran en profundidad y pueden fijar la mancha o dañar las fibras si se usan incorrectamente.',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 9.75l4.5 4.5m0-4.5l-4.5 4.5M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
  {
    titulo: 'Malos olores que persisten',
    desc: 'La humedad, mascotas y uso diario generan olores que se impregnan en las fibras y no desaparecen con ventilación ni desodorizantes.',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636" />
      </svg>
    ),
  },
]

function AnimatedCard({ p, index }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <motion.div
      ref={ref}
      className="bg-white rounded-2xl p-6 border border-red-100 shadow-sm cursor-default"
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.12, ease: 'easeOut' }}
    >
      <div className="w-12 h-12 rounded-xl bg-red-50 text-red-500 flex items-center justify-center mb-4">
        {p.icon}
      </div>
      <h3 className="font-heading font-semibold text-base text-gray-900 mb-2">{p.titulo}</h3>
      <p className="text-sm text-gray-500 leading-relaxed">{p.desc}</p>
    </motion.div>
  )
}

export default function Problema() {
  const headerRef = useRef(null)
  const headerInView = useInView(headerRef, { once: true, margin: '-80px' })
  const bridgeRef = useRef(null)
  const bridgeInView = useInView(bridgeRef, { once: true, margin: '-80px' })

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          ref={headerRef}
          className="text-center mb-14"
          initial={{ opacity: 0, y: 24 }}
          animate={headerInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
        >
          <span className="inline-block bg-red-100 text-red-600 text-sm font-semibold px-4 py-1.5 rounded-full mb-4">
            El problema
          </span>
          <h2 className="font-heading font-bold text-3xl sm:text-4xl text-gray-900 mb-4">
            Lo que acumula un tapizado sin limpieza profesional
          </h2>
          <p className="text-gray-500 max-w-xl mx-auto leading-relaxed">
            La limpieza superficial no alcanza. Los tapizados y alfombras retienen
            contaminantes que afectan la salud y el ambiente de tu hogar.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-14">
          {problemas.map((p, i) => (
            <AnimatedCard key={p.titulo} p={p} index={i} />
          ))}
        </div>

        <motion.div
          ref={bridgeRef}
          className="bg-primary-600 rounded-3xl p-8 md:p-10 flex flex-col md:flex-row items-center gap-6 text-center md:text-left"
          initial={{ opacity: 0, y: 30 }}
          animate={bridgeInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55, ease: 'easeOut' }}
        >
          <div className="w-16 h-16 rounded-2xl bg-white/20 flex items-center justify-center flex-shrink-0">
            <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z" />
            </svg>
          </div>
          <div className="flex-1">
            <h3 className="font-heading font-bold text-xl text-white mb-2">
              La solución: limpieza profesional con maquinaria especializada
            </h3>
            <p className="text-primary-100 text-sm leading-relaxed">
              En SJ Expertos usamos inyección/extracción y terminación a vapor para eliminar en profundidad
              lo que la limpieza casera no puede alcanzar. Sin dañar las fibras. Con resultado visible.
            </p>
          </div>
          <motion.a
            href="#servicios"
            className="flex-shrink-0 bg-white hover:bg-primary-50 text-primary-600 font-semibold text-sm px-6 py-3 rounded-xl transition-colors duration-200 cursor-pointer whitespace-nowrap"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
          >
            Ver servicios
          </motion.a>
        </motion.div>
      </div>
    </section>
  )
}
