import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const GUIDES = [
  {
    name: 'Carlos Andrés Sierra',
    role: 'Tour Leader Senior',
    specialty: 'Sierra Nevada · Ciudad Perdida',
    langs: ['ES', 'EN', 'DE'],
    years: 11,
    trips: 420,
    img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=85&fit=crop&crop=face',
    bio: 'Biólogo de la Universidad del Magdalena. Ha liderado más de 420 expediciones a Ciudad Perdida y conoce cada comunidad Kogui del camino.',
    certif: ['Biólogo UN Magdalena', 'Guía ICANH Ciudad Perdida', 'Técnico en Primeros Auxilios'],
    color: '#1B4332',
  },
  {
    name: 'Valentina Ortega',
    role: 'Tour Leader & Traductora',
    specialty: 'Tayrona · Palomino · Minca',
    langs: ['ES', 'EN', 'FR'],
    years: 7,
    trips: 290,
    img: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&q=85&fit=crop&crop=face',
    bio: 'Ecóloga y fotógrafa de naturaleza. Especialista en ornitología del Caribe colombiano. Sus tours incluyen observación de más de 60 especies de aves.',
    certif: ['Ecóloga Universidad de los Andes', 'Guía Naturalista SENA', 'Fotógrafa de Naturaleza NatGeo'],
    color: '#0D9488',
  },
  {
    name: 'Diego Martínez Rueda',
    role: 'Guía de Montaña',
    specialty: 'Sierra Nevada · Trekking Avanzado',
    langs: ['ES', 'EN'],
    years: 9,
    trips: 195,
    img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&q=85&fit=crop&crop=face',
    bio: 'Montañista con ascensos en Sierra Nevada de Santa Marta y los Andes. Certificado en rescate en montaña y gestión de riesgos en entornos remotos.',
    certif: ['Guía de Montaña nivel II', 'Rescate Técnico en Altura', 'Primeros Auxilios Avanzado WFR'],
    color: '#D97706',
  },
  {
    name: 'Sofía Restrepo',
    role: 'Traductora Cultural Senior',
    specialty: 'Tours Culturales · Grupos VIP',
    langs: ['ES', 'EN', 'DE', 'IT'],
    years: 6,
    trips: 160,
    img: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&q=85&fit=crop&crop=face',
    bio: 'Antropóloga especialista en culturas Caribe. Traduce simultáneamente y contextualiza tradiciones indígenas para viajeros europeos con precisión cultural única.',
    certif: ['Antropóloga U. Nacional', 'Intérprete Certificada (4 idiomas)', 'Especialista en Turismo Cultural'],
    color: '#7C3AED',
  },
]

const LANG_COLORS = {
  ES: { bg: '#EDE9FE', text: '#7C3AED' },
  EN: { bg: '#DBEAFE', text: '#1D4ED8' },
  DE: { bg: '#FEF3C7', text: '#92400E' },
  FR: { bg: '#FCE7F3', text: '#9D174D' },
  IT: { bg: '#D1FAE5', text: '#065F46' },
}

export default function Team() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <section id="equipo" ref={ref} className="py-20 lg:py-28" style={{ background: '#FBF5E6' }}>
      <div className="divider-green mb-0" />
      <div className="max-w-7xl mx-auto px-5 lg:px-10">

        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div>
            <motion.div initial={{ opacity: 0, y: 16 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.7 }}
              className="flex items-center gap-3 mb-4">
              <div className="w-8 h-0.5 rounded-full" style={{ background: '#1B4332' }} />
              <span className="label-tag">Nuestro equipo</span>
            </motion.div>
            <div style={{ overflow: 'hidden' }}>
              <motion.h2 initial={{ y: '100%' }} animate={inView ? { y: 0 } : {}} transition={{ duration: 0.85, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                className="font-display font-bold text-tour-dark leading-none"
                style={{ fontSize: 'clamp(2.4rem, 5vw, 4.5rem)', letterSpacing: '-0.025em' }}>
                Guías & traductores
              </motion.h2>
            </div>
            <div style={{ overflow: 'hidden' }}>
              <motion.h2 initial={{ y: '100%' }} animate={inView ? { y: 0 } : {}} transition={{ duration: 0.85, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
                className="font-display font-bold italic text-primary leading-none"
                style={{ fontSize: 'clamp(2.4rem, 5vw, 4.5rem)', letterSpacing: '-0.025em' }}>
                de excepción.
              </motion.h2>
            </div>
          </div>
          <motion.p initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ delay: 0.4, duration: 0.7 }}
            className="font-body text-tour-gray text-sm leading-relaxed max-w-xs lg:text-right">
            Cada guía es local, certificado y apasionado. No contratan freelancers ocasionales — nuestro equipo son colegas de años.
          </motion.p>
        </div>

        {/* Team grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {GUIDES.map((guide, i) => (
            <motion.div
              key={guide.name}
              initial={{ opacity: 0, y: 28 }} animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2 + i * 0.1, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -4 }}
              className="bg-white rounded-2xl overflow-hidden transition-all duration-300"
              style={{ border: '1px solid rgba(27,67,50,0.07)', boxShadow: '0 2px 16px rgba(27,67,50,0.06)' }}>

              {/* Photo */}
              <div className="relative" style={{ aspectRatio: '4/3' }}>
                <img src={guide.img} alt={guide.name} loading="lazy"
                  className="w-full h-full object-cover" />
                <div className="absolute inset-0"
                  style={{ background: `linear-gradient(to top, ${guide.color}CC 0%, transparent 55%)` }} />

                {/* Language badges */}
                <div className="absolute bottom-3 left-3 flex gap-1 flex-wrap">
                  {guide.langs.map((l) => (
                    <span key={l} className="px-2 py-0.5 rounded-full font-body font-bold text-[9px] uppercase"
                      style={{ background: LANG_COLORS[l]?.bg, color: LANG_COLORS[l]?.text }}>
                      {l}
                    </span>
                  ))}
                </div>

                {/* Years badge */}
                <div className="absolute top-3 right-3 px-2.5 py-1 rounded-full font-body font-bold text-[10px] text-white"
                  style={{ background: 'rgba(0,0,0,0.45)', backdropFilter: 'blur(6px)' }}>
                  {guide.years} años
                </div>
              </div>

              {/* Info */}
              <div className="p-4">
                <p className="font-body text-[9px] font-semibold uppercase tracking-wider mb-0.5"
                  style={{ color: guide.color }}>
                  {guide.role}
                </p>
                <h3 className="font-display font-bold text-tour-dark text-base leading-tight mb-1">{guide.name}</h3>
                <p className="font-body text-tour-gray text-[11px] mb-3">{guide.specialty}</p>

                <p className="font-body text-tour-gray text-xs leading-relaxed mb-3 line-clamp-3">{guide.bio}</p>

                <div className="h-px mb-3" style={{ background: 'rgba(27,67,50,0.06)' }} />

                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-display font-bold text-primary text-base leading-none">{guide.trips}+</p>
                    <p className="font-body text-tour-gray text-[9px]">expediciones</p>
                  </div>
                  <ul className="flex flex-col gap-1">
                    {guide.certif.slice(0, 2).map((c) => (
                      <li key={c} className="flex items-center gap-1 font-body text-[9px]" style={{ color: '#52796F' }}>
                        <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke={guide.color} strokeWidth="3"><polyline points="20 6 9 17 4 12" /></svg>
                        {c}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
