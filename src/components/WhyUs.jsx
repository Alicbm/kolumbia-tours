import { useRef, useEffect } from 'react'
import { motion, useInView, useMotionValue, animate } from 'framer-motion'

const PILLARS = [
  {
    icon: <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></svg>,
    title: 'Guías Certificados',
    desc: 'Todos nuestros guías tienen certificación SENA en ecoturismo y son biólogos o antropólogos con años en campo.',
    color: '#1B4332',
    bg: '#D1FAE5',
  },
  {
    icon: <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="12" cy="12" r="10" /><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" /></svg>,
    title: 'Grupos Reducidos',
    desc: 'Máximo 12 personas por tour. Garantizamos atención personalizada y mínimo impacto ambiental en cada salida.',
    color: '#0D9488',
    bg: '#CCFBF1',
  },
  {
    icon: <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" /></svg>,
    title: 'Bilingüe & Multicultural',
    desc: 'Operamos en español, inglés y alemán. Nuestros traductores son expertos en vocabulario cultural y naturalista.',
    color: '#D97706',
    bg: '#FEF3C7',
  },
  {
    icon: <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" /><polyline points="9 22 9 12 15 12 15 22" /></svg>,
    title: 'Operador Local',
    desc: 'Con base en Santa Marta desde 2012. Conocemos cada sendero, cada comunidad indígena y cada secreto de la región.',
    color: '#7C3AED',
    bg: '#EDE9FE',
  },
]

const COUNTERS = [
  { end: 3800, suffix: '+', label: 'Viajeros satisfechos' },
  { end: 12, suffix: ' años', label: 'Operando en la región' },
  { end: 28, suffix: '', label: 'Tours disponibles' },
  { end: 4.9, suffix: '★', label: 'En TripAdvisor', decimals: 1 },
]

function AnimatedNumber({ end, suffix, label, decimals = 0 }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })
  const mv = useMotionValue(0)
  const displayRef = useRef(null)

  useEffect(() => {
    if (!inView) return
    const ctrl = animate(mv, end, {
      duration: 1.8,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => {
        if (displayRef.current)
          displayRef.current.textContent = decimals > 0 ? v.toFixed(decimals) + suffix : Math.round(v) + suffix
      },
    })
    return () => ctrl.stop()
  }, [inView, end, suffix, decimals, mv])

  return (
    <div ref={ref} className="text-center lg:text-left">
      <p ref={displayRef} className="font-display font-bold text-white leading-none"
        style={{ fontSize: 'clamp(2rem, 4vw, 3.2rem)' }}>0{suffix}</p>
      <p className="font-body text-white/60 text-sm mt-1">{label}</p>
    </div>
  )
}

export default function WhyUs() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <section id="nosotros" ref={ref} className="relative overflow-hidden">

      {/* Top section — pillars on cream */}
      <div className="relative py-20 lg:py-24" style={{ background: '#F5F0E8' }}>
        <div className="divider-green absolute top-0 left-0 right-0" />
        <div className="noise-tour absolute inset-0 pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-5 lg:px-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div>
              <motion.div initial={{ opacity: 0, y: 16 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.7 }}
                className="flex items-center gap-3 mb-4">
                <div className="w-8 h-0.5 rounded-full" style={{ background: '#1B4332' }} />
                <span className="label-tag">Por qué elegirnos</span>
              </motion.div>
              <div style={{ overflow: 'hidden' }}>
                <motion.h2 initial={{ y: '100%' }} animate={inView ? { y: 0 } : {}} transition={{ duration: 0.85, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                  className="font-display font-bold text-tour-dark leading-none"
                  style={{ fontSize: 'clamp(2.4rem, 5vw, 4.5rem)', letterSpacing: '-0.025em' }}>
                  La diferencia
                </motion.h2>
              </div>
              <div style={{ overflow: 'hidden' }}>
                <motion.h2 initial={{ y: '100%' }} animate={inView ? { y: 0 } : {}} transition={{ duration: 0.85, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
                  className="font-display font-bold italic text-primary leading-none"
                  style={{ fontSize: 'clamp(2.4rem, 5vw, 4.5rem)', letterSpacing: '-0.025em' }}>
                  Kolumbia
                </motion.h2>
              </div>
            </div>
            <motion.p initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ delay: 0.4, duration: 0.7 }}
              className="font-body text-tour-gray text-sm leading-relaxed max-w-sm">
              No somos un operador masivo. Somos un equipo local apasionado por mostrar la Colombia que los turistas nunca ven en los catálogos.
            </motion.p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {PILLARS.map((p, i) => (
              <motion.div key={p.title}
                initial={{ opacity: 0, y: 28 }} animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.2 + i * 0.1, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -4, boxShadow: '0 12px 40px rgba(27,67,50,0.12)' }}
                className="p-6 rounded-2xl bg-white transition-all duration-300"
                style={{ border: '1px solid rgba(27,67,50,0.07)', boxShadow: '0 2px 16px rgba(27,67,50,0.06)' }}>
                <div className="w-14 h-14 rounded-2xl flex items-center justify-center mb-4"
                  style={{ background: p.bg, color: p.color }}>
                  {p.icon}
                </div>
                <h3 className="font-display font-bold text-tour-dark text-base leading-tight mb-2">{p.title}</h3>
                <p className="font-body text-tour-gray text-sm leading-relaxed">{p.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom section — counters on dark green */}
      <div className="relative py-16 lg:py-20" style={{ background: '#1B4332' }}>
        <div className="noise-tour absolute inset-0 pointer-events-none" />
        <div className="absolute inset-0 pointer-events-none"
          style={{ backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.03) 1px, transparent 1px)', backgroundSize: '28px 28px' }} />

        <div className="relative max-w-7xl mx-auto px-5 lg:px-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {COUNTERS.map((c, i) => (
              <motion.div key={c.label}
                initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.5 + i * 0.1, duration: 0.7 }}>
                <AnimatedNumber {...c} />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
