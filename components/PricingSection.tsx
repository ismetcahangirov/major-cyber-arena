'use client'
import { motion, useInView } from 'motion/react'
import { useRef } from 'react'
import { Check, Crown, Zap, Moon } from 'lucide-react'

const plans = [
  {
    icon: Zap,
    tier: 'Standard',
    tagline: 'Drop in. Play hard.',
    price: '3',
    unit: '₼/hr',
    color: '#00D4FF',
    glow: 'rgba(0,212,255,0.25)',
    featured: false,
    perks: [
      'Professional gaming station',
      '240Hz gaming monitor',
      'Mechanical keyboard & mouse',
      'Fiber high-speed internet',
      'Headset included',
      'Access to all game titles',
    ],
    cta: 'START PLAYING',
  },
  {
    icon: Crown,
    tier: 'VIP',
    tagline: 'Elite. Always.',
    price: '8',
    unit: '₼/hr',
    color: '#C200FF',
    glow: 'rgba(194,0,255,0.35)',
    featured: true,
    perks: [
      'Everything in Standard',
      'Dedicated private station',
      'Premium ergonomic chair',
      'Personal router – zero sharing',
      'Complimentary drinks & snacks',
      'Exclusive ambient lighting',
      'Priority support',
      'VIP tournament access',
    ],
    cta: 'GO VIP',
  },
  {
    icon: Moon,
    tier: 'Night',
    tagline: 'All-nighter, sorted.',
    price: '15',
    unit: '₼/night',
    color: '#FF0099',
    glow: 'rgba(255,0,153,0.25)',
    featured: false,
    perks: [
      'Full overnight session (22:00–08:00)',
      'Standard station guaranteed',
      'Refreshments included',
      'Locker storage',
      'Chill-out zone access',
      '10-hour uninterrupted play',
    ],
    cta: 'BOOK NIGHT',
  },
]

export default function PricingSection() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="pricing" className="relative py-28 md:py-36 overflow-hidden w-full">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 70% 60% at 50% 50%, rgba(194,0,255,0.04) 0%, transparent 70%)',
        }}
      />
      <div className="absolute top-0 left-0 right-0 h-px"
        style={{ background: 'linear-gradient(90deg, transparent, rgba(255,0,153,0.4), transparent)' }} />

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
            style={{ fontFamily: 'var(--font-nav)', color: '#C200FF' }}>
            Pricing
          </p>
          <h2 className="text-4xl md:text-6xl lg:text-7xl uppercase"
            style={{ fontFamily: 'var(--font-heading)', color: '#fff' }}>
            Choose Your{' '}
            <span style={{
              background: 'linear-gradient(90deg, #C200FF, #FF0099)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}>
              Rank
            </span>
          </h2>
          <p className="mt-5 text-white/50 max-w-md mx-auto text-sm leading-relaxed"
            style={{ fontFamily: 'var(--font-body)' }}>
            Flexible sessions. Transparent pricing. No hidden fees, no surprises.
          </p>
        </motion.div>

        {/* Cards */}
        <div ref={ref} className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {plans.map((plan, i) => {
            const Icon = plan.icon
            return (
              <motion.div
                key={plan.tier}
                initial={{ opacity: 0, y: 40 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.65, delay: i * 0.1, ease: "easeOut" }}
                className="relative flex flex-col rounded-sm overflow-hidden"
                style={{
                  background: plan.featured
                    ? 'linear-gradient(160deg, rgba(24,18,40,0.98) 0%, rgba(17,17,27,0.98) 100%)'
                    : 'rgba(17,17,27,0.8)',
                  border: `1px solid ${plan.featured ? plan.color + '50' : 'rgba(255,255,255,0.07)'}`,
                  boxShadow: plan.featured ? `0 0 40px ${plan.glow}, 0 20px 60px rgba(0,0,0,0.5)` : 'none',
                  transform: plan.featured ? 'scale(1.03)' : 'scale(1)',
                }}
              >
                {/* Featured badge */}
                {plan.featured && (
                  <div
                    className="absolute top-0 left-0 right-0 h-0.5"
                    style={{ background: `linear-gradient(90deg, transparent, ${plan.color}, transparent)` }}
                  />
                )}
                {plan.featured && (
                  <div
                    className="absolute top-4 right-4 text-xs tracking-[0.25em] uppercase px-3 py-1 rounded-sm"
                    style={{
                      fontFamily: 'var(--font-nav)',
                      background: `${plan.color}20`,
                      border: `1px solid ${plan.color}40`,
                      color: plan.color,
                    }}
                  >
                    Most Popular
                  </div>
                )}

                {/* Header */}
                <div className="p-8 pb-6">
                  <div
                    className="w-12 h-12 rounded-sm flex items-center justify-center mb-5"
                    style={{
                      background: `${plan.color}12`,
                      border: `1px solid ${plan.color}30`,
                    }}
                  >
                    <Icon size={22} style={{ color: plan.color }} />
                  </div>

                  <div
                    className="text-xs tracking-[0.25em] uppercase mb-2"
                    style={{ fontFamily: 'var(--font-nav)', color: plan.color }}
                  >
                    {plan.tier}
                  </div>

                  <h3
                    className="text-2xl uppercase font-bold mb-1 tracking-wide"
                    style={{ fontFamily: 'var(--font-heading)', color: '#fff' }}
                  >
                    {plan.tagline}
                  </h3>

                  <div className="mt-5 flex items-end gap-1">
                    <span
                      className="text-5xl font-bold leading-none"
                      style={{ fontFamily: 'var(--font-heading)', color: plan.color }}
                    >
                      {plan.price}
                    </span>
                    <span
                      className="text-sm text-white/40 mb-1.5 ml-1"
                      style={{ fontFamily: 'var(--font-nav)' }}
                    >
                      {plan.unit}
                    </span>
                  </div>
                </div>

                {/* Divider */}
                <div className="mx-8 h-px"
                  style={{ background: `linear-gradient(90deg, ${plan.color}30, transparent)` }} />

                {/* Perks */}
                <ul className="p-8 pt-6 flex-1 space-y-3.5">
                  {plan.perks.map((perk) => (
                    <li key={perk} className="flex items-start gap-3">
                      <div
                        className="mt-0.5 w-4 h-4 rounded-sm flex items-center justify-center shrink-0"
                        style={{
                          background: `${plan.color}15`,
                          border: `1px solid ${plan.color}35`,
                        }}
                      >
                        <Check size={9} style={{ color: plan.color }} />
                      </div>
                      <span
                        className="text-sm text-white/60 leading-relaxed"
                        style={{ fontFamily: 'var(--font-body)' }}
                      >
                        {perk}
                      </span>
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <div className="p-8 pt-0">
                  <button
                    className="w-full py-4 text-sm font-semibold tracking-widest rounded-sm transition-all duration-300 hover:scale-[1.02] hover:brightness-110"
                    style={{
                      fontFamily: 'var(--font-nav)',
                      background: plan.featured
                        ? `linear-gradient(135deg, ${plan.color}, ${plan.color}88)`
                        : 'transparent',
                      border: `1px solid ${plan.color}${plan.featured ? '00' : '40'}`,
                      color: plan.featured ? '#fff' : plan.color,
                      boxShadow: plan.featured ? `0 0 24px ${plan.glow}` : 'none',
                    }}
                  >
                    {plan.cta}
                  </button>
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* Note */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="text-center mt-10 text-xs text-white/25 tracking-wider"
          style={{ fontFamily: 'var(--font-nav)' }}
        >
          All prices in Azerbaijani Manat (₼). Group discounts available — ask at reception.
        </motion.p>
      </div>
    </section>
  )
}
