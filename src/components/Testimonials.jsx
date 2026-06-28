import { useRef, useState, useEffect } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import bgImage from '../images/testimonios_bg.jpg'

const REVIEWS = [
  {
    id: 1,
    name: 'Lena Hoffmann',
    country: 'Alemania',
    flag: '🇩🇪',
    tour: 'Ciudad Perdida — 4 días',
    avatar: 'https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?w=120&q=85&fit=crop&crop=face',
    stars: 5,
    highlight: 'La experiencia más transformadora de mi vida',
    text: 'El trek a Ciudad Perdida fue sin duda el momento más impactante de mi viaje por Sudamérica. Carlos, nuestro guía, nos explicó la historia Tairona con una pasión que te hace sentir parte de algo mucho más grande. Los campamentos, la comida, el río — todo perfecto. Si van a Colombia, no duden un segundo.',
  },
  {
    id: 2,
    name: 'James & Claire Bennett',
    country: 'Australia',
    flag: '🇦🇺',
    tour: 'Tayrona + Palomino — 3 días',
    avatar: 'https://images.unsplash.com/photo-1591084728795-1149f32d9866?w=120&q=85&fit=crop&crop=face',
    stars: 5,
    highlight: 'Impeccable organization, zero stress',
    text: 'We had been to 30+ countries and Kolumbia Tours was genuinely one of the best operators we\'ve used. They picked us up on time, the guide Valentina was incredibly knowledgeable about the local birds and flora, and the small group size (only 8 of us) made it feel intimate. The Tayrona beach at dawn with no crowds was magical.',
  },
  {
    id: 3,
    name: 'Camille Moreau',
    country: 'Francia',
    flag: '🇫🇷',
    tour: 'Sierra Nevada Trekking — 2 días',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&q=85&fit=crop&crop=face',
    stars: 5,
    highlight: 'Guide expert, vues à couper le souffle',
    text: 'Sofía, notre traductrice culturelle, a rendu ce trek extraordinaire. Elle nous a expliqué chaque plante médicinale, chaque rituel kogui avec une sensibilité rare. Les panoramas depuis le versant de la Sierra Nevada sont incomparables. Je reviens l\'année prochaine pour Ciudad Perdida !',
  },
  {
    id: 4,
    name: 'Miguel Torres Peña',
    country: 'Colombia',
    flag: '🇨🇴',
    tour: 'Minca & Cascadas — 1 día',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&q=85&fit=crop&crop=face',
    stars: 5,
    highlight: 'Conocí mi propio país como nunca antes',
    text: 'Llevo 35 años siendo colombiano y nunca había entendido realmente la Sierra Nevada hasta este tour. Diego tiene una capacidad para narrar la historia y la ecología que engancha a cualquiera. La finca de café, las aves, las cascadas — todo en un solo día y a un precio más que justo. 100% recomendado.',
  },
  {
    id: 5,
    name: 'Sarah & Mark Johnson',
    country: 'Estados Unidos',
    flag: '🇺🇸',
    tour: 'Ciudad Perdida — 4 días',
    avatar: 'https://images.unsplash.com/photo-1488716820095-cbe80883c496?w=120&q=85&fit=crop&crop=face',
    stars: 5,
    highlight: 'Worth every single step of the hike',
    text: 'We were nervous about the 4-day trek given our fitness level, but Carlos was so supportive and kept the group pace comfortable. The ancient city itself is absolutely breathtaking — stepping onto those terraces felt like something out of Indiana Jones. The equipment was excellent and the food was surprisingly good for camping.',
  },
]

function Stars({ count }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: count }).map((_, i) => (
        <svg key={i} width="13" height="13" viewBox="0 0 24 24" fill="#D97706">
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
        </svg>
      ))}
    </div>
  )
}

export default function Testimonials() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  const [current, setCurrent] = useState(0)
  const [dir, setDir] = useState(1)

  useEffect(() => {
    const id = setInterval(() => {
      setDir(1)
      setCurrent(prev => (prev + 1) % REVIEWS.length)
    }, 5500)
    return () => clearInterval(id)
  }, [])

  const navigate = (idx) => {
    setDir(idx > current ? 1 : -1)
    setCurrent(idx)
  }

  const r = REVIEWS[current]

  return (
    <section id="testimonios" ref={ref} className="relative py-20 lg:py-28 overflow-hidden">

      {/* Background — dark forest */}
      <div className="absolute inset-0 z-0">
        <img src={bgImage}
          alt="" loading="lazy" className="w-full h-full object-cover" />
        <div className="absolute inset-0" style={{ background: 'rgba(13,27,20,0.88)' }} />
      </div>
      <div className="noise-tour absolute inset-0 z-10 pointer-events-none" />
      <div className="divider-green absolute top-0 left-0 right-0 z-10" />

      {/* Decorative quote */}
      <div className="absolute top-6 left-8 pointer-events-none select-none z-10"
        style={{ fontSize: '16rem', lineHeight: 1, color: 'rgba(27,67,50,0.25)', fontFamily: 'Georgia, serif', fontWeight: 700 }}>
        "
      </div>

      <div className="relative z-20 max-w-4xl mx-auto px-5 lg:px-10">

        {/* Header */}
        <div className="text-center mb-12">
          <motion.div initial={{ opacity: 0, y: 16 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.7 }}
            className="inline-flex items-center gap-3 mb-5">
            <div className="w-8 h-0.5 rounded-full" style={{ background: 'rgba(252,211,77,0.4)' }} />
            <span className="font-body font-semibold text-[10px] uppercase tracking-[0.2em]" style={{ color: '#FCD34D' }}>Testimonios</span>
            <div className="w-8 h-0.5 rounded-full" style={{ background: 'rgba(252,211,77,0.4)' }} />
          </motion.div>
          <div style={{ overflow: 'hidden' }}>
            <motion.h2 initial={{ y: '100%' }} animate={inView ? { y: 0 } : {}} transition={{ duration: 0.85, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="font-display font-bold text-white leading-tight"
              style={{ fontSize: 'clamp(2rem, 4.5vw, 4rem)', letterSpacing: '-0.025em' }}>
              Viajeros que ya
              <em className="italic" style={{ color: '#FCD34D' }}> lo vivieron</em>
            </motion.h2>
          </div>
        </div>

        {/* Main testimonial */}
        <AnimatePresence mode="wait" custom={dir}>
          <motion.div key={current} custom={dir}
            initial={{ opacity: 0, x: dir * 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -dir * 40 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="text-center mb-10">
            <div className="w-20 h-20 rounded-full overflow-hidden mx-auto mb-4"
              style={{ border: '3px solid rgba(252,211,77,0.4)', boxShadow: '0 0 0 6px rgba(252,211,77,0.08)' }}>
              <img src={r.avatar} alt={r.name} className="w-full h-full object-cover" loading="lazy" />
            </div>
            <div className="flex justify-center mb-3"><Stars count={r.stars} /></div>
            <p className="font-display font-bold text-lg lg:text-xl mb-4 italic" style={{ color: '#FCD34D' }}>
              "{r.highlight}"
            </p>
            <p className="font-body text-white/75 text-base leading-relaxed max-w-2xl mx-auto mb-5">{r.text}</p>
            <div>
              <p className="font-display font-semibold text-white text-base">{r.name} {r.flag}</p>
              <p className="font-body text-white/50 text-sm mt-0.5">{r.country} · {r.tour}</p>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Dots */}
        <div className="flex items-center justify-center gap-2 mb-10">
          {REVIEWS.map((_, i) => (
            <button key={i} onClick={() => navigate(i)}
              className="transition-all duration-300 rounded-full cursor-pointer"
              style={{ width: i === current ? '28px' : '8px', height: '8px', background: i === current ? '#FCD34D' : 'rgba(255,255,255,0.25)' }}
              aria-label={`Ir a reseña ${i + 1}`} />
          ))}
        </div>

        {/* Mini cards */}
        <div className="grid grid-cols-3 gap-3 mb-10">
          {[0, 1, 2].map((offset) => {
            const idx = (current + offset + 1) % REVIEWS.length
            const r2 = REVIEWS[idx]
            return (
              <motion.button key={r2.id} onClick={() => navigate(idx)} whileHover={{ scale: 1.02 }}
                className="p-3 rounded-2xl text-left cursor-pointer"
                style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)' }}>
                <div className="flex items-center gap-2 mb-1.5">
                  <div className="w-7 h-7 rounded-full overflow-hidden shrink-0">
                    <img src={r2.avatar} alt={r2.name} className="w-full h-full object-cover" loading="lazy" />
                  </div>
                  <div>
                    <p className="font-body font-semibold text-white text-[10px]">{r2.name.split(' ')[0]} {r2.flag}</p>
                    <Stars count={5} />
                  </div>
                </div>
                <p className="font-body text-white/45 text-[9px] line-clamp-2 leading-tight">{r2.highlight}</p>
              </motion.button>
            )
          })}
        </div>

        {/* TripAdvisor strip */}
        <motion.div initial={{ opacity: 0, y: 16 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.7, duration: 0.7 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 p-5 rounded-2xl"
          style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)' }}>
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full flex items-center justify-center" style={{ background: '#34E0A1' }}>
              <svg width="18" height="18" viewBox="0 0 40 40" fill="white">
                <circle cx="20" cy="20" r="18" fill="#34E0A1" />
                <path d="M20 10 C14 10 10 14 10 20 C10 26 14 30 20 30 C26 30 30 26 30 20 C30 14 26 10 20 10Z" fill="white"/>
                <circle cx="20" cy="20" r="5" fill="#34E0A1"/>
              </svg>
            </div>
            <div>
              <div className="flex items-center gap-1">
                {[1,2,3,4,5].map((s) => <svg key={s} width="11" height="11" viewBox="0 0 24 24" fill="#34E0A1"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" /></svg>)}
                <span className="font-display font-bold text-white text-sm ml-1">4.9 / 5</span>
              </div>
              <p className="font-body text-white/50 text-[10px]">Certificado de Excelencia TripAdvisor · 312 reseñas</p>
            </div>
          </div>
          <a href="https://tripadvisor.com" target="_blank" rel="noopener noreferrer"
            className="font-body font-semibold text-xs uppercase tracking-wider cursor-pointer"
            style={{ color: '#34E0A1', letterSpacing: '0.1em' }}>
            Ver en TripAdvisor →
          </a>
        </motion.div>
      </div>
    </section>
  )
}
