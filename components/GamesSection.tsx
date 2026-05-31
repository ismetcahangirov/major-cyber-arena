'use client'
import { motion, useInView, type Variants } from 'motion/react'
import { useRef, useState } from 'react'
import { Crosshair, Swords, Zap, ChevronRight } from 'lucide-react'

const games = [
  {
    id: 'cs2',
    name: 'CS2',
    fullName: 'Counter-Strike 2',
    icon: Crosshair,
    genre: 'Tactical FPS',
    color: '#F6A624',
    glow: 'rgba(246,166,36,0.3)',
    accent: '#FFD700',
    desc: 'The world\'s most iconic tactical shooter. Master the map, outthink your enemy, clutch the round.',
    tags: ['5v5', 'Competitive', 'LAN Tournaments'],
    gradient: 'from-amber-950/80 via-[#11111B] to-[#11111B]',
    bgAccent: 'rgba(246,166,36,0.06)',
  },
  {
    id: 'dota2',
    name: 'DOTA 2',
    fullName: 'Defense of the Ancients 2',
    icon: Swords,
    genre: 'MOBA',
    color: '#C200FF',
    glow: 'rgba(194,0,255,0.3)',
    accent: '#C200FF',
    desc: 'A brutal, unforgiving game. 120+ heroes, infinite strategies. Every match a different universe.',
    tags: ['5v5', 'Strategy', 'Epic Battles'],
    gradient: 'from-purple-950/80 via-[#11111B] to-[#11111B]',
    bgAccent: 'rgba(194,0,255,0.06)',
  },
  {
    id: 'valorant',
    name: 'VALORANT',
    fullName: 'VALORANT',
    icon: Zap,
    genre: 'Tactical FPS',
    color: '#FF4655',
    glow: 'rgba(255,70,85,0.3)',
    accent: '#FF4655',
    desc: 'Precision gunplay meets explosive agent abilities. The next evolution of competitive FPS.',
    tags: ['5v5', 'Agents', 'Ranked Play'],
    gradient: 'from-red-950/80 via-[#11111B] to-[#11111B]',
    bgAccent: 'rgba(255,70,85,0.06)',
  },
]

export default function GamesSection() {
  const [hovered, setHovered] = useState<string | null>(null)
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="games" className="relative py-28 md:py-36 overflow-hidden w-full">
      {/* Accent blob */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse, rgba(194,0,255,0.05) 0%, transparent 65%)',
          filter: 'blur(40px)',
        }}
      />

      <div className="absolute top-0 left-0 right-0 h-px"
        style={{ background: 'linear-gradient(90deg, transparent, rgba(0,212,255,0.3), transparent)' }} />

      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-20"
        >
          <p className="text-xs tracking-[0.4em] uppercase mb-4"
            style={{ fontFamily: 'var(--font-nav)', color: '#FF0099' }}>
            Choose Your Battle
          </p>
          <h2 className="text-4xl md:text-6xl lg:text-7xl uppercase"
            style={{ fontFamily: 'var(--font-heading)', color: '#fff' }}>
            THE{' '}
            <span style={{
              background: 'linear-gradient(90deg, #C200FF, #FF4655)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}>
              ARENA
            </span>
            {' '}AWAITS
          </h2>
        </motion.div>

        {/* Games grid */}
        <div ref={ref} className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {games.map((game, i) => {
            const Icon = game.icon
            const isHov = hovered === game.id

            return (
              <motion.div
                key={game.id}
                initial={{ opacity: 0, y: 40 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.65, delay: i * 0.12, ease: "easeOut" }}
                onHoverStart={() => setHovered(game.id)}
                onHoverEnd={() => setHovered(null)}
                className="relative rounded-sm overflow-hidden cursor-pointer"
                style={{
                  background: `#11111B`,
                  border: `1px solid ${isHov ? game.color + '55' : 'rgba(255,255,255,0.06)'}`,
                  boxShadow: isHov ? `0 0 40px ${game.glow}, 0 16px 48px rgba(0,0,0,0.6)` : '0 4px 24px rgba(0,0,0,0.3)',
                  transition: 'all 0.35s ease',
                  transform: isHov ? 'translateY(-6px)' : 'translateY(0)',
                }}
              >
                {/* Background accent */}
                <div
                  className="absolute inset-0 pointer-events-none transition-opacity duration-400"
                  style={{
                    background: `radial-gradient(ellipse at top center, ${game.bgAccent} 0%, transparent 65%)`,
                    opacity: isHov ? 2 : 1,
                  }}
                />

                {/* Header */}
                <div className="relative p-8 pb-0">
                  {/* Icon circle */}
                  <div
                    className="w-16 h-16 rounded-sm flex items-center justify-center mb-6 transition-all duration-300"
                    style={{
                      background: `${game.color}15`,
                      border: `1px solid ${game.color}40`,
                      boxShadow: isHov ? `0 0 20px ${game.color}30` : 'none',
                    }}
                  >
                    <Icon size={28} style={{ color: game.color }} />
                  </div>

                  {/* Genre tag */}
                  <div
                    className="inline-block text-xs tracking-[0.25em] uppercase px-3 py-1 rounded-sm mb-4"
                    style={{
                      fontFamily: 'var(--font-nav)',
                      color: game.color,
                      background: `${game.color}12`,
                      border: `1px solid ${game.color}25`,
                    }}
                  >
                    {game.genre}
                  </div>

                  <h3
                    className="text-3xl md:text-4xl uppercase mb-1"
                    style={{ fontFamily: 'var(--font-heading)', color: '#fff' }}
                  >
                    {game.name}
                  </h3>
                  <p
                    className="text-xs text-white/30 tracking-wider mb-6"
                    style={{ fontFamily: 'var(--font-nav)' }}
                  >
                    {game.fullName}
                  </p>
                </div>

                {/* Divider */}
                <div
                  className="mx-8 h-px"
                  style={{ background: `linear-gradient(90deg, ${game.color}40, transparent)` }}
                />

                {/* Body */}
                <div className="relative p-8 pt-6">
                  <p
                    className="text-sm text-white/55 leading-relaxed mb-6"
                    style={{ fontFamily: 'var(--font-body)' }}
                  >
                    {game.desc}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mb-8">
                    {game.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs px-3 py-1 rounded-sm"
                        style={{
                          fontFamily: 'var(--font-nav)',
                          color: 'rgba(255,255,255,0.5)',
                          background: 'rgba(255,255,255,0.05)',
                          border: '1px solid rgba(255,255,255,0.08)',
                        }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* CTA */}
                  <button
                    className="w-full flex items-center justify-between px-5 py-3.5 rounded-sm text-sm font-semibold tracking-widest transition-all duration-300"
                    style={{
                      fontFamily: 'var(--font-nav)',
                      background: isHov ? `${game.color}20` : 'transparent',
                      border: `1px solid ${isHov ? game.color + '50' : 'rgba(255,255,255,0.1)'}`,
                      color: isHov ? game.color : 'rgba(255,255,255,0.5)',
                    }}
                  >
                    <span>PLAY NOW</span>
                    <ChevronRight
                      size={16}
                      style={{ transform: isHov ? 'translateX(4px)' : 'translateX(0)', transition: 'transform 0.3s' }}
                    />
                  </button>
                </div>

                {/* Bottom accent line */}
                <div
                  className="absolute bottom-0 left-0 right-0 h-0.5 transition-opacity duration-400"
                  style={{
                    background: `linear-gradient(90deg, transparent, ${game.color}, transparent)`,
                    opacity: isHov ? 1 : 0.3,
                  }}
                />
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
