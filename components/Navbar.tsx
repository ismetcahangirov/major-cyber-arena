'use client'
import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { Menu, X, Zap } from 'lucide-react'

const links = [
  { label: 'Arena', href: '#arena' },
  { label: 'Games', href: '#games' },
  { label: 'VIP', href: '#vip' },
  { label: 'Prices', href: '#pricing' },
  { label: 'Locate', href: '#location' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handler, { passive: true })
    return () => window.removeEventListener('scroll', handler)
  }, [])

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="fixed top-0 left-0 right-0 z-50 w-full mx-auto px-6"
        style={{
          backdropFilter: scrolled ? 'blur(20px) saturate(180%)' : 'none',
          background: scrolled
            ? 'linear-gradient(90deg, rgba(9,9,14,0.96) 0%, rgba(17,17,27,0.92) 100%)'
            : 'transparent',
          borderBottom: scrolled ? '1px solid rgba(194,0,255,0.15)' : '1px solid transparent',
          transition: 'all 0.3s ease',
        }}
      >
        {/* Nav daxilində 'relative' istifadə edirik ki, daxili elementləri mərkəzləyə bilək */}
        <nav className="w-full max-w-7xl mx-auto h-16 flex items-center justify-between relative container">

          {/* Logo - z-10 veririk ki, mərkəzdəki linklərin altında qalmasın */}
          <a href="#" className="flex items-center gap-2.5 group z-10" aria-label="Major Cyber Arena">
            <div
              className="w-9 h-9 rounded-full flex items-center justify-center relative"
              style={{
                background: 'linear-gradient(135deg, #C200FF, #00D4FF)',
                boxShadow: '0 0 16px rgba(194,0,255,0.5)',
              }}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <path d="M12 2C9.5 2 7 3.5 5.5 5.5C4 4 3 4.5 2.5 5.5C2 6.5 2.5 8 3.5 9C2.5 10.5 2 12.5 2 14C2 18.5 5.5 22 12 22C18.5 22 22 18.5 22 14C22 12.5 21.5 10.5 20.5 9C21.5 8 22 6.5 21.5 5.5C21 4.5 20 4 18.5 5.5C17 3.5 14.5 2 12 2Z" fill="white" fillOpacity="0.95" />
                <circle cx="9" cy="13" r="1.5" fill="#C200FF" />
                <circle cx="15" cy="13" r="1.5" fill="#C200FF" />
                <path d="M10 16.5C10.5 17.2 11.2 17.5 12 17.5C12.8 17.5 13.5 17.2 14 16.5" stroke="#09090E" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            </div>
            <div className="hidden sm:block">
              <span
                className="text-sm font-bold tracking-widest block leading-none"
                style={{ fontFamily: 'var(--font-heading)', color: '#C200FF' }}
              >
                MAJOR
              </span>
              <span
                className="text-[10px] tracking-[0.25em] text-white/60 block leading-none"
                style={{ fontFamily: 'var(--font-nav)' }}
              >
                CYBER ARENA
              </span>
            </div>
          </a>

          {/* Desktop Links - TAM RİYAZİ MƏRKƏZƏ GƏTİRMƏK ÜÇÜN */}
          <ul className="hidden md:flex items-center gap-8 absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="nav-link text-sm text-white/60 hover:text-white transition-colors duration-200 relative group"
                >
                  {link.label}
                  <span
                    className="absolute -bottom-1 left-0 w-0 h-px group-hover:w-full transition-all duration-300"
                    style={{ background: 'linear-gradient(90deg, #C200FF, #00D4FF)' }}
                  />
                </a>
              </li>
            ))}
          </ul>

          {/* Sağ tərəf: CTA və Mobil düymə */}
          <div className="flex items-center gap-4 z-10">
            <a
              href="#pricing"
              className="hidden md:flex items-center gap-2 px-5 py-2.5 text-xs font-semibold tracking-widest rounded-sm transition-all duration-300 hover:scale-105"
              style={{
                fontFamily: 'var(--font-nav)',
                background: 'linear-gradient(135deg, #C200FF 0%, #7700CC 100%)',
                boxShadow: '0 0 20px rgba(194,0,255,0.35)',
                color: '#fff',
              }}
            >
              <Zap size={14} />
              BOOK NOW
            </a>

            {/* Mobile Menu Toggle */}
            <button
              className="md:hidden text-white/80 hover:text-white p-1"
              onClick={() => setOpen(!open)}
              aria-label="Toggle menu"
            >
              {open ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </nav>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-0 top-16 z-40 md:hidden overflow-hidden"
            style={{
              background: 'rgba(9,9,14,0.98)',
              backdropFilter: 'blur(20px)',
              borderBottom: '1px solid rgba(194,0,255,0.2)',
            }}
          >
            <ul className="flex flex-col px-8 py-8 gap-6">
              {links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-lg font-medium text-white/70 hover:text-white transition-colors"
                    onClick={() => setOpen(false)}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li className="pt-4">
                <a
                  href="#pricing"
                  className="block text-center py-4 px-6 text-sm font-bold tracking-widest rounded-sm"
                  style={{
                    background: 'linear-gradient(135deg, #C200FF, #7700CC)',
                    color: '#fff',
                  }}
                  onClick={() => setOpen(false)}
                >
                  BOOK NOW
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}