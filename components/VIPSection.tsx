'use client'
import { motion, useInView } from 'motion/react'
import { useRef } from 'react'
import { Crown, Check, Sparkles } from 'lucide-react'

const perks = [
  'Dedicated private station – always reserved',
  'Premium Herman Miller ergonomic seating',
  'Personal server with ultra-low priority routing',
  'Exclusive VIP ambient lighting mode',
  'Complimentary beverages & snacks',
  'Priority support & technical service',
  'Access to VIP tournament brackets',
  'Early access to new games and setups',
]

export default function VIPSection() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="vip" className="relative py-28 md:py-36 overflow-hidden w-full">
      {/* Purple gradient wash */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 60% 70% at 80% 50%, rgba(194,0,255,0.07) 0%, transparent 65%)',
        }}
      />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 40% 50% at 20% 50%, rgba(0,212,255,0.04) 0%, transparent 60%)',
        }}
      />

      <div className="absolute top-0 left-0 right-0 h-px"
        style={{ background: 'linear-gradient(90deg, transparent, rgba(194,0,255,0.4), transparent)' }} />

      <div ref={ref} className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* Left – Text */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div
              className="inline-flex items-center gap-2.5 text-xs tracking-[0.3em] uppercase px-4 py-2 rounded-sm mb-8"
              style={{
                fontFamily: 'var(--font-nav)',
                color: '#C200FF',
                background: 'rgba(194,0,255,0.08)',
                border: '1px solid rgba(194,0,255,0.25)',
              }}
            >
              <Crown size={14} />
              VIP Experience
            </div>

            <h2
              className="text-4xl md:text-5xl lg:text-6xl uppercase leading-tight mb-8"
              style={{ fontFamily: 'var(--font-heading)', color: '#fff' }}
            >
              Elite Gaming<br />
              <span style={{
                background: 'linear-gradient(90deg, #C200FF, #00D4FF)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}>
                Redefined
              </span>
            </h2>

            <p
              className="text-base text-white/55 leading-relaxed mb-10 max-w-lg"
              style={{ fontFamily: 'var(--font-body)' }}
            >
              The VIP lounge is for players who refuse to compromise.
              A private sanctuary inside the arena — dedicated everything,
              premium everything, zero distractions.
            </p>

            <a
              href="#pricing"
              className="inline-flex items-center gap-3 px-8 py-4 text-sm font-semibold tracking-widest rounded-sm transition-all duration-300 hover:scale-105 hover:brightness-110"
              style={{
                fontFamily: 'var(--font-nav)',
                background: 'linear-gradient(135deg, #C200FF 0%, #8800DD 100%)',
                boxShadow: '0 0 30px rgba(194,0,255,0.5)',
                color: '#fff',
              }}
            >
              <Crown size={16} />
              UNLOCK VIP
            </a>
          </motion.div>

          {/* Right – Perks card */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.15, ease: "easeOut" }}
            className="relative"
          >
            {/* Outer glow */}
            <div
              className="absolute -inset-3 rounded-sm pointer-events-none"
              style={{
                background: 'linear-gradient(135deg, rgba(194,0,255,0.15), rgba(0,212,255,0.1))',
                filter: 'blur(20px)',
              }}
            />

            <div
              className="relative rounded-sm overflow-hidden"
              style={{
                background: 'rgba(17,17,27,0.95)',
                border: '1px solid rgba(194,0,255,0.3)',
              }}
            >
              {/* Card header */}
              <div
                className="px-8 py-6 flex items-center gap-3"
                style={{
                  background: 'linear-gradient(90deg, rgba(194,0,255,0.12) 0%, transparent 100%)',
                  borderBottom: '1px solid rgba(194,0,255,0.15)',
                }}
              >
                <div
                  className="w-10 h-10 rounded-sm flex items-center justify-center"
                  style={{
                    background: 'rgba(194,0,255,0.15)',
                    border: '1px solid rgba(194,0,255,0.3)',
                    boxShadow: '0 0 14px rgba(194,0,255,0.25)',
                  }}
                >
                  <Sparkles size={18} style={{ color: '#C200FF' }} />
                </div>
                <div>
                  <h3
                    className="text-base font-bold uppercase tracking-widest"
                    style={{ fontFamily: 'var(--font-heading)', color: '#fff' }}
                  >
                    VIP Perks
                  </h3>
                  <p
                    className="text-xs text-white/40 tracking-wider"
                    style={{ fontFamily: 'var(--font-nav)' }}
                  >
                    Everything included
                  </p>
                </div>
              </div>

              {/* Perks list */}
              <ul className="p-8 space-y-4">
                {perks.map((perk, i) => (
                  <motion.li
                    key={perk}
                    initial={{ opacity: 0, x: 20 }}
                    animate={inView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.4, delay: 0.3 + i * 0.07 }}
                    className="flex items-start gap-3.5"
                  >
                    <div
                      className="mt-0.5 w-5 h-5 rounded-sm flex items-center justify-center shrink-0"
                      style={{
                        background: 'rgba(194,0,255,0.12)',
                        border: '1px solid rgba(194,0,255,0.3)',
                      }}
                    >
                      <Check size={11} style={{ color: '#C200FF' }} />
                    </div>
                    <span
                      className="text-sm text-white/65 leading-relaxed"
                      style={{ fontFamily: 'var(--font-body)' }}
                    >
                      {perk}
                    </span>
                  </motion.li>
                ))}
              </ul>

              {/* Card footer */}
              <div
                className="px-8 py-5 text-center"
                style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}
              >
                <p
                  className="text-xs text-white/30 tracking-widest uppercase"
                  style={{ fontFamily: 'var(--font-nav)' }}
                >
                  Available daily &bull; 10:00 – 06:00
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
