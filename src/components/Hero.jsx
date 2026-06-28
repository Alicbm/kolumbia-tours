import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import heroBG from '../images/hero_bg.jpg'
import ciudadPerdida from '../images/ciudad_perdida.jpg'

const stats = [
  { value: '3.800+', label: 'Viajeros', sub: 'satisfechos' },
  { value: '12', label: 'Años', sub: 'de experiencia' },
  { value: '28', label: 'Tours', sub: 'disponibles' },
  { value: '4.9★', label: 'Calificación', sub: 'TripAdvisor' },
]

const HEADLINE = ['Descubre', 'Colombia', 'a tu ritmo.']

/* Floating card — oscillates vertically on a loop */
function FloatCard({ delay = 0, amplitude = 10, duration = 4.5, children, className = '', style = {} }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.88, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: [0, -amplitude, 0] }}
      transition={{
        opacity: { duration: 0.6, delay },
        scale: { duration: 0.6, delay },
        y: { repeat: Infinity, duration, ease: 'easeInOut', delay: delay + 0.6 },
      }}
      className={className}
      style={style}>
      {children}
    </motion.div>
  )
}

export default function Hero() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '22%'])
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '12%'])

  return (
    <section id="inicio" ref={ref} className="relative h-dvh overflow-hidden flex flex-col">

      {/* ── Background photo ── */}
      <motion.div className="absolute inset-0 z-0" style={{ y: bgY }}>
        <img
          src={heroBG}
          alt="Sierra Nevada de Santa Marta"
          className="w-full h-full object-cover scale-110"
          style={{ objectPosition: 'center 40%' }}
        />
      </motion.div>

      {/* ── Gradient — heavy left, light right so photo shows through ── */}
      <div className="absolute inset-0 z-10 pointer-events-none"
        style={{ background: 'linear-gradient(105deg, rgba(13,27,20,0.92) 0%, rgba(13,27,20,0.75) 45%, rgba(13,27,20,0.25) 75%, rgba(13,27,20,0.1) 100%)' }} />
      {/* Bottom fade for stats readability */}
      <div className="absolute inset-0 z-10 pointer-events-none"
        style={{ background: 'linear-gradient(to top, rgba(13,27,20,0.9) 0%, transparent 35%)' }} />
      <div className="noise-tour absolute inset-0 z-10 pointer-events-none" />

      {/* ── Floating decorative elements (right side) ── */}

      {/* Card 1 — TripAdvisor rating (top-right) */}
      <FloatCard delay={1.4} amplitude={9} duration={5}
        className="absolute hidden lg:flex items-center gap-3 z-20"
        style={{
          top: '18%', right: '8%',
          background: 'rgba(255,255,255,0.12)',
          border: '1px solid rgba(255,255,255,0.22)',
          backdropFilter: 'blur(20px)',
          borderRadius: '16px',
          padding: '12px 16px',
          boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
        }}>
        <div className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0" style={{ background: '#34E0A1' }}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="white">
            <circle cx="12" cy="12" r="9" fill="white"/>
            <path d="M12 7C9.24 7 7 9.24 7 12s2.24 5 5 5 5-2.24 5-5-2.24-5-5-5zm0 7.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5z" fill="#34E0A1"/>
          </svg>
        </div>
        <div>
          <div className="flex items-center gap-1 mb-0.5">
            {[1,2,3,4,5].map((s) => (
              <svg key={s} width="10" height="10" viewBox="0 0 24 24" fill="#D97706">
                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
              </svg>
            ))}
            <span className="font-display font-bold text-white text-sm ml-1">4.9</span>
          </div>
          <p className="font-body text-white/65 text-[10px] leading-none">Certificado TripAdvisor · 312 reseñas</p>
        </div>
      </FloatCard>

      {/* Card 2 — Featured tour card (center-right) */}
      <FloatCard delay={1.6} amplitude={7} duration={6}
        className="absolute hidden lg:block z-20 overflow-hidden"
        style={{
          top: '36%', right: '5.5%',
          width: '200px',
          borderRadius: '20px',
          boxShadow: '0 24px 70px rgba(0,0,0,0.4)',
          border: '1px solid rgba(255,255,255,0.18)',
        }}>
        {/* Mini tour photo */}
        <div style={{ height: '110px', overflow: 'hidden', position: 'relative' }}>
          <img
            src={ciudadPerdida}
            alt="Ciudad Perdida"
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.5) 0%, transparent 60%)' }} />
          <span style={{
            position: 'absolute', bottom: '8px', left: '8px',
            background: '#D97706', color: '#fff',
            fontSize: '9px', fontFamily: 'DM Sans, sans-serif', fontWeight: 600,
            padding: '2px 8px', borderRadius: '99px', textTransform: 'uppercase', letterSpacing: '0.08em',
          }}>Arqueología</span>
        </div>
        {/* Info */}
        <div style={{
          padding: '12px',
          background: 'rgba(255,255,255,0.13)',
          backdropFilter: 'blur(20px)',
        }}>
          <p style={{ fontFamily: 'Playfair Display, serif', fontWeight: 700, color: '#fff', fontSize: '13px', lineHeight: 1.2, marginBottom: '4px' }}>
            Ciudad Perdida
          </p>
          <p style={{ fontFamily: 'DM Sans, sans-serif', color: 'rgba(255,255,255,0.6)', fontSize: '10px', marginBottom: '8px' }}>
            4 días · Grupos ≤ 12
          </p>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <span style={{ fontFamily: 'DM Sans, sans-serif', color: '#FCD34D', fontWeight: 700, fontSize: '13px' }}>
              Desde $280
            </span>
            <span style={{ fontFamily: 'DM Sans, sans-serif', color: 'rgba(255,255,255,0.4)', fontSize: '9px' }}>USD / persona</span>
          </div>
        </div>
      </FloatCard>

      {/* Card 3 — Guide avatars pill (lower right) */}
      <FloatCard delay={1.8} amplitude={6} duration={5.5}
        className="absolute hidden lg:flex items-center gap-3 z-20"
        style={{
          bottom: '22%', right: '7%',
          background: 'rgba(27,67,50,0.55)',
          border: '1px solid rgba(255,255,255,0.18)',
          backdropFilter: 'blur(20px)',
          borderRadius: '99px',
          padding: '8px 14px 8px 8px',
          boxShadow: '0 16px 48px rgba(0,0,0,0.3)',
        }}>
        {/* Avatar cluster */}
        <div className="flex">
          {[
            'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=60&q=80&fit=crop&crop=face',
            'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=60&q=80&fit=crop&crop=face',
            'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=60&q=80&fit=crop&crop=face',
          ].map((src, i) => (
            <div key={i}
              style={{
                width: '28px', height: '28px', borderRadius: '50%',
                border: '2px solid rgba(27,67,50,0.8)',
                marginLeft: i === 0 ? 0 : '-8px',
                overflow: 'hidden', flexShrink: 0,
              }}>
              <img src={src} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </div>
          ))}
        </div>
        <div>
          <p style={{ fontFamily: 'DM Sans, sans-serif', fontWeight: 600, color: '#fff', fontSize: '11px', lineHeight: 1.2 }}>
            Guías certificados
          </p>
          <p style={{ fontFamily: 'DM Sans, sans-serif', color: 'rgba(255,255,255,0.55)', fontSize: '9px' }}>
            Locales · Bilingües
          </p>
        </div>
      </FloatCard>

      {/* Card 4 — Small eco badge (top area right of center) */}
      <FloatCard delay={2.0} amplitude={11} duration={4}
        className="absolute hidden xl:flex items-center gap-2 z-20"
        style={{
          top: '28%', right: '28%',
          background: 'rgba(13,148,136,0.25)',
          border: '1px solid rgba(94,234,212,0.35)',
          backdropFilter: 'blur(12px)',
          borderRadius: '99px',
          padding: '6px 12px',
        }}>
        <div className="w-5 h-5 rounded-full flex items-center justify-center" style={{ background: 'rgba(94,234,212,0.3)' }}>
          <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#5EEAD4" strokeWidth="2">
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
          </svg>
        </div>
        <span style={{ fontFamily: 'DM Sans, sans-serif', fontWeight: 600, color: '#A7F3D0', fontSize: '10px' }}>
          Operador #1 Santa Marta
        </span>
      </FloatCard>

      {/* ── Text content (left-bottom) ── */}
      <motion.div
        style={{ y: textY }}
        className="relative z-20 flex-1 min-h-0 max-w-7xl mx-auto w-full px-5 lg:px-10 flex flex-col justify-end pb-10">

        {/* Headline — clip reveal */}
        <div className="mb-5">
          {HEADLINE.map((line, i) => (
            <div key={i} style={{ overflow: 'hidden' }}>
              <motion.h1
                initial={{ y: '105%' }}
                animate={{ y: 0 }}
                transition={{ duration: 0.9, delay: 0.4 + i * 0.12, ease: [0.22, 1, 0.36, 1] }}
                className="font-display font-bold text-white leading-none block"
                style={{
                  fontSize: 'clamp(3rem, 6.5vw, 7rem)',
                  letterSpacing: '-0.03em',
                  lineHeight: 1.0,
                  fontStyle: i === 1 ? 'italic' : 'normal',
                  color: i === 1 ? '#FCD34D' : '#fff',
                  textShadow: '0 4px 24px rgba(0,0,0,0.4)',
                }}>
                {line}
              </motion.h1>
            </div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.85 }}
          className="font-body text-white/75 text-base lg:text-lg leading-relaxed mb-6"
          style={{ maxWidth: '480px', textShadow: '0 2px 12px rgba(0,0,0,0.5)' }}>
          Tours de naturaleza, aventura y cultura en Sierra Nevada, Tayrona y Ciudad Perdida. Guías bilingües, grupos pequeños, experiencias auténticas.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 1.0 }}
          className="flex flex-wrap gap-3">
          <a href="#tours" className="btn-gold">
            Explorar Tours
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </a>
          <a href="#destinos" className="btn-outline-white">Ver Destinos</a>
        </motion.div>
      </motion.div>

      {/* ── Stats strip ── */}
      <motion.div
        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 1.2 }}
        className="relative z-20 w-full shrink-0"
        style={{ background: 'rgba(13,27,20,0.85)', backdropFilter: 'blur(16px)', borderTop: '1px solid rgba(255,255,255,0.08)' }}>
        <div className="max-w-7xl mx-auto px-5 lg:px-10">
          <div className="flex items-stretch divide-x py-3"
            style={{ borderColor: 'rgba(255,255,255,0.08)' }}>
            {stats.map((s) => (
              <div key={s.label} className="flex-1 px-4 lg:px-8 flex flex-col items-center lg:items-start">
                <p className="font-display font-bold text-white leading-none"
                  style={{ fontSize: 'clamp(1.1rem, 2vw, 1.6rem)' }}>{s.value}</p>
                <p className="font-body font-semibold text-white/60 text-xs uppercase tracking-wider mt-0.5">{s.label}</p>
                <p className="font-body text-white/35 text-[10px] hidden lg:block">{s.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  )
}
