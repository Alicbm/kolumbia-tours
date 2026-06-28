import { useRef } from 'react'
import { motion, useInView, useScroll, useTransform } from 'framer-motion'
import bgImage from '../images/reserva_bg.jpg'

export default function CTA() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '20%'])
  const textY = useTransform(scrollYProgress, [0, 0.45], [60, 0])
  const textOpacity = useTransform(scrollYProgress, [0, 0.38], [0, 1])
  const headY = useTransform(scrollYProgress, [0.03, 0.48], [80, 0])
  const headOpacity = useTransform(scrollYProgress, [0.03, 0.4], [0, 1])
  const paraY = useTransform(scrollYProgress, [0.06, 0.52], [50, 0])
  const paraOpacity = useTransform(scrollYProgress, [0.06, 0.44], [0, 1])

  return (
    <section id="contacto" ref={ref} className="relative overflow-hidden" style={{ minHeight: '600px' }}>

      {/* ── Background photo ── */}
      <motion.div className="absolute inset-0 z-0" style={{ y: bgY }}>
        <img
          src={bgImage}
          alt="Playa Palomino, Colombia"
          loading="lazy"
          className="w-full h-full object-cover scale-110"
          style={{ objectPosition: 'center 55%' }}
        />
      </motion.div>

      {/* ── Overlay system: shows photo, darkens for legibility ── */}
      {/* Base green tint — brand color, keeps nature palette */}
      <div className="absolute inset-0 z-10 pointer-events-none"
        style={{ background: 'rgba(13,43,33,0.42)' }} />
      {/* Vignette — heavier at top + bottom edges, transparent in center */}
      <div className="absolute inset-0 z-10 pointer-events-none"
        style={{ background: 'linear-gradient(to bottom, rgba(0,0,0,0.45) 0%, rgba(0,0,0,0.0) 30%, rgba(0,0,0,0.0) 65%, rgba(0,0,0,0.55) 100%)' }} />
      {/* Left-side darkening for text on smaller screens */}
      <div className="absolute inset-0 z-10 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse 70% 60% at 50% 55%, rgba(0,0,0,0.28) 0%, transparent 100%)' }} />
      <div className="noise-tour absolute inset-0 z-10 pointer-events-none" />

      {/* ── Content ── */}
      <div className="relative z-20 max-w-4xl mx-auto px-5 lg:px-10 py-28 lg:py-36 text-center">

        <motion.div style={{ y: textY, opacity: textOpacity }}
          className="inline-flex items-center gap-3 mb-6">
          <div className="w-7 h-px rounded-full" style={{ background: 'rgba(252,211,77,0.6)' }} />
          <span className="font-body font-semibold text-[10px] text-white/80 uppercase tracking-[0.22em]">
            Reservas sin compromiso
          </span>
          <div className="w-7 h-px rounded-full" style={{ background: 'rgba(252,211,77,0.6)' }} />
        </motion.div>

        <motion.h2
          className="font-display font-bold text-white leading-none mb-6"
          style={{
            fontSize: 'clamp(2.8rem, 7vw, 6.8rem)',
            letterSpacing: '-0.028em',
            lineHeight: 1.0,
            y: headY,
            opacity: headOpacity,
            textShadow: '0 6px 32px rgba(0,0,0,0.55)',
          }}>
          Tu próxima aventura<br />
          <em className="italic" style={{ color: '#FCD34D', textShadow: '0 6px 32px rgba(0,0,0,0.4)' }}>
            comienza aquí.
          </em>
        </motion.h2>

        <motion.p style={{ y: paraY, opacity: paraOpacity }}
          className="font-body text-white/85 text-base lg:text-lg leading-relaxed max-w-md mx-auto mb-10"
          style={{ y: paraOpacity, opacity: paraOpacity, textShadow: '0 2px 12px rgba(0,0,0,0.5)' }}>
          Respuesta garantizada en menos de 2 horas. Sin depósito previo. Sin letra pequeña.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.5, duration: 0.7 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-10">

          <motion.a
            href="https://wa.me/573172823206?text=Hola!%20Quiero%20reservar%20un%20tour.%20%C2%BFCu%C3%A1les%20fechas%20tienen%20disponibles?"
            target="_blank" rel="noopener noreferrer"
            whileHover={{ scale: 1.05, boxShadow: '0 12px 40px rgba(37,211,102,0.45)' }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center gap-3 px-8 py-4 rounded-full font-body font-semibold text-sm cursor-pointer"
            style={{ background: '#25D366', color: '#fff', boxShadow: '0 8px 30px rgba(37,211,102,0.35)' }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347zM12 0C5.373 0 0 5.373 0 12c0 2.12.553 4.107 1.52 5.83L0 24l6.335-1.52A11.95 11.95 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.814 9.814 0 0 1-5.007-1.364l-.36-.213-3.726.977.997-3.645-.234-.375A9.81 9.81 0 0 1 2.182 12c0-5.42 4.398-9.818 9.818-9.818 5.42 0 9.818 4.398 9.818 9.818 0 5.42-4.398 9.818-9.818 9.818z" />
            </svg>
            Reservar por WhatsApp
          </motion.a>

          <motion.a href="mailto:alicbarandicamejia@gmail.com"
            whileHover={{ scale: 1.03, background: 'rgba(255,255,255,0.12)' }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center gap-2.5 px-8 py-4 rounded-full font-body font-semibold text-sm text-white cursor-pointer transition-all duration-200"
            style={{ border: '1.5px solid rgba(255,255,255,0.4)', backdropFilter: 'blur(8px)' }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
              <polyline points="22,6 12,13 2,6" />
            </svg>
            Enviar correo
          </motion.a>
        </motion.div>

        {/* Reassurance badges */}
        <motion.div
          initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ delay: 0.8, duration: 0.7 }}
          className="flex flex-wrap items-center justify-center gap-4">
          {['Respuesta en 2 horas', 'Sin depósito previo', 'Cancela hasta 48h antes', 'Grupos desde 1 persona'].map((b) => (
            <div key={b} className="flex items-center gap-2 px-3 py-1.5 rounded-full"
              style={{ background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.15)', backdropFilter: 'blur(6px)' }}>
              <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="#FCD34D" strokeWidth="2.5">
                <polyline points="20 6 9 17 4 12" />
              </svg>
              <span className="font-body text-white/80 text-[11px]">{b}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
