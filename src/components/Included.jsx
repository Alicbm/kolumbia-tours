import { useRef, useState } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'

const ITEMS = [
  {
    id: 1,
    icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="12" cy="8" r="4" /><path d="M20 21a8 8 0 1 0-16 0" /></svg>,
    title: 'Guía bilingüe certificado',
    color: '#1B4332',
    bg: '#D1FAE5',
    detail: 'Todos nuestros guías son certificados por el SENA en ecoturismo y hablan español e inglés con fluidez. En tours premium, disponemos de guías en alemán y francés.',
    extras: ['Certificado SENA Ecoturismo', 'Conocimiento en flora y fauna', 'Primeros auxilios avanzado', 'Radio de comunicación'],
  },
  {
    id: 2,
    icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="1" y="3" width="15" height="13" rx="2" /><path d="M16 8h4l3 3v5h-7V8z" /><circle cx="5.5" cy="18.5" r="2.5" /><circle cx="18.5" cy="18.5" r="2.5" /></svg>,
    title: 'Transporte puerta a puerta',
    color: '#0D9488',
    bg: '#CCFBF1',
    detail: 'Recogida en tu hotel o Airbnb en Santa Marta. Vehículos climatizados con cinturones de seguridad. Para destinos remotos, usamos 4x4 o lanchas.',
    extras: ['Recogida en hotel', 'Vehículo A/C', '4x4 para off-road', 'Lancha para islas'],
  },
  {
    id: 3,
    icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M18 8h1a4 4 0 0 1 0 8h-1" /><path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z" /><line x1="6" y1="1" x2="6" y2="4" /><line x1="10" y1="1" x2="10" y2="4" /><line x1="14" y1="1" x2="14" y2="4" /></svg>,
    title: 'Alimentación completa',
    color: '#D97706',
    bg: '#FEF3C7',
    detail: 'En tours de 1 día: almuerzo típico colombiano. En tours de varios días: desayuno, almuerzo y cena con menú variado. Opciones vegetarianas y veganas disponibles.',
    extras: ['Desayuno energético', 'Almuerzo típico colombiano', 'Cenas en campo', 'Snacks y agua incluidos'],
  },
  {
    id: 4,
    icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></svg>,
    title: 'Seguro de aventura',
    color: '#7C3AED',
    bg: '#EDE9FE',
    detail: 'Todos nuestros tours incluyen póliza de accidentes personales con asistencia médica de emergencia. Trabajamos con SURA y Mapfre Colombia.',
    extras: ['Póliza SURA Colombia', 'Asistencia médica 24/7', 'Evacuación de emergencia', 'Cobertura hasta $50M COP'],
  },
  {
    id: 5,
    icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="3" y="11" width="18" height="11" rx="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" /></svg>,
    title: 'Permisos y entradas',
    color: '#DC2626',
    bg: '#FEE2E2',
    detail: 'Gestionamos todos los permisos necesarios: ICANH para Ciudad Perdida, Parques Nacionales para Tayrona, y permisos con comunidades indígenas para Sierra Nevada.',
    extras: ['Permiso ICANH Ciudad Perdida', 'Entrada Parque Tayrona', 'Permiso indígena Sierra Nevada', 'Gestión anticipada garantizada'],
  },
  {
    id: 6,
    icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" /></svg>,
    title: 'GPS & Comunicación',
    color: '#0891B2',
    bg: '#CFFAFE',
    detail: 'Todos los grupos llevan rastreador GPS en tiempo real y radios de comunicación. En zonas sin señal, usamos teléfono satelital Iridium para emergencias.',
    extras: ['Rastreador GPS en vivo', 'Radio VHF', 'Teléfono satelital Iridium', 'Botiquín de primeros auxilios'],
  },
]

function IncludedItem({ item, delay, inView }) {
  const [open, setOpen] = useState(false)
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }} animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ delay, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="bg-white rounded-2xl overflow-hidden transition-all duration-300"
      style={{ border: `1px solid ${open ? item.color + '30' : 'rgba(27,67,50,0.07)'}`, boxShadow: open ? `0 8px 32px ${item.color}14` : '0 2px 12px rgba(27,67,50,0.05)' }}>
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center gap-4 p-5 cursor-pointer text-left">
        <div className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0 transition-colors duration-300"
          style={{ background: open ? item.color : item.bg, color: open ? '#fff' : item.color }}>
          {item.icon}
        </div>
        <p className="font-display font-semibold text-tour-dark text-base flex-1">{item.title}</p>
        <motion.div animate={{ rotate: open ? 45 : 0 }} transition={{ duration: 0.2 }}
          className="w-6 h-6 rounded-full flex items-center justify-center shrink-0"
          style={{ background: open ? item.color : 'rgba(27,67,50,0.07)', color: open ? '#fff' : '#52796F' }}>
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" />
          </svg>
        </motion.div>
      </button>
      <AnimatePresence>
        {open && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden">
            <div className="px-5 pb-5">
              <div className="h-px mb-4" style={{ background: `${item.color}20` }} />
              <p className="font-body text-tour-gray text-sm leading-relaxed mb-4">{item.detail}</p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {item.extras.map((e) => (
                  <li key={e} className="flex items-center gap-2 font-body text-sm"
                    style={{ color: '#52796F' }}>
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke={item.color} strokeWidth="2.5">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    {e}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

export default function Included() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <section id="incluye" ref={ref} className="py-20 lg:py-28" style={{ background: '#F5F0E8' }}>
      <div className="divider-green mb-0" />
      <div className="max-w-7xl mx-auto px-5 lg:px-10">

        <div className="flex flex-col lg:flex-row gap-12 lg:gap-20">

          {/* Left — header + info */}
          <div className="lg:w-2/5 shrink-0">
            <motion.div initial={{ opacity: 0, y: 16 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.7 }}
              className="flex items-center gap-3 mb-4">
              <div className="w-8 h-0.5 rounded-full" style={{ background: '#1B4332' }} />
              <span className="label-tag">Qué incluye</span>
            </motion.div>
            <div style={{ overflow: 'hidden' }}>
              <motion.h2 initial={{ y: '100%' }} animate={inView ? { y: 0 } : {}} transition={{ duration: 0.85, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                className="font-display font-bold text-tour-dark leading-none mb-3"
                style={{ fontSize: 'clamp(2.2rem, 4vw, 4rem)', letterSpacing: '-0.025em' }}>
                Todo incluido,
              </motion.h2>
            </div>
            <div style={{ overflow: 'hidden' }}>
              <motion.h2 initial={{ y: '100%' }} animate={inView ? { y: 0 } : {}} transition={{ duration: 0.85, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
                className="font-display font-bold italic text-primary leading-none mb-6"
                style={{ fontSize: 'clamp(2.2rem, 4vw, 4rem)', letterSpacing: '-0.025em' }}>
                sin sorpresas.
              </motion.h2>
            </div>
            <motion.p initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ delay: 0.4, duration: 0.7 }}
              className="font-body text-tour-gray text-base leading-relaxed mb-8">
              Creemos en la transparencia total. El precio que ves es el precio que pagas. Nada de costos ocultos, nada de sorpresas en destino.
            </motion.p>

            <motion.div initial={{ opacity: 0, y: 12 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.55, duration: 0.6 }}
              className="p-5 rounded-2xl"
              style={{ background: '#1B4332', color: '#fff' }}>
              <p className="font-display font-bold text-lg mb-1">¿Algo que NO incluye?</p>
              <p className="font-body text-white/70 text-sm leading-relaxed">
                Solo tus gastos personales, artículos de tienda en destino y propinas para los guías (opcional pero muy apreciado — estándar $5-10 USD/día).
              </p>
            </motion.div>
          </div>

          {/* Right — accordion */}
          <div className="flex-1 flex flex-col gap-3">
            {ITEMS.map((item, i) => (
              <IncludedItem key={item.id} item={item} delay={0.2 + i * 0.07} inView={inView} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
