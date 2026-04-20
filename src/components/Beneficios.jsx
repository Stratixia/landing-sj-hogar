import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

const beneficios = [
  {
    title: 'Mejor salud en tu hogar',
    desc: 'Eliminamos gérmenes, bacterias, ácaros y alérgenos que se acumulan en tapizados y alfombras.',
    icon: <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" /></svg>,
    color: 'bg-accent-500',
  },
  {
    title: 'Aire más limpio',
    desc: 'Reducimos el polvo y los alérgenos en el ambiente, mejorando la calidad del aire que respirás.',
    icon: <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z" /></svg>,
    color: 'bg-primary-600',
  },
  {
    title: 'Ambiente más confortable',
    desc: 'Tus tapizados recuperan color, textura y flexibilidad, haciendo tu hogar más agradable.',
    icon: <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M2.25 12l8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25" /></svg>,
    color: 'bg-primary-500',
  },
  {
    title: 'Sin malos olores',
    desc: 'Eliminamos los olores acumulados manteniendo tus muebles frescos y agradables por más tiempo.',
    icon: <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2.25m6.364.386l-1.591 1.591M21 12h-2.25m-.386 6.364l-1.591-1.591M12 18.75V21m-4.773-4.227l-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z" /></svg>,
    color: 'bg-accent-600',
  },
  {
    title: 'Mayor vida útil',
    desc: 'El mantenimiento regular previene el desgaste prematuro y prolonga la vida de tus muebles.',
    icon: <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>,
    color: 'bg-primary-700',
  },
]

const stats = [
  { value: '+12', label: 'Años de experiencia' },
  { value: '19', label: 'Reseñas 5 estrellas' },
  { value: '2h', label: 'Duración promedio' },
  { value: '100%', label: 'Atención personalizada' },
]

function StatCard({ s, index }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  return (
    <motion.div
      ref={ref}
      className="bg-white rounded-2xl p-6 text-center shadow-sm border border-primary-100"
      initial={{ opacity: 0, scale: 0.9 }}
      animate={inView ? { opacity: 1, scale: 1 } : {}}
      transition={{ duration: 0.4, delay: index * 0.1, ease: 'easeOut' }}
    >
      <p className="font-heading font-extrabold text-3xl text-primary-600 mb-1">{s.value}</p>
      <p className="text-sm text-gray-500">{s.label}</p>
    </motion.div>
  )
}

function BenefitCard({ b, index }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  return (
    <motion.div
      ref={ref}
      className="bg-white rounded-2xl p-6 shadow-sm border border-primary-100 hover:shadow-md transition-shadow duration-200 cursor-default"
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.45, delay: index * 0.08, ease: 'easeOut' }}
    >
      <div className={`w-12 h-12 rounded-xl ${b.color} flex items-center justify-center text-white mb-4`}>
        {b.icon}
      </div>
      <h3 className="font-heading font-semibold text-base text-gray-900 mb-2">{b.title}</h3>
      <p className="text-sm text-gray-500 leading-relaxed">{b.desc}</p>
    </motion.div>
  )
}

export default function Beneficios() {
  const headerRef = useRef(null)
  const headerInView = useInView(headerRef, { once: true, margin: '-60px' })

  return (
    <section id="beneficios" className="py-20 bg-primary-50">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          ref={headerRef}
          className="text-center mb-14"
          initial={{ opacity: 0, y: 24 }}
          animate={headerInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
        >
          <span className="inline-block bg-white text-primary-700 text-sm font-semibold px-4 py-1.5 rounded-full mb-4 shadow-sm">
            ¿Por qué elegirnos?
          </span>
          <h2 className="font-heading font-bold text-3xl sm:text-4xl text-gray-900 mb-4">
            Los beneficios de una limpieza profesional
          </h2>
          <p className="text-gray-500 max-w-xl mx-auto leading-relaxed">
            No es solo estética. Limpiar tus tapizados mejora la salud de toda tu familia
            y la calidad del aire en tu hogar.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-14">
          {stats.map((s, i) => <StatCard key={s.label} s={s} index={i} />)}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {beneficios.map((b, i) => <BenefitCard key={b.title} b={b} index={i} />)}
        </div>
      </div>
    </section>
  )
}
