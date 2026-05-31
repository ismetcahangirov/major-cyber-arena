'use client'
import { useRef } from 'react'
import { motion, useInView, type Variants } from 'motion/react'
import { Wifi, Trophy, Shield, Users, MonitorPlay, Armchair } from 'lucide-react'

const features = [
  {
    icon: MonitorPlay,
    title: 'Pro Setup',
    desc: '240Hz gaming monitors, mechanical keyboards, pro-grade peripherals. Every station built for competitive play.',
    color: '#C200FF',
  },
  {
    icon: Wifi,
    title: 'Fiber Network',
    desc: '10Gbps dedicated fiber optic. Zero packet loss, sub-1ms latency. Your connection, never the excuse.',
    color: '#00D4FF',
  },
  {
    icon: Trophy,
    title: 'Tournaments',
    desc: 'Regular LAN events. CS2, DOTA 2 and VALORANT competitions with real prizes, real glory.',
    color: '#FF0099',
  },
  {
    icon: Shield,
    title: 'VIP Lounge',
    desc: 'Private stations, premium seating, dedicated service. The elite tier for those who play differently.',
    color: '#C200FF',
  },
  {
    icon: Armchair,
    title: 'Comfort Zone',
    desc: 'Ergonomic racing chairs, ambient lighting, climate control. Long sessions feel effortless.',
    color: '#00D4FF',
  },
  {
    icon: Users,
    title: 'Community',
    desc: 'Join a growing family of dedicated gamers. Team up, practice, rise together.',
    color: '#FF0099',
  },
]

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
}

const item: Variants = {
  hidden: { opacity: 0, y: 32 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
}

export default function FeaturesSection() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="arena" className="relative py-28 md:py-36 overflow-hidden w-full">
      {/* Background noise / gradient */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 80% 60% at 50% 50%, rgba(194,0,255,0.04) 0%, transparent 70%)',
        }}
      />

      {/* Horizontal line accent */}
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{ background: 'linear-gradient(90deg, transparent, rgba(194,0,255,0.4), rgba(0,212,255,0.4), transparent)' }}
      />

      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-20"
        >
          <p
            className="text-xs tracking-[0.4em] uppercase mb-4"
            style={{
              fontFamily: 'var(--font-nav)',
              color: '#00D4FF',
            }}
          >
            The Arena
          </p>
          <h2
            className="text-4xl md:text-6xl lg:text-7xl uppercase leading-tight"
            style={{
              fontFamily: 'var(--font-heading)',
              color: '#fff',
            }}
          >
            Built for
            <br />
            <span
              style={{
                background: 'linear-gradient(90deg, #C200FF 0%, #00D4FF 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              Champions
            </span>
          </h2>
          <p
            className="mt-6 text-base text-white/50 max-w-xl mx-auto leading-relaxed"
            style={{ fontFamily: 'var(--font-body)' }}
          >
            Everything you need to play at your peak. No compromises, no shortcuts — only the best gear,
            the fastest network, and the perfect environment.
          </p>
        </motion.div>

        {/* Grid */}
        <motion.div
          ref={ref}
          variants={container}
          initial="hidden"
          animate={inView ? 'show' : 'hidden'}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          {features.map((feat) => {
            const Icon = feat.icon
            return (
              <motion.div
                key={feat.title}
                variants={item}
                className="group relative p-7 rounded-sm transition-all duration-400 cursor-default"
                style={{
                  background: 'rgba(17,17,27,0.8)',
                  border: '1px solid rgba(255,255,255,0.06)',
                }}
                whileHover={{
                  y: -4,
                  background: 'rgba(24,24,42,0.9)',
                  borderColor: `${feat.color}35`,
                  boxShadow: `0 8px 32px rgba(0,0,0,0.4), 0 0 24px ${feat.color}18`,
                  transition: { duration: 0.25 },
                }}
              >
                {/* Icon */}
                <div
                  className="w-12 h-12 rounded-sm flex items-center justify-center mb-5 transition-all duration-300 group-hover:scale-110"
                  style={{
                    background: `${feat.color}12`,
                    border: `1px solid ${feat.color}30`,
                  }}
                >
                  <Icon
                    size={22}
                    style={{ color: feat.color }}
                  />
                </div>

                {/* Title */}
                <h3
                  className="text-lg font-bold mb-3 uppercase tracking-wide"
                  style={{
                    fontFamily: 'var(--font-heading)',
                    color: '#fff',
                  }}
                >
                  {feat.title}
                </h3>

                {/* Description */}
                <p
                  className="text-sm text-white/50 leading-relaxed"
                  style={{ fontFamily: 'var(--font-body)' }}
                >
                  {feat.desc}
                </p>

                {/* Accent line */}
                <div
                  className="absolute bottom-0 left-0 right-0 h-px opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{ background: `linear-gradient(90deg, transparent, ${feat.color}60, transparent)` }}
                />
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
