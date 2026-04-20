const WA_LINK = 'https://wa.me/5491136720545?text=Hola!%20Quiero%20consultar%20sobre%20limpieza%20de%20tapizados.'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-gray-900 text-gray-400 py-12">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mb-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-9 h-9 rounded-full bg-primary-600 flex items-center justify-center">
                <span className="text-white font-heading font-bold text-xs">SJ</span>
              </div>
              <span className="text-white font-heading font-bold">SJ Expertos</span>
            </div>
            <p className="text-sm leading-relaxed">
              Empresa familiar especializada en limpieza de tapizados y alfombras.
              +12 años en Zona Norte y Capital Federal.
            </p>
          </div>

          {/* Links */}
          <div>
            <p className="text-white font-semibold text-sm mb-4">Secciones</p>
            <ul className="space-y-2 text-sm">
              {['Servicios', 'Beneficios', 'Precios', 'Testimonios', 'FAQ'].map(l => (
                <li key={l}>
                  <a href={`#${l.toLowerCase()}`} className="hover:text-white transition-colors duration-200 cursor-pointer">
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className="text-white font-semibold text-sm mb-4">Contacto</p>
            <ul className="space-y-2 text-sm">
              <li>
                <a href={WA_LINK} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors duration-200 cursor-pointer">
                  +54 9 11 3672-0545
                </a>
              </li>
              <li>
                <a href="mailto:consultas@sjexpertos.com" className="hover:text-white transition-colors duration-200 cursor-pointer">
                  consultas@sjexpertos.com
                </a>
              </li>
              <li className="text-gray-500">Zona Norte y Capital Federal</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
          <p>© {year} SJ Expertos ®. Todos los derechos reservados.</p>
          <a
            href="https://sjexpertos.com.ar"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors duration-200 cursor-pointer"
          >
            sjexpertos.com.ar
          </a>
        </div>
      </div>
    </footer>
  )
}
