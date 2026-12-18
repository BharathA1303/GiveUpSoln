import { useEffect, useRef, type CSSProperties } from 'react'
import { siPostgresql, siPython, siReact } from 'simple-icons'
import { gsap } from '../lib/gsap'
import { TechLogo } from './TechLogo'

/** The three layers of every product we build (bottom → top). */
const SLABS = [
  { key: 'cloud', label: 'Cloud', tag: 'Infra', top: '#5eead4', side: '#0f766e' },
  { key: 'code', label: 'Code', tag: 'API', top: '#c4b5fd', side: '#5b21b6' },
  { key: 'design', label: 'Design', tag: 'UI', top: '#f9a8d4', side: '#be185d' },
]
const PHASES = ['Designing', 'Building', 'Shipping', 'Scaling']

/**
 * Hero card — "Product Studio" reactor.
 * Design / Code / Cloud slabs float apart (exploded view), snap together as a
 * scan beam rises, "Shipped" pops, repeat — narrated by a phase ticker.
 * Transform/opacity-only CSS; pauses whenever the card is off screen.
 * Sized in em from the ring's --card-w, so it scales cleanly on phones.
 * This exact element later becomes the front card of the service ring.
 */
export function StudioCard() {
  const tiltRef = useRef<HTMLDivElement>(null)

  /* subtle pointer tilt + glare (desktop) */
  useEffect(() => {
    const el = tiltRef.current
    if (!el) return
    // pause every loop while off screen
    const io = new IntersectionObserver(([e]) => el.toggleAttribute('data-live', e.isIntersecting))
    io.observe(el)
    if (window.matchMedia('(hover: none)').matches) return () => io.disconnect()

    const rx = gsap.quickTo(el, 'rotationX', { duration: 0.8, ease: 'power3.out' })
    const ry = gsap.quickTo(el, 'rotationY', { duration: 0.8, ease: 'power3.out' })
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect()
      const px = (e.clientX - r.left) / r.width
      const py = (e.clientY - r.top) / r.height
      rx((0.5 - py) * 8)
      ry((px - 0.5) * 10)
      el.style.setProperty('--mx', `${px * 100}%`)
      el.style.setProperty('--my', `${py * 100}%`)
    }
    const leave = () => {
      rx(0)
      ry(0)
      el.style.setProperty('--mx', '70%')
      el.style.setProperty('--my', '10%')
    }
    el.addEventListener('pointermove', move)
    el.addEventListener('pointerleave', leave)
    return () => {
      io.disconnect()
      el.removeEventListener('pointermove', move)
      el.removeEventListener('pointerleave', leave)
    }
  }, [])

  return (
    <div
      ref={tiltRef}
      className="studio relative h-full w-full"
      style={{ transformStyle: 'preserve-3d', fontSize: 'calc(var(--card-w, 300px) * 0.045)' }}
    >
      {/* holographic border: a conic layer spinning (transform only) behind the card */}
      <div className="relative h-full w-full overflow-hidden rounded-[1.6em] p-[1.5px] shadow-[0_2em_4em_-1.5em_rgb(76_29_149/0.9)]">
        <div className="studio-holo absolute top-1/2 left-1/2 aspect-square w-[170%]" />

        <div className="relative flex h-full w-full flex-col overflow-hidden rounded-[calc(1.6em-1.5px)] bg-[linear-gradient(165deg,#3b1690_0%,#24095e_48%,#160438_100%)] p-[1.25em] text-white">
          {/* glare + ambient */}
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_var(--mx,70%)_var(--my,10%),rgb(255_255_255/0.14),transparent_45%)]" />
          <div className="pointer-events-none absolute top-[18%] left-1/2 h-[55%] w-[90%] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(167_139_250/0.35),transparent)]" />

          {/* header */}
          <div className="relative z-10 flex items-center justify-between">
            <span className="flex items-center gap-[0.45em] rounded-full border border-white/15 bg-white/[0.07] px-[0.75em] py-[0.35em] text-[0.68em] font-semibold tracking-wide">
              <span className="studio-pulse size-[0.5em] rounded-full bg-[#c4ff5a]" /> Build · Ship · Scale
            </span>
            <span className="font-mono text-[0.62em] text-white/50">v1.0</span>
          </div>

          {/* ---------- reactor ---------- */}
          <div className="relative z-10 flex min-h-0 flex-1 items-center justify-center">
            <div className="relative aspect-square w-[78%]">
              {/* floor ring */}
              <div className="absolute top-[64%] left-1/2 h-[26%] w-[86%] -translate-x-1/2 -translate-y-1/2 rounded-[50%] border border-white/15 bg-[radial-gradient(closest-side,rgb(196_181_253/0.25),transparent)]" />

              {/* isometric stack */}
              <div className="absolute inset-0 grid place-items-center">
                <div className="iso relative size-[46%]">
                  {SLABS.map((s, i) => (
                    <div
                      key={s.key}
                      className="slab absolute inset-0"
                      style={{ ['--zx' as string]: `${i * 2.7}em`, ['--za' as string]: `${i * 0.52}em` }}
                    >
                      {/* thickness: a few stacked layers */}
                      {[0, 1, 2].map((k) => (
                        <div
                          key={k}
                          className="absolute inset-0 rounded-[0.55em]"
                          style={{ transform: `translateZ(${k * 0.12}em)`, background: s.side, opacity: 0.85 }}
                        />
                      ))}
                      <div
                        className="slab-top absolute inset-0 flex items-end justify-start rounded-[0.55em] border border-white/40 p-[0.45em]"
                        style={{
                          transform: 'translateZ(0.36em)',
                          background: `linear-gradient(135deg, ${s.top}, ${s.side})`,
                          ['--glow' as string]: s.top,
                        }}
                      >
                        <span className="font-mono text-[0.78em] leading-none font-bold tracking-[0.08em] text-white uppercase drop-shadow-[0_1px_2px_rgb(0_0_0/0.35)]">
                          {s.label}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* scan beam (rises while the layers lock together) */}
              <div className="studio-beam pointer-events-none absolute left-1/2 h-[18%] w-[70%] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(255_255_255/0.85),rgb(196_181_253/0.35)_45%,transparent)]" />

              {/* exploded-view callouts */}
              {SLABS.map((s, i) => (
                <span
                  key={s.key}
                  className="studio-tag absolute flex items-center gap-[0.35em] rounded-full border border-white/20 bg-[#1a0748]/80 px-[0.55em] py-[0.2em] font-mono text-[0.55em] whitespace-nowrap"
                  style={{ top: `${66 - i * 25}%`, [i % 2 ? 'left' : 'right']: '-6%', animationDelay: `${i * 0.08}s` } as CSSProperties}
                >
                  <span className="size-[0.55em] rounded-full" style={{ background: s.top }} />
                  {s.tag}
                </span>
              ))}

              {/* shipped badge */}
              <span className="studio-ship absolute top-[6%] left-1/2 flex items-center gap-[0.4em] rounded-full bg-[#c4ff5a] px-[0.7em] py-[0.3em] text-[0.62em] font-bold whitespace-nowrap text-[#0b0b10] shadow-[0_0.6em_1.4em_-0.4em_rgb(196_255_90/0.8)]">
                <svg viewBox="0 0 24 24" className="size-[1.1em]" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                  <path d="m5 12 5 5 9-10" />
                </svg>
                Shipped
              </span>
            </div>
          </div>

          {/* phase ticker */}
          <div className="relative z-10 mb-[0.9em]">
            <div className="flex items-baseline justify-between font-mono text-[0.58em] tracking-[0.14em] text-white/55 uppercase">
              <span className="relative block h-[1.3em] w-[9em] overflow-hidden">
                {PHASES.map((p, i) => (
                  <span key={p} className="studio-phase absolute inset-0 text-white" style={{ animationDelay: `${i * 2}s` }}>
                    {p}…
                  </span>
                ))}
              </span>
              <span>idea → live</span>
            </div>
            <div className="mt-[0.45em] grid grid-cols-4 gap-[0.3em]">
              {PHASES.map((p, i) => (
                <span key={p} className="h-[0.2em] overflow-hidden rounded-full bg-white/15">
                  <span className="studio-seg block h-full origin-left rounded-full bg-[linear-gradient(90deg,#c4b5fd,#f0abfc)]" style={{ animationDelay: `${i * 2}s` }} />
                </span>
              ))}
            </div>
          </div>

          {/* copy */}
          <div className="relative z-10">
            <h3 className="text-[1.6em] leading-tight font-semibold tracking-[-0.03em]">Product Studio</h3>
            <p className="mt-[0.3em] text-[0.72em] leading-[1.45] text-white/70">From napkin sketch to production — designed, built and scaled by one crew.</p>
          </div>

          {/* stack + CTA */}
          <div className="relative z-10 mt-[0.9em] flex items-center justify-between">
            <div className="flex gap-1.5">
              <TechLogo icon={siReact} color="#61DAFB" size="sm" />
              <TechLogo icon={siPython} color="#FFD43B" size="sm" />
              <TechLogo icon={siPostgresql} color="#9DB7F5" size="sm" />
              <TechLogo text="aws" color="#FF9900" size="sm" />
            </div>
            <a
              href="#lets-cook"
              aria-label="Start a project"
              className="grid size-[2.3em] place-items-center rounded-full bg-white text-ink shadow-[0_6px_20px_-6px_rgba(255,255,255,0.6)] transition-transform hover:scale-110"
            >
              <svg viewBox="0 0 16 16" className="size-[0.9em]" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path d="M3 8h10M9 4l4 4-4 4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
