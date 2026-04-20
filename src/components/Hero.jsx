import { motion } from 'framer-motion'

const WA_LINK = 'https://wa.me/5491136720545?text=Hola!%20Quiero%20consultar%20sobre%20limpieza%20de%20tapizados.'

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5, delay, ease: 'easeOut' },
})

const servicios = [
  { service: 'Sillones', desc: 'De 2, 3 cuerpos y en L' },
  { service: 'Alfombras', desc: 'Retiro y entrega incluido' },
  { service: 'Colchones', desc: 'Plaza, queen y king' },
  { service: 'Sillas y respaldos', desc: 'Toda la tapicería' },
]

const badges = [
  {
    label: 'Atención a domicilio',
    icon: <svg className="w-4 h-4 text-primary-600" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M2.25 12l8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75" /></svg>,
  },
  {
    label: 'Horarios flexibles',
    icon: <svg className="w-4 h-4 text-primary-600" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>,
  },
  {
    label: 'Presupuesto sin cargo',
    icon: <svg className="w-4 h-4 text-primary-600" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" /></svg>,
  },
]

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-primary-50 via-white to-accent-400/10 pt-24 pb-16">
      <motion.div
        className="absolute top-20 right-0 w-80 h-80 bg-primary-200/40 rounded-full blur-3xl pointer-events-none"
        animate={{ scale: [1, 1.1, 1], opacity: [0.4, 0.6, 0.4] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        aria-hidden="true"
      />
      <motion.div
        className="absolute bottom-10 left-0 w-72 h-72 bg-accent-400/20 rounded-full blur-3xl pointer-events-none"
        animate={{ scale: [1, 1.15, 1], opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
        aria-hidden="true"
      />

      <div className="relative max-w-6xl mx-auto px-6 flex flex-col lg:flex-row items-center gap-12">
        {/* Text */}
        <div className="flex-1 text-center lg:text-left">
          <motion.div {...fadeUp(0.1)} className="inline-flex items-center gap-2 bg-primary-100 text-primary-700 text-sm font-semibold px-4 py-1.5 rounded-full mb-6">
            <span className="w-2 h-2 rounded-full bg-accent-500 inline-block" aria-hidden="true" />
            +12 años de experiencia
          </motion.div>

          <motion.h1 {...fadeUp(0.2)} className="font-heading font-extrabold text-4xl sm:text-5xl lg:text-6xl text-gray-900 leading-tight text-balance mb-4">
            Somos Expertos en{' '}
            <span className="text-primary-600">Limpieza de Tapizados</span>{' '}
            y Alfombras
          </motion.h1>

          <motion.p {...fadeUp(0.3)} className="text-lg text-gray-600 leading-relaxed max-w-xl mx-auto lg:mx-0 mb-8">
            Empresa familiar con más de 12 años cuidando los tapizados de tu hogar.
            Productos de primera calidad, maquinaria moderna y atención a domicilio en
            Zona Norte y Capital Federal.
          </motion.p>

          <motion.div {...fadeUp(0.4)} className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
            <motion.a
              href={WA_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-accent-500 hover:bg-accent-600 text-white font-semibold text-base px-7 py-4 rounded-2xl shadow-lg shadow-accent-500/25 transition-colors duration-200 cursor-pointer"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              Pedir presupuesto gratis
            </motion.a>
            <motion.a
              href="#servicios"
              className="inline-flex items-center justify-center gap-2 border-2 border-primary-200 text-primary-700 hover:border-primary-400 hover:bg-primary-50 font-semibold text-base px-7 py-4 rounded-2xl transition-colors duration-200 cursor-pointer"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
            >
              Ver servicios
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
              </svg>
            </motion.a>
          </motion.div>

          <motion.div {...fadeUp(0.5)} className="mt-10 flex flex-wrap gap-6 justify-center lg:justify-start">
            {badges.map(b => (
              <div key={b.label} className="flex items-center gap-2 text-sm text-gray-600">
                <span aria-hidden="true">{b.icon}</span>
                {b.label}
              </div>
            ))}
          </motion.div>
        </div>

        {/* Card */}
        <motion.div
          className="flex-shrink-0 w-full max-w-sm"
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.3, ease: 'easeOut' }}
        >
          <div className="relative bg-white rounded-3xl shadow-2xl shadow-primary-600/10 p-8 border border-primary-100">
            <div className="absolute -top-4 -right-4 bg-accent-500 text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-md">
              19 reseñas ⭐
            </div>
            <div className="space-y-3">
              {servicios.map((item, i) => (
                <motion.div
                  key={i}
                  className="flex items-center gap-4 p-3 rounded-xl bg-primary-50 hover:bg-primary-100 transition-colors duration-200 cursor-default"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: 0.5 + i * 0.1 }}
                >
                  <div className="w-10 h-10 rounded-xl bg-primary-600 flex items-center justify-center flex-shrink-0">
                    <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div>
                    <p className="font-semibold text-gray-800 text-sm">{item.service}</p>
                    <p className="text-xs text-gray-500">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
            <div className="mt-6 pt-5 border-t border-primary-100 flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-primary-600 flex items-center justify-center flex-shrink-0">
                <span className="text-white font-heading font-bold text-sm">SJ</span>
              </div>
              <div>
                <p className="text-sm font-semibold text-gray-800">Empresa familiar</p>
                <p className="text-xs text-gray-500">Atendida por sus dueños</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
