import { useState } from 'react'

const faqs = [
  {
    q: '¿Qué necesito para obtener mi presupuesto?',
    a: 'Necesitamos que nos indiques en qué localidad estás y nos envíes unas fotos de lo que querés que limpiemos. Con eso te damos un presupuesto personalizado sin cargo.',
  },
  {
    q: '¿Para qué sirven las fotos?',
    a: 'En las fotos observamos el tipo de tela, color, dimensiones aproximadas y estado del objeto. Eso nos permite darte un presupuesto exacto y personalizado.',
  },
  {
    q: '¿Con qué productos limpian?',
    a: 'Usamos productos de primera calidad que no dañan las fibras ni reducen la vida útil de tus tapizados. El resultado es que recuperan color, textura y flexibilidad.',
  },
  {
    q: '¿Cuánto dura el servicio?',
    a: 'El servicio promedio dura aproximadamente 2 horas. Puede variar dependiendo de la cantidad de objetos a limpiar.',
  },
  {
    q: '¿Salen todas las manchas?',
    a: 'No podemos garantizar que todas las manchas salgan, ya que depende de muchos factores (tipo de mancha, tiempo, tipo de tela). Sí garantizamos hacer todo lo posible para obtener el mejor resultado sin dañar las fibras.',
  },
  {
    q: '¿Cuánto tarda en secarse?',
    a: 'El tiempo de secado es de entre 6 y 8 horas aproximadamente. Puede ser más si el objeto requiere mayor humectación durante la limpieza.',
  },
  {
    q: '¿Cómo reservo un turno?',
    a: 'Coordinamos juntos el día y horario que mejor se adapte a tu necesidad. Para confirmar el turno se abona una reserva que luego se descuenta del total del servicio.',
  },
  {
    q: '¿Puedo cambiar o cancelar el turno?',
    a: 'Los cambios deben solicitarse con al menos 24 horas de anticipación. Si se cancela con menos de 24 horas, la reserva no se reembolsa.',
  },
]

function FAQItem({ q, a }) {
  const [open, setOpen] = useState(false)

  return (
    <div className="border border-gray-200 rounded-2xl overflow-hidden">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left bg-white hover:bg-primary-50 transition-colors duration-200 cursor-pointer"
        aria-expanded={open}
      >
        <span className="font-semibold text-gray-900 text-sm">{q}</span>
        <svg
          className={`w-5 h-5 text-primary-600 flex-shrink-0 transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
        </svg>
      </button>
      {open && (
        <div className="px-6 pb-5 bg-white">
          <p className="text-sm text-gray-600 leading-relaxed">{a}</p>
        </div>
      )}
    </div>
  )
}

export default function FAQ() {
  return (
    <section id="faq" className="py-20 bg-white">
      <div className="max-w-3xl mx-auto px-6">
        <div className="text-center mb-14">
          <span className="inline-block bg-primary-100 text-primary-700 text-sm font-semibold px-4 py-1.5 rounded-full mb-4">
            Preguntas frecuentes
          </span>
          <h2 className="font-heading font-bold text-3xl sm:text-4xl text-gray-900 mb-4">
            Todo lo que necesitás saber
          </h2>
          <p className="text-gray-500 leading-relaxed">
            Si tu pregunta no está acá, escribinos por WhatsApp y te respondemos al instante.
          </p>
        </div>

        <div className="space-y-3">
          {faqs.map((f) => (
            <FAQItem key={f.q} q={f.q} a={f.a} />
          ))}
        </div>
      </div>
    </section>
  )
}
