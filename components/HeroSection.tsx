'use client'
import { useEffect, useRef } from 'react'
import { ChevronDown, Zap } from 'lucide-react'

const TOTAL_FRAMES = 96
const SCROLL_HEIGHT_VH = 600

function pad(n: number) {
  return String(n).padStart(3, '0')
}

export default function HeroSection() {
  const containerRef  = useRef<HTMLDivElement>(null)
  const canvasRef     = useRef<HTMLCanvasElement>(null)
  const overlayRef    = useRef<HTMLDivElement>(null)
  const scene1Ref     = useRef<HTMLDivElement>(null)
  const scene2Ref     = useRef<HTMLDivElement>(null)
  const scene3Ref     = useRef<HTMLDivElement>(null)
  const imagesRef     = useRef<HTMLImageElement[]>([])
  const loadedRef     = useRef<boolean[]>(new Array(TOTAL_FRAMES).fill(false))
  const frameRef      = useRef(0)

  useEffect(() => {
    const canvas = canvasRef.current
    const container = containerRef.current
    if (!canvas || !container) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    // ─── Preload all frames ───────────────────────────────────────────
    const images: HTMLImageElement[] = []
    for (let i = 1; i <= TOTAL_FRAMES; i++) {
      const img = new Image()
      img.src = `/frames/ezgif-frame-${pad(i)}.jpg`
      const idx = i - 1
      img.onload = () => { loadedRef.current[idx] = true }
      images.push(img)
    }
    imagesRef.current = images

    // ─── Canvas draw ─────────────────────────────────────────────────
    function drawFrame(idx: number) {
      if (!canvas || !ctx) return
      const img = imagesRef.current[idx]
      if (!img?.naturalWidth) return
      const W = canvas.width, H = canvas.height
      const scale = Math.max(W / img.naturalWidth, H / img.naturalHeight)
      const w = img.naturalWidth * scale
      const h = img.naturalHeight * scale
      ctx.clearRect(0, 0, W, H)
      ctx.drawImage(img, (W - w) / 2, (H - h) / 2, w, h)
    }

    function resize() {
      if (!canvas) return
      canvas.width  = window.innerWidth
      canvas.height = window.innerHeight
      drawFrame(frameRef.current)
    }

    // ─── Scene opacity helpers ────────────────────────────────────────
    function setOpacity(el: HTMLElement | null, v: number) {
      if (el) el.style.opacity = String(Math.max(0, Math.min(1, v)))
    }

    // ─── Scroll handler ───────────────────────────────────────────────
    function onScroll() {
      if (!container) return
      const rect       = container.getBoundingClientRect()
      const scrollable = container.offsetHeight - window.innerHeight
      const scrolled   = -rect.top
      const progress   = Math.max(0, Math.min(1, scrolled / scrollable))

      // Frame index
      const idx = Math.min(TOTAL_FRAMES - 1, Math.round(progress * (TOTAL_FRAMES - 1)))
      if (idx !== frameRef.current) {
        frameRef.current = idx
        drawFrame(idx)
      }

      // ── Overlay vignette alpha ──
      if (overlayRef.current) {
        // Darken slightly in middle of scroll, lighten at end
        const darken = progress < 0.5
          ? 0.35 + progress * 0.4
          : 0.55 - (progress - 0.5) * 0.3
        overlayRef.current.style.setProperty('--vignette', String(darken))
      }

      // ── Scene 1: 0% → 30% ──
      if (progress < 0.18) {
        setOpacity(scene1Ref.current, progress / 0.18)
      } else if (progress < 0.32) {
        setOpacity(scene1Ref.current, 1)
      } else if (progress < 0.42) {
        setOpacity(scene1Ref.current, 1 - (progress - 0.32) / 0.10)
      } else {
        setOpacity(scene1Ref.current, 0)
      }

      // ── Scene 2: 40% → 68% ──
      if (progress < 0.44) {
        setOpacity(scene2Ref.current, 0)
      } else if (progress < 0.54) {
        setOpacity(scene2Ref.current, (progress - 0.44) / 0.10)
      } else if (progress < 0.68) {
        setOpacity(scene2Ref.current, 1)
      } else if (progress < 0.78) {
        setOpacity(scene2Ref.current, 1 - (progress - 0.68) / 0.10)
      } else {
        setOpacity(scene2Ref.current, 0)
      }

      // ── Scene 3: 78% → 100% ──
      if (progress < 0.80) {
        setOpacity(scene3Ref.current, 0)
      } else {
        setOpacity(scene3Ref.current, (progress - 0.80) / 0.12)
      }
    }

    resize()
    window.addEventListener('resize',  resize,   { passive: true })
    window.addEventListener('scroll',  onScroll, { passive: true })
    onScroll()

    return () => {
      window.removeEventListener('resize',  resize)
      window.removeEventListener('scroll',  onScroll)
    }
  }, [])

  return (
    <section
      ref={containerRef}
      id="hero"
      style={{ height: `${SCROLL_HEIGHT_VH}vh` }}
      className="relative"
    >
      {/* ── Sticky viewport ─────────────────────────────────────── */}
      <div className="sticky top-0 h-screen w-full overflow-hidden">

        {/* Canvas – frame playback */}
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full"
          style={{ imageRendering: 'auto' }}
        />

        {/* Gradient overlay */}
        <div
          ref={overlayRef}
          className="absolute inset-0 pointer-events-none"
          style={{
            background: `
              radial-gradient(ellipse at center, transparent 20%, rgba(9,9,14,0.65) 100%),
              linear-gradient(to top,  rgba(9,9,14,1) 0%, transparent 35%),
              linear-gradient(to bottom, rgba(9,9,14,0.6) 0%, transparent 25%)
            `,
          }}
        />

        {/* Scanline effect */}
        <div
          className="absolute inset-0 pointer-events-none overflow-hidden opacity-[0.03]"
          style={{
            backgroundImage:
              'repeating-linear-gradient(0deg, transparent, transparent 3px, rgba(0,0,0,0.4) 3px, rgba(0,0,0,0.4) 4px)',
          }}
        />

        {/* ── Scene 1 – Title ──────────────────────────────────── */}
        <div
          ref={scene1Ref}
          className="absolute inset-0 flex flex-col items-center justify-center text-center px-6 transition-none"
          style={{ opacity: 0 }}
        >
          <div
            className="text-xs tracking-[0.4em] uppercase mb-6 px-4 py-1.5 rounded-sm"
            style={{
              fontFamily: 'var(--font-nav)',
              color: '#00D4FF',
              border: '1px solid rgba(0,212,255,0.35)',
              background: 'rgba(0,212,255,0.06)',
            }}
          >
            Baku &bull; Azerbaijan
          </div>

          <h1
            className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl uppercase tracking-tight leading-none mb-4"
            style={{
              fontFamily: 'var(--font-heading)',
              color: '#fff',
              textShadow:
                '0 0 40px rgba(194,0,255,0.6), 0 0 80px rgba(194,0,255,0.2)',
            }}
          >
            MAJOR
          </h1>
          <h1
            className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl uppercase tracking-tight leading-none mb-2"
            style={{
              fontFamily: 'var(--font-heading)',
              background: 'linear-gradient(90deg, #C200FF 0%, #00D4FF 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            CYBER ARENA
          </h1>

          <p
            className="mt-6 text-base md:text-lg max-w-sm text-white/60 leading-relaxed"
            style={{ fontFamily: 'var(--font-body)' }}
          >
            Bakıda Yeni Nəsil Gaming Arena
          </p>

          <div className="flex items-center gap-4 mt-10">
            <a
              href="#arena"
              className="px-7 py-3.5 text-sm font-semibold tracking-widest rounded-sm transition-all duration-300 hover:scale-105 hover:brightness-110"
              style={{
                fontFamily: 'var(--font-nav)',
                background: 'linear-gradient(135deg, #C200FF, #7700CC)',
                boxShadow: '0 0 24px rgba(194,0,255,0.45)',
                color: '#fff',
              }}
            >
              DISCOVER
            </a>
            <a
              href="#pricing"
              className="px-7 py-3.5 text-sm font-semibold tracking-widest rounded-sm border transition-all duration-300 hover:border-cyan-400/50 hover:bg-cyan-400/10"
              style={{
                fontFamily: 'var(--font-nav)',
                borderColor: 'rgba(0,212,255,0.35)',
                color: '#00D4FF',
              }}
            >
              BOOK NOW
            </a>
          </div>

          {/* Scroll indicator */}
          <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/30">
            <span className="text-xs tracking-[0.3em] uppercase" style={{ fontFamily: 'var(--font-nav)' }}>
              Scroll
            </span>
            <ChevronDown size={18} className="animate-bounce" />
          </div>
        </div>

        {/* ── Scene 2 – Stats ──────────────────────────────────── */}
        <div
          ref={scene2Ref}
          className="absolute inset-0 flex flex-col items-center justify-center text-center px-6"
          style={{ opacity: 0 }}
        >
          <div
            className="text-xs tracking-[0.4em] uppercase mb-8 px-4 py-1.5 rounded-sm"
            style={{
              fontFamily: 'var(--font-nav)',
              color: '#FF0099',
              border: '1px solid rgba(255,0,153,0.35)',
              background: 'rgba(255,0,153,0.06)',
            }}
          >
            PLAY &bull; WIN &bull; DOMINATE
          </div>

          <h2
            className="text-5xl sm:text-6xl md:text-7xl uppercase tracking-tight leading-none mb-12"
            style={{
              fontFamily: 'var(--font-heading)',
              textShadow: '0 0 40px rgba(0,212,255,0.5)',
              color: '#fff',
            }}
          >
            LEVEL UP <br />
            <span style={{
              background: 'linear-gradient(90deg, #00D4FF, #C200FF)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}>
              YOUR GAME
            </span>
          </h2>

          <div className="flex flex-wrap justify-center gap-8 md:gap-16">
            {[
              { value: '3',     label: 'Pro Titles' },
              { value: '24/7',  label: 'Open Arena' },
              { value: 'VIP',   label: 'Lounge Access' },
              { value: '∞',     label: 'High-Speed Net' },
            ].map((s) => (
              <div key={s.label} className="text-center">
                <div
                  className="text-4xl md:text-5xl font-bold leading-none"
                  style={{
                    fontFamily: 'var(--font-heading)',
                    background: 'linear-gradient(135deg, #C200FF, #00D4FF)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                  }}
                >
                  {s.value}
                </div>
                <div
                  className="text-xs tracking-[0.25em] text-white/50 mt-1.5 uppercase"
                  style={{ fontFamily: 'var(--font-nav)' }}
                >
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ── Scene 3 – CTA ────────────────────────────────────── */}
        <div
          ref={scene3Ref}
          className="absolute inset-0 flex flex-col items-end justify-end pb-24 pr-8 md:pr-16 pointer-events-none"
          style={{ opacity: 0 }}
        >
          <div className="text-right">
            <p
              className="text-xs tracking-[0.35em] uppercase text-white/40 mb-3"
              style={{ fontFamily: 'var(--font-nav)' }}
            >
              Your second home
            </p>
            <h2
              className="text-3xl md:text-4xl lg:text-5xl uppercase leading-tight"
              style={{
                fontFamily: 'var(--font-heading)',
                color: '#fff',
              }}
            >
              CS2 &bull; DOTA 2<br />
              <span style={{ color: '#C200FF' }}>VALORANT</span>
            </h2>
          </div>
        </div>

        {/* Corner decorations */}
        <div className="absolute top-20 left-6 w-8 h-8 border-t border-l border-purple-500/40 pointer-events-none" />
        <div className="absolute top-20 right-6 w-8 h-8 border-t border-r border-cyan-500/40 pointer-events-none" />
        <div className="absolute bottom-16 left-6 w-8 h-8 border-b border-l border-purple-500/40 pointer-events-none" />
        <div className="absolute bottom-16 right-6 w-8 h-8 border-b border-r border-cyan-500/40 pointer-events-none" />
      </div>
    </section>
  )
}
