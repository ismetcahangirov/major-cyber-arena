'use client'
import { motion, useInView } from 'motion/react'
import { useRef } from 'react'

const stats = [
  { value: 'CS2', sub: 'Counter-Strike 2' },
  { value: 'DOTA 2', sub: 'Defense of the Ancients' },
  { value: 'VALORANT', sub: 'Riot Games FPS' },
  { value: '24/7', sub: 'Always Open' },
  { value: '100%', sub: 'First Deposit Bonus' },
]

export default function StatsBar() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true })

  return (
    <div
      ref={ref}
      className="relative overflow-hidden w-full"
      style={{
        background: 'rgba(11,11,20,0.95)',
        borderTop: '1px solid rgba(194,0,255,0.15)',
        borderBottom: '1px solid rgba(0,212,255,0.1)',
        margin: '0 auto'
      }}
    >
      {/* Gradient line top */}
      <div
        className="absolute top-0 left-0 right-0 h-px pointer-events-none"
        style={{ background: 'linear-gradient(90deg, transparent, #C200FF, #00D4FF, transparent)' }}
      />

      <div style={{ padding: "20px 0" }} className=" w-full mx-auto px-6">
        <div className="flex flex-wrap justify-center md:justify-between items-center gap-8">
          {stats.map((s, i) => (
            <motion.div
              key={s.value}
              initial={{ opacity: 0, y: 14 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="text-center"
            >
              <div
                className="text-xl md:text-2xl font-bold leading-none"
                style={{
                  fontFamily: 'var(--font-heading)',
                  background: i % 2 === 0
                    ? 'linear-gradient(135deg, #C200FF, #9900EE)'
                    : 'linear-gradient(135deg, #00D4FF, #0088CC)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                {s.value}
              </div>
              <div
                className="text-xs tracking-[0.2em] text-white/35 mt-1.5 uppercase"
                style={{ fontFamily: 'var(--font-nav)' }}
              >
                {s.sub}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}
