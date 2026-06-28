import { useRef, useState } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import ciudadPerdida from '../images/ciudad_perdida.jpg'
import parque_tayrona from '../images/parque_tayrona.jpg'
import sierra_nevada from '../images/sierra_nevada.jpg'
import palomino from '../images/palomino.jpg'
import minca from '../images/minca.jpg'
import cartagena from '../images/cartagena.jpg'

const CATEGORIES = ['Todos', 'Naturaleza', 'Aventura', 'Cultural', 'Playa']

const TOURS = [
  {
    id: 1, cat: 'Cultural',
    name: 'Ciudad Perdida — Teyuna',
    img: ciudadPerdida,
    duration: '4 días / 3 noches', group: 'Máx. 12 personas',
    difficulty: 'Moderado', diffColor: '#D97706',
    price: 380, currency: 'USD',
    rating: 4.9, reviews: 312,
    tag: 'Más popular',
    desc: 'Trek hasta la ciudad sagrada Tayrona, corazón de la civilización indígena Tairona. Una de las aventuras más épicas de Colombia.',
    includes: ['Guía bilingüe certificado', 'Transporte ida y vuelta', 'Alimentación completa', 'Hamacas/toldillo', 'Permisos ICANH'],
  },
  {
    id: 2, cat: 'Naturaleza',
    name: 'Parque Nacional Tayrona',
    img: parque_tayrona,
    duration: '1 día (full day)', group: 'Máx. 15 personas',
    difficulty: 'Fácil', diffColor: '#059669',
    price: 65, currency: 'USD',
    rating: 4.8, reviews: 541,
    tag: null,
    desc: 'Selva tropical que desemboca en playas de aguas turquesas y coral. El parque más visitado de Colombia.',
    includes: ['Transporte puerta a puerta', 'Guía naturalista', 'Snorkel', 'Entrada al parque', 'Almuerzo típico'],
  },
  {
    id: 3, cat: 'Aventura',
    name: 'Sierra Nevada Trekking',
    img: sierra_nevada,
    duration: '2 días / 1 noche', group: 'Máx. 8 personas',
    difficulty: 'Difícil', diffColor: '#DC2626',
    price: 195, currency: 'USD',
    rating: 4.9, reviews: 124,
    tag: 'Premium',
    desc: 'Ascenso por la Sierra Nevada con vistas de 360° y ecosistemas únicos que van desde el mar hasta los 5.775 msnm.',
    includes: ['Guía experto en montaña', 'Equipo de camping', 'Todas las comidas', 'Transporte 4x4', 'Seguro de aventura'],
  },
  {
    id: 4, cat: 'Playa',
    name: 'Palomino & La Guajira',
    img: palomino,
    duration: '2 días / 1 noche', group: 'Máx. 10 personas',
    difficulty: 'Fácil', diffColor: '#059669',
    price: 120, currency: 'USD',
    rating: 4.7, reviews: 203,
    tag: null,
    desc: 'Playa virgen de arena blanca con tubing en el río Palomino. Combinación perfecta de selva, río y mar Caribe.',
    includes: ['Tubing en el río', 'Caballos en la playa', 'Alojamiento boutique', 'Desayuno y cena', 'Transporte'],
  },
  {
    id: 5, cat: 'Naturaleza',
    name: 'Minca — Jungla & Café',
    img: minca,
    duration: '1 día (full day)', group: 'Máx. 12 personas',
    difficulty: 'Fácil', diffColor: '#059669',
    price: 55, currency: 'USD',
    rating: 4.8, reviews: 287,
    tag: null,
    desc: 'Pueblo de la Sierra a 660 msnm, rodeado de fincas cafeteras, cascadas cristalinas y aves exóticas del Caribe.',
    includes: ['Tour finca cafetera', 'Senderismo cascadas', 'Observación de aves', 'Almuerzo típico', 'Transporte'],
  },
  {
    id: 6, cat: 'Cultural',
    name: 'Cartagena Histórica',
    img: cartagena,
    duration: '2 días / 1 noche', group: 'Máx. 14 personas',
    difficulty: 'Fácil', diffColor: '#059669',
    price: 145, currency: 'USD',
    rating: 4.7, reviews: 178,
    tag: null,
    desc: 'Ciudad amurallada Patrimonio de la Humanidad: calles coloniales, fortaleza de San Felipe, Getsemaní y atardecer en velero.',
    includes: ['Guía historiador bilingüe', 'Tour murallas y fortaleza', 'Paseo en velero', 'Alojamiento centro histórico', 'Cenas típicas'],
  },
]

function DifficultyBadge({ label, color }) {
  return (
    <span className="font-body font-semibold text-[9px] uppercase tracking-wider px-2 py-0.5 rounded-full"
      style={{ background: `${color}15`, color }}>
      {label}
    </span>
  )
}

function TourModal({ tour, onClose }) {
  return (
    <motion.div
      className="fixed inset-0 z-[200] flex items-end sm:items-center justify-center p-0 sm:p-4"
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      onClick={onClose}>
      <div className="absolute inset-0" style={{ background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(6px)' }} />
      <motion.div
        className="relative w-full sm:max-w-2xl bg-white rounded-t-3xl sm:rounded-3xl flex flex-col"
        style={{ maxHeight: '90vh', overflow: 'hidden' }}
        initial={{ y: '100%', opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: '100%', opacity: 0 }}
        transition={{ type: 'spring', damping: 28, stiffness: 280 }}
        onClick={e => e.stopPropagation()}>

        {/* Image — fixed, does NOT scroll */}
        <div className="relative shrink-0" style={{ height: '220px' }}>
          <img src={tour.img} alt={tour.name} className="w-full h-full object-cover" loading="lazy" />
          <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.65), transparent 50%)' }} />
          <button onClick={onClose}
            className="absolute top-4 right-4 w-9 h-9 rounded-full flex items-center justify-center cursor-pointer"
            style={{ background: 'rgba(0,0,0,0.45)' }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
              <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
          <div className="absolute bottom-4 left-5">
            <DifficultyBadge label={tour.difficulty} color={tour.diffColor} />
            <h3 className="font-display font-bold text-white text-xl mt-1 leading-tight">{tour.name}</h3>
          </div>
        </div>

        {/* Scrollable content */}
        <div className="overflow-y-auto flex-1 p-6">
          <p className="font-body text-tour-gray text-sm leading-relaxed mb-5">{tour.desc}</p>

          <div className="grid grid-cols-2 gap-3 mb-5">
            {[
              { label: 'Duración', val: tour.duration },
              { label: 'Grupo', val: tour.group },
            ].map((i) => (
              <div key={i.label} className="p-3 rounded-xl" style={{ background: '#F5F0E8' }}>
                <p className="font-body text-tour-gray text-[10px] uppercase tracking-wider mb-0.5">{i.label}</p>
                <p className="font-body font-semibold text-tour-dark text-sm">{i.val}</p>
              </div>
            ))}
          </div>

          <p className="font-body font-semibold text-primary text-xs uppercase tracking-wider mb-2">Incluye</p>
          <ul className="flex flex-col gap-1.5 mb-6">
            {tour.includes.map((inc) => (
              <li key={inc} className="flex items-center gap-2.5 font-body text-tour-gray text-sm">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#1B4332" strokeWidth="2.5"><polyline points="20 6 9 17 4 12" /></svg>
                {inc}
              </li>
            ))}
          </ul>

          <div className="flex items-center justify-between pt-2 border-t" style={{ borderColor: 'rgba(27,67,50,0.08)' }}>
            <div>
              <p className="font-body text-tour-gray text-xs">Desde</p>
              <p className="font-display font-bold text-primary" style={{ fontSize: '1.8rem', lineHeight: 1 }}>
                ${tour.price} <span className="text-sm font-body text-tour-gray">USD</span>
              </p>
            </div>
            <a href="https://wa.me/573172823206" target="_blank" rel="noopener noreferrer" className="btn-gold">
              Reservar ahora
            </a>
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}

function TourCard({ tour, delay, inView }) {
  const [open, setOpen] = useState(false)
  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 28 }} animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ delay, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="card-tour group cursor-pointer transition-all duration-300 hover:-translate-y-1"
        onClick={() => setOpen(true)}>

        {/* Image */}
        <div className="relative overflow-hidden" style={{ aspectRatio: '4/3' }}>
          <img src={tour.img} alt={tour.name} loading="lazy"
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
          <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.55) 0%, transparent 55%)' }} />

          {tour.tag && (
            <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full font-body font-semibold text-[9px] uppercase tracking-wider text-white"
              style={{ background: '#D97706' }}>
              {tour.tag}
            </div>
          )}
          <div className="absolute top-3 right-3">
            <DifficultyBadge label={tour.difficulty} color={tour.diffColor} />
          </div>

          <div className="absolute bottom-3 left-3 flex items-center gap-1">
            <svg width="11" height="11" viewBox="0 0 24 24" fill="#FCD34D">
              <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
            </svg>
            <span className="font-body font-semibold text-white text-xs">{tour.rating}</span>
            <span className="font-body text-white/60 text-[10px]">({tour.reviews})</span>
          </div>
        </div>

        {/* Info */}
        <div className="p-4">
          <p className="font-body text-sea-dark text-[10px] font-semibold uppercase tracking-wider mb-1">{tour.cat} · {tour.duration}</p>
          <h3 className="font-display font-bold text-tour-dark text-base leading-tight mb-2">{tour.name}</h3>
          <p className="font-body text-tour-gray text-sm leading-relaxed line-clamp-2 mb-3">{tour.desc}</p>
          <div className="flex items-center justify-between">
            <div>
              <p className="font-body text-tour-gray text-[10px]">Desde</p>
              <p className="font-display font-bold text-primary text-lg leading-none">${tour.price} <span className="text-xs font-body text-tour-gray">USD</span></p>
            </div>
            <div className="flex items-center gap-1 font-body text-sea text-sm font-semibold group-hover:gap-2 transition-all duration-200">
              Ver tour
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </div>
          </div>
        </div>
      </motion.div>

      <AnimatePresence>
        {open && <TourModal tour={tour} onClose={() => setOpen(false)} />}
      </AnimatePresence>
    </>
  )
}

export default function Tours() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  const [active, setActive] = useState('Todos')

  const filtered = active === 'Todos' ? TOURS : TOURS.filter(t => t.cat === active)

  return (
    <section id="tours" ref={ref} className="py-20 lg:py-28" style={{ background: '#FBF5E6' }}>
      <div className="divider-green mb-0" />
      <div className="max-w-7xl mx-auto px-5 lg:px-10">

        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <motion.div initial={{ opacity: 0, y: 16 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.7 }}
              className="flex items-center gap-3 mb-4">
              <div className="w-8 h-0.5 rounded-full" style={{ background: '#1B4332' }} />
              <span className="label-tag">Nuestras experiencias</span>
            </motion.div>
            <div style={{ overflow: 'hidden' }}>
              <motion.h2 initial={{ y: '100%' }} animate={inView ? { y: 0 } : {}} transition={{ duration: 0.85, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                className="font-display font-bold text-tour-dark leading-none"
                style={{ fontSize: 'clamp(2.4rem, 5vw, 4.5rem)', letterSpacing: '-0.025em' }}>
                Tours &
              </motion.h2>
            </div>
            <div style={{ overflow: 'hidden' }}>
              <motion.h2 initial={{ y: '100%' }} animate={inView ? { y: 0 } : {}} transition={{ duration: 0.85, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
                className="font-display font-bold italic leading-none"
                style={{ fontSize: 'clamp(2.4rem, 5vw, 4.5rem)', letterSpacing: '-0.025em', color: '#1B4332' }}>
                aventuras
              </motion.h2>
            </div>
          </div>
          <motion.p initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ delay: 0.4, duration: 0.7 }}
            className="font-body text-tour-gray text-sm leading-relaxed max-w-xs lg:text-right">
            Haz clic en cualquier tour para ver detalles, itinerario completo y reservar por WhatsApp.
          </motion.p>
        </div>

        {/* Category filter */}
        <motion.div initial={{ opacity: 0, y: 12 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.3, duration: 0.6 }}
          className="flex flex-wrap gap-2 mb-8">
          {CATEGORIES.map((cat) => (
            <button key={cat} onClick={() => setActive(cat)}
              className="px-4 py-2 rounded-full font-body font-semibold text-xs uppercase tracking-wider cursor-pointer transition-all duration-250"
              style={{
                background: active === cat ? '#1B4332' : 'rgba(27,67,50,0.07)',
                color: active === cat ? '#fff' : '#52796F',
                border: `1.5px solid ${active === cat ? '#1B4332' : 'rgba(27,67,50,0.12)'}`,
              }}>
              {cat}
            </button>
          ))}
        </motion.div>

        {/* Tour grid */}
        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          <AnimatePresence>
            {filtered.map((tour, i) => (
              <TourCard key={tour.id} tour={tour} delay={0.1 + i * 0.07} inView={inView} />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}
