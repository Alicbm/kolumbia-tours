import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const NAV = [
  { label: 'Tours', href: '#tours' },
  { label: 'Destinos', href: '#destinos' },
  { label: 'Equipo', href: '#equipo' },
  { label: 'Testimonios', href: '#testimonios' },
  { label: 'Contacto', href: '#contacto' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
      style={{
        background: scrolled ? 'rgba(251,245,230,0.95)' : 'transparent',
        backdropFilter: scrolled ? 'blur(16px)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(27,67,50,0.08)' : '1px solid transparent',
        boxShadow: scrolled ? '0 2px 20px rgba(27,67,50,0.06)' : 'none',
      }}>
      <div className="max-w-7xl mx-auto px-5 lg:px-10 flex items-center justify-between h-16 lg:h-18">

        {/* Logo */}
        <a href="#inicio" className="flex items-center gap-2.5 cursor-pointer">
          <div className="w-9 h-9 rounded-xl flex items-center justify-center"
            style={{ background: scrolled ? 'rgba(27,67,50,0.1)' : 'rgba(255,255,255,0.15)' }}>
            <svg width="20" height="20" viewBox="0 0 32 32" fill="none">
              <path d="M16 3 L4 28 L16 22 L28 28 Z" fill={scrolled ? '#1B4332' : '#fff'} opacity="0.9"/>
              <path d="M16 3 L16 22" stroke={scrolled ? '#D97706' : '#FCD34D'} strokeWidth="1.5" strokeLinecap="round"/>
              <circle cx="16" cy="3" r="2" fill={scrolled ? '#D97706' : '#FCD34D'}/>
            </svg>
          </div>
          <div>
            <p className="font-display font-bold text-base leading-tight"
              style={{ color: scrolled ? '#1B4332' : '#fff' }}>Kolumbia</p>
            <p className="font-body text-[9px] uppercase tracking-[0.15em] leading-none"
              style={{ color: scrolled ? '#52796F' : 'rgba(255,255,255,0.7)' }}>Tours & Adventures</p>
          </div>
        </a>

        {/* Desktop nav */}
        <nav className="hidden lg:flex items-center gap-8">
          {NAV.map((l) => (
            <a key={l.label} href={l.href}
              className="font-body font-medium text-sm transition-colors duration-200 cursor-pointer"
              style={{ color: scrolled ? '#52796F' : 'rgba(255,255,255,0.85)' }}
              onMouseEnter={e => e.target.style.color = scrolled ? '#1B4332' : '#fff'}
              onMouseLeave={e => e.target.style.color = scrolled ? '#52796F' : 'rgba(255,255,255,0.85)'}>
              {l.label}
            </a>
          ))}
        </nav>

        {/* CTA + hamburger */}
        <div className="flex items-center gap-3">
          <a href="#tours" className="hidden lg:inline-flex items-center gap-2 px-5 py-2.5 rounded-full font-body font-semibold text-sm cursor-pointer transition-all duration-200"
            style={{
              background: scrolled ? '#1B4332' : 'rgba(255,255,255,0.15)',
              color: '#fff',
              border: scrolled ? 'none' : '1px solid rgba(255,255,255,0.35)',
            }}>
            Reservar Tour
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </a>
          <button onClick={() => setOpen(!open)}
            className="lg:hidden w-10 h-10 rounded-xl flex items-center justify-center cursor-pointer"
            style={{ background: scrolled ? 'rgba(27,67,50,0.08)' : 'rgba(255,255,255,0.15)' }}
            aria-label="Menú">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={scrolled ? '#1B4332' : '#fff'} strokeWidth="2">
              {open ? <><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></>
                : <><line x1="3" y1="6" x2="21" y2="6" /><line x1="3" y1="12" x2="21" y2="12" /><line x1="3" y1="18" x2="21" y2="18" /></>}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden px-5 pb-5 pt-2"
            style={{ background: 'rgba(251,245,230,0.98)', backdropFilter: 'blur(20px)' }}>
            {NAV.map((l) => (
              <a key={l.label} href={l.href} onClick={() => setOpen(false)}
                className="block py-3 font-body font-medium text-base border-b cursor-pointer"
                style={{ color: '#1B4332', borderColor: 'rgba(27,67,50,0.08)' }}>
                {l.label}
              </a>
            ))}
            <a href="#tours" onClick={() => setOpen(false)} className="btn-primary mt-4 justify-center w-full">
              Reservar Tour
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
