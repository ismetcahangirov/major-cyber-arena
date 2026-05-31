'use client'
import { Zap, AtSign, Globe, ChevronRight } from 'lucide-react'

const links = {
  Arena: ['About Us', 'Our Equipment', 'VIP Lounge', 'Tournaments'],
  Games: ['CS2', 'DOTA 2', 'VALORANT', 'Coming Soon'],
  Visit: ['Pricing', 'Location', 'Opening Hours', 'First Visit Bonus'],
}

export default function Footer() {
  return (
    <footer className="relative container  overflow-hidden" style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}>
      {/* Ticker banner */}
      <div
        className="overflow-hidden py-3"
        style={{
          background: 'linear-gradient(90deg, rgba(194,0,255,0.12), rgba(0,212,255,0.08))',
          borderBottom: '1px solid rgba(255,255,255,0.05)',
        }}
      >
        <div
          className="flex gap-16 whitespace-nowrap"
          style={{ animation: 'ticker 20s linear infinite', width: 'max-content' }}
        >
          {[...Array(4)].flatMap((_, arrIdx) =>
            ['CS2', 'DOTA 2', 'VALORANT', '•', 'PREMIUM SETUP', '•', 'FIBER NETWORK', '•', 'VIP LOUNGE', '•', 'BAKU AZ', '•'].map((t, i) => (
              <span
                key={`${t}-${arrIdx}-${i}`}
                className="text-xs tracking-[0.3em] uppercase"
                style={{
                  fontFamily: 'var(--font-nav)',
                  color: t === '•' ? '#C200FF' : 'rgba(255,255,255,0.35)',
                }}
              >
                {t}
              </span>
            ))
          )}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">

          {/* Brand column */}
          <div className="lg:col-span-2">
            {/* Logo */}
            <a href="#" className="flex items-center gap-3 mb-6">
              <div
                className="w-11 h-11 rounded-full flex items-center justify-center"
                style={{
                  background: 'linear-gradient(135deg, #C200FF, #00D4FF)',
                  boxShadow: '0 0 20px rgba(194,0,255,0.4)',
                }}
              >
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                  <path d="M12 2C9.5 2 7 3.5 5.5 5.5C4 4 3 4.5 2.5 5.5C2 6.5 2.5 8 3.5 9C2.5 10.5 2 12.5 2 14C2 18.5 5.5 22 12 22C18.5 22 22 18.5 22 14C22 12.5 21.5 10.5 20.5 9C21.5 8 22 6.5 21.5 5.5C21 4.5 20 4 18.5 5.5C17 3.5 14.5 2 12 2Z" fill="white" fillOpacity="0.95" />
                  <circle cx="9" cy="13" r="1.5" fill="#C200FF" />
                  <circle cx="15" cy="13" r="1.5" fill="#C200FF" />
                  <path d="M10 16.5C10.5 17.2 11.2 17.5 12 17.5C12.8 17.5 13.5 17.2 14 16.5" stroke="#09090E" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
              </div>
              <div>
                <div
                  className="text-base font-bold tracking-widest leading-none"
                  style={{ fontFamily: 'var(--font-heading)', color: '#C200FF' }}
                >
                  MAJOR
                </div>
                <div
                  className="text-xs tracking-[0.22em] text-white/50 leading-none mt-0.5"
                  style={{ fontFamily: 'var(--font-nav)' }}
                >
                  CYBER ARENA
                </div>
              </div>
            </a>

            <p
              className="text-sm text-white/45 leading-relaxed mb-8 max-w-xs"
              style={{ fontFamily: 'var(--font-body)' }}
            >
              Bakıda yeni nəsil gaming arena. CS2, DOTA 2, VALORANT.
              Premium setup, VIP experience. Your second home.
            </p>

            <div className="flex gap-3">
              {[
                { icon: AtSign, href: 'https://instagram.com/major.cyber.arena', label: 'Instagram' },
                { icon: Globe, href: '#', label: 'Facebook' },
              ].map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith('http') ? '_blank' : undefined}
                  rel="noreferrer"
                  aria-label={label}
                  className="w-10 h-10 rounded-sm flex items-center justify-center transition-all duration-250 hover:scale-110"
                  style={{
                    background: 'rgba(255,255,255,0.06)',
                    border: '1px solid rgba(255,255,255,0.1)',
                    color: 'rgba(255,255,255,0.55)',
                  }}
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(links).map(([group, items]) => (
            <div key={group}>
              <h5
                className="text-xs tracking-[0.3em] uppercase text-white/35 mb-5"
                style={{ fontFamily: 'var(--font-nav)' }}
              >
                {group}
              </h5>
              <ul className="space-y-3">
                {items.map((item) => (
                  <li key={item}>
                    <a
                      href="#"
                      className="text-sm text-white/50 hover:text-white/90 transition-colors duration-200 flex items-center gap-1.5 group"
                      style={{ fontFamily: 'var(--font-body)' }}
                    >
                      <ChevronRight
                        size={12}
                        className="opacity-0 group-hover:opacity-100 transition-all duration-200 -ml-1 group-hover:ml-0"
                        style={{ color: '#C200FF' }}
                      />
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div
          className="mt-14 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4"
          style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}
        >
          <p
            className="text-xs text-white/25 tracking-wider"
            style={{ fontFamily: 'var(--font-nav)' }}
          >
            © 2025 Major Cyber Arena. All rights reserved. Baku, Azerbaijan.
          </p>
          <div className="flex items-center gap-2 text-xs text-white/25" style={{ fontFamily: 'var(--font-nav)' }}>
            <Zap size={11} style={{ color: '#C200FF' }} />
            <span className="tracking-wider">Powered by passion for gaming</span>
          </div>
        </div>
      </div>

      {/* Ambient glow at bottom */}
      <div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-96 h-24 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse, rgba(194,0,255,0.12) 0%, transparent 70%)',
          filter: 'blur(20px)',
        }}
      />
    </footer>
  )
}
