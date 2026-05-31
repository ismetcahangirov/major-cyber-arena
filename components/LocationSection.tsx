'use client'
import { motion, useInView } from 'motion/react'
import { useRef } from 'react'
import { MapPin, Clock, AtSign, Globe, Phone } from 'lucide-react'

const hours = [
  { day: 'Mon – Thu', time: '10:00 – 04:00' },
  { day: 'Fri – Sat', time: '10:00 – 06:00' },
  { day: 'Sunday', time: '10:00 – 04:00' },
]

export default function LocationSection() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="location" className="relative py-28 md:py-36 overflow-hidden w-full">
      <div className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse 50% 60% at 30% 50%, rgba(0,212,255,0.04) 0%, transparent 65%)' }} />
      <div className="absolute top-0 left-0 right-0 h-px"
        style={{ background: 'linear-gradient(90deg, transparent, rgba(0,212,255,0.35), transparent)' }} />

      <div ref={ref} className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-20"
        >
          <p className="text-xs tracking-[0.4em] uppercase mb-4"
            style={{ fontFamily: 'var(--font-nav)', color: '#00D4FF' }}>
            Find Us
          </p>
          <h2 className="text-4xl md:text-6xl lg:text-7xl uppercase"
            style={{ fontFamily: 'var(--font-heading)', color: '#fff' }}>
            Come{' '}
            <span style={{
              background: 'linear-gradient(90deg, #00D4FF, #C200FF)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}>
              Play
            </span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

          {/* Map placeholder */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative rounded-sm overflow-hidden"
            style={{ minHeight: '400px', border: '1px solid rgba(0,212,255,0.2)' }}
          >
            {/* Embedded Google Map */}
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3038.9097765!2d49.8671!3d40.3777!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDDCsDIyJzM5LjciTiA0OcKwNTInMDEuNiJF!5e0!3m2!1sen!2saz!4v1234567890"
              width="100%"
              height="100%"
              style={{ filter: 'invert(90%) hue-rotate(180deg) saturate(0.8)', border: 0, position: 'absolute', inset: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Major Cyber Arena location"
            />
            {/* Overlay gradient */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{ boxShadow: 'inset 0 0 40px rgba(9,9,14,0.6)' }}
            />
            {/* Location pin overlay */}
            <div
              className="absolute bottom-5 left-5 flex items-center gap-2.5 px-4 py-2.5 rounded-sm"
              style={{
                background: 'rgba(9,9,14,0.92)',
                border: '1px solid rgba(0,212,255,0.3)',
                backdropFilter: 'blur(12px)',
              }}
            >
              <MapPin size={14} style={{ color: '#00D4FF' }} />
              <span className="text-xs text-white/80 tracking-wide" style={{ fontFamily: 'var(--font-nav)' }}>
                Yasamal, Baku AZ1000
              </span>
            </div>
          </motion.div>

          {/* Info cards */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.12, ease: "easeOut" }}
            className="flex flex-col gap-5"
          >
            {/* Address */}
            <div
              className="rounded-sm p-6"
              style={{
                background: 'rgba(17,17,27,0.9)',
                border: '1px solid rgba(255,255,255,0.07)',
              }}
            >
              <div className="flex items-start gap-4">
                <div
                  className="mt-0.5 w-10 h-10 rounded-sm flex items-center justify-center shrink-0"
                  style={{ background: 'rgba(0,212,255,0.1)', border: '1px solid rgba(0,212,255,0.25)' }}
                >
                  <MapPin size={18} style={{ color: '#00D4FF' }} />
                </div>
                <div>
                  <h4 className="text-xs tracking-[0.3em] uppercase text-white/40 mb-2"
                    style={{ fontFamily: 'var(--font-nav)' }}>
                    Address
                  </h4>
                  <p className="text-base text-white leading-relaxed"
                    style={{ fontFamily: 'var(--font-body)' }}>
                    Yasamal rayonu, Zahid Xəlilov küçəsi<br />
                    Major Cyber Arena, Baku AZ1000
                  </p>
                </div>
              </div>
            </div>

            {/* Hours */}
            <div
              className="rounded-sm p-6"
              style={{
                background: 'rgba(17,17,27,0.9)',
                border: '1px solid rgba(255,255,255,0.07)',
              }}
            >
              <div className="flex items-start gap-4">
                <div
                  className="mt-0.5 w-10 h-10 rounded-sm flex items-center justify-center shrink-0"
                  style={{ background: 'rgba(194,0,255,0.1)', border: '1px solid rgba(194,0,255,0.25)' }}
                >
                  <Clock size={18} style={{ color: '#C200FF' }} />
                </div>
                <div className="flex-1">
                  <h4 className="text-xs tracking-[0.3em] uppercase text-white/40 mb-3"
                    style={{ fontFamily: 'var(--font-nav)' }}>
                    Opening Hours
                  </h4>
                  <div className="space-y-2">
                    {hours.map((h) => (
                      <div key={h.day} className="flex justify-between items-center">
                        <span className="text-sm text-white/55" style={{ fontFamily: 'var(--font-body)' }}>
                          {h.day}
                        </span>
                        <span
                          className="text-sm font-medium"
                          style={{ fontFamily: 'var(--font-nav)', color: '#C200FF' }}
                        >
                          {h.time}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Contact & Social */}
            <div
              className="rounded-sm p-6"
              style={{
                background: 'rgba(17,17,27,0.9)',
                border: '1px solid rgba(255,255,255,0.07)',
              }}
            >
              <h4 className="text-xs tracking-[0.3em] uppercase text-white/40 mb-4"
                style={{ fontFamily: 'var(--font-nav)' }}>
                Connect With Us
              </h4>
              <div className="flex flex-wrap gap-3">
                {[
                  { icon: AtSign, label: '@major.cyber.arena', href: 'https://instagram.com/major.cyber.arena', color: '#C200FF' },
                  { icon: Globe, label: 'Major Cyber Arena', href: '#', color: '#00D4FF' },
                  { icon: Phone, label: '+994 XX XXX XX XX', href: 'tel:+994', color: '#FF0099' },
                ].map((s) => {
                  const Icon = s.icon
                  return (
                    <a
                      key={s.label}
                      href={s.href}
                      target={s.href.startsWith('http') ? '_blank' : undefined}
                      rel="noreferrer"
                      className="flex items-center gap-2.5 px-4 py-2.5 rounded-sm text-sm transition-all duration-250 hover:scale-105"
                      style={{
                        fontFamily: 'var(--font-body)',
                        background: `${s.color}10`,
                        border: `1px solid ${s.color}25`,
                        color: 'rgba(255,255,255,0.65)',
                      }}
                    >
                      <Icon size={14} style={{ color: s.color }} />
                      <span className="text-xs">{s.label}</span>
                    </a>
                  )
                })}
              </div>
            </div>

            {/* First deposit bonus */}
            <div
              className="rounded-sm p-6 text-center"
              style={{
                background: 'linear-gradient(135deg, rgba(194,0,255,0.08) 0%, rgba(0,212,255,0.05) 100%)',
                border: '1px solid rgba(194,0,255,0.25)',
              }}
            >
              <div
                className="text-xs tracking-[0.3em] uppercase mb-2"
                style={{ fontFamily: 'var(--font-nav)', color: '#00D4FF' }}
              >
                First Visit Offer
              </div>
              <div
                className="text-3xl font-bold mb-2"
                style={{
                  fontFamily: 'var(--font-heading)',
                  background: 'linear-gradient(90deg, #C200FF, #00D4FF)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                100% BONUS
              </div>
              <p className="text-xs text-white/45" style={{ fontFamily: 'var(--font-body)' }}>
                İlk depozitədə xüsusi bonus. Ask staff for details.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
