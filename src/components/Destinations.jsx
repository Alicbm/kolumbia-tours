import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import ciudadPerdida from '../images/ciudad_perdida.jpg'
import parque_tayrona from '../images/parque_tayrona.jpg'
import sierra_nevada from '../images/sierra_nevada.jpg'
import palomino from '../images/palomino.jpg'
import minca from '../images/minca.jpg'
import cartagena from '../images/cartagena.jpg'

const DESTINATIONS = [
  {
    name: 'Sierra Nevada',
    sub: 'Santa Marta · Colombia',
    img: sierra_nevada,
    tag: 'Trekking & Naturaleza',
    color: '#1B4332',
    size: 'large',
    tours: 8,
    desc: 'La montaña costera más alta del mundo. Ecosistemas únicos desde el mar Caribe hasta nieves perpetuas.',
  },
  {
    name: 'Parque Tayrona',
    sub: 'Magdalena · Colombia',
    img: parque_tayrona,
    tag: 'Playa & Selva',
    color: '#0D9488',
    size: 'medium',
    tours: 5,
    desc: 'Donde la selva tropical se encuentra con el Caribe. Arrecifes, fauna silvestre y playas vírgenes.',
  },
  {
    name: 'Ciudad Perdida',
    sub: 'Sierra Nevada · Colombia',
    img: ciudadPerdida,
    tag: 'Arqueología & Cultura',
    color: '#D97706',
    size: 'medium',
    tours: 3,
    desc: '650 años más antigua que Machu Picchu. Joya arqueológica y espiritual de la civilización Tairona.',
  },
  {
    name: 'Palomino',
    sub: 'La Guajira · Colombia',
    img: palomino,
    tag: 'Aventura & Río',
    color: '#7C3AED',
    size: 'small',
    tours: 4,
    desc: 'Tubing en el río, caballos en la playa, surf y comunidades indígenas Kogui.',
  },
  {
    name: 'Minca',
    sub: 'Sierra Nevada · Colombia',
    img: minca,
    tag: 'Ecoturismo & Café',
    color: '#059669',
    size: 'small',
    tours: 6,
    desc: 'Pueblo de montaña a 660 msnm. Cascadas, observación de aves y fincas de café de especialidad.',
  },
]

export default function Destinations() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <section id="destinos" ref={ref} className="py-20 lg:py-28" style={{ background: '#FBF5E6' }}>
      <div className="divider-green mb-0" />
      <div className="max-w-7xl mx-auto px-5 lg:px-10">

        {/* Header */}
        <div className="mb-12">
          <motion.div initial={{ opacity: 0, y: 16 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.7 }}
            className="flex items-center gap-3 mb-4">
            <div className="w-8 h-0.5 rounded-full" style={{ background: '#1B4332' }} />
            <span className="label-tag">Nuestros destinos</span>
          </motion.div>
          <div style={{ overflow: 'hidden' }}>
            <motion.h2 initial={{ y: '100%' }} animate={inView ? { y: 0 } : {}} transition={{ duration: 0.85, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="font-display font-bold text-tour-dark leading-none"
              style={{ fontSize: 'clamp(2.4rem, 5vw, 4.5rem)', letterSpacing: '-0.025em' }}>
              Colombia, destino
            </motion.h2>
          </div>
          <div style={{ overflow: 'hidden' }}>
            <motion.h2 initial={{ y: '100%' }} animate={inView ? { y: 0 } : {}} transition={{ duration: 0.85, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="font-display font-bold italic text-primary leading-none"
              style={{ fontSize: 'clamp(2.4rem, 5vw, 4.5rem)', letterSpacing: '-0.025em' }}>
              a otro nivel.
            </motion.h2>
          </div>
        </div>

        {/* Mosaic grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 auto-rows-[200px] lg:auto-rows-[220px]">

          {/* Large card — Sierra Nevada */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }} animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: 0.2, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 lg:row-span-2 relative rounded-2xl overflow-hidden group cursor-pointer">
            <img src={DESTINATIONS[0].img} alt={DESTINATIONS[0].name}
              loading="lazy" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
            <div className="absolute inset-0 transition-opacity duration-300"
              style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.72) 0%, rgba(0,0,0,0.2) 60%, transparent 100%)' }} />
            <div className="absolute bottom-5 left-5 right-5">
              <span className="inline-block px-2.5 py-1 rounded-full text-[9px] font-body font-semibold uppercase tracking-wider text-white mb-2"
                style={{ background: DESTINATIONS[0].color }}>
                {DESTINATIONS[0].tag} · {DESTINATIONS[0].tours} tours
              </span>
              <h3 className="font-display font-bold text-white text-2xl leading-tight">{DESTINATIONS[0].name}</h3>
              <p className="font-body text-white/65 text-xs mt-1">{DESTINATIONS[0].desc}</p>
            </div>
          </motion.div>

          {/* Tayrona */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }} animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: 0.3, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-4 relative rounded-2xl overflow-hidden group cursor-pointer">
            <img src={DESTINATIONS[1].img} alt={DESTINATIONS[1].name}
              loading="lazy" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
            <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.68) 0%, transparent 60%)' }} />
            <div className="absolute bottom-4 left-4 right-4">
              <span className="inline-block px-2 py-0.5 rounded-full text-[9px] font-body font-semibold uppercase tracking-wider text-white mb-1.5"
                style={{ background: DESTINATIONS[1].color }}>
                {DESTINATIONS[1].tag} · {DESTINATIONS[1].tours} tours
              </span>
              <h3 className="font-display font-bold text-white text-xl leading-tight">{DESTINATIONS[1].name}</h3>
            </div>
          </motion.div>

          {/* Ciudad Perdida */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }} animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: 0.35, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-3 relative rounded-2xl overflow-hidden group cursor-pointer">
            <img src={DESTINATIONS[2].img} alt={DESTINATIONS[2].name}
              loading="lazy" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
            <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.72) 0%, transparent 60%)' }} />
            <div className="absolute bottom-4 left-4 right-4">
              <span className="inline-block px-2 py-0.5 rounded-full text-[9px] font-body font-semibold uppercase tracking-wider text-white mb-1.5"
                style={{ background: DESTINATIONS[2].color }}>
                {DESTINATIONS[2].tag} · {DESTINATIONS[2].tours} tours
              </span>
              <h3 className="font-display font-bold text-white text-lg leading-tight">{DESTINATIONS[2].name}</h3>
            </div>
          </motion.div>

          {/* Palomino */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }} animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: 0.4, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-4 relative rounded-2xl overflow-hidden group cursor-pointer">
            <img src={DESTINATIONS[3].img} alt={DESTINATIONS[3].name}
              loading="lazy" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
            <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.68) 0%, transparent 60%)' }} />
            <div className="absolute bottom-4 left-4 right-4">
              <span className="inline-block px-2 py-0.5 rounded-full text-[9px] font-body font-semibold uppercase tracking-wider text-white mb-1.5"
                style={{ background: DESTINATIONS[3].color }}>
                {DESTINATIONS[3].tag} · {DESTINATIONS[3].tours} tours
              </span>
              <h3 className="font-display font-bold text-white text-xl leading-tight">{DESTINATIONS[3].name}</h3>
            </div>
          </motion.div>

          {/* Minca */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }} animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: 0.45, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-3 relative rounded-2xl overflow-hidden group cursor-pointer">
            <img src={DESTINATIONS[4].img} alt={DESTINATIONS[4].name}
              loading="lazy" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
            <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.68) 0%, transparent 60%)' }} />
            <div className="absolute bottom-4 left-4 right-4">
              <span className="inline-block px-2 py-0.5 rounded-full text-[9px] font-body font-semibold uppercase tracking-wider text-white mb-1.5"
                style={{ background: DESTINATIONS[4].color }}>
                {DESTINATIONS[4].tag} · {DESTINATIONS[4].tours} tours
              </span>
              <h3 className="font-display font-bold text-white text-lg leading-tight">{DESTINATIONS[4].name}</h3>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
