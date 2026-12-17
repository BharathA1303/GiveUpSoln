import '@fontsource/anton/latin-400.css'
import '@fontsource/instrument-serif/latin-400-italic.css'
import '@fontsource-variable/unbounded/index.css'
import { useCallback, useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { gsap, ScrollTrigger, useGSAP } from '../lib/gsap'
import { bindNavTheme } from '../lib/navTheme'

/* ================================================================== */
/* Crew themes — each member gets a palette, a typeface and an object  */
/* Roles / stacks / links are placeholders: confirm with the team.     */
/* ================================================================== */

type Theme = {
  name: string
  role: string
  meta: string
  question: string
  answer: string
  /** problem side */
  a: { bg: string; fg: string }
  /** answer side (revealed by the swinging string) */
  b: { bg: string; fg: string }
  dot: string
  string: string
  font: CSSProperties
  object: ReactNode
  linkedin: string
}

const DUCK = (
  <svg viewBox="0 0 96 96" className="h-[clamp(64px,7vw,96px)] w-auto" aria-hidden="true">
    <ellipse cx="50" cy="66" rx="34" ry="22" fill="#facc15" />
    <path d="M18 60c-6-2-10 2-8 8 6 2 10 0 12-3Z" fill="#eab308" />
    <circle cx="58" cy="34" r="18" fill="#facc15" />
    <path d="M74 36c8-1 14 2 14 5s-6 5-14 3Z" fill="#fb923c" />
    <circle cx="63" cy="30" r="3.2" fill="#0b0b10" />
    <circle cx="64" cy="29" r="1" fill="#fff" />
    <ellipse cx="44" cy="58" rx="14" ry="6" fill="#eab308" opacity="0.7" />
    <circle cx="58" cy="16" r="3" fill="none" stroke="#a16207" strokeWidth="2" />
  </svg>
)

const SWATCH = (
  <svg viewBox="0 0 80 112" className="h-[clamp(84px,9vw,118px)] w-auto" aria-hidden="true">
    <rect x="2" y="2" width="76" height="108" rx="6" fill="#fff" />
    <rect x="2" y="2" width="76" height="70" rx="6" fill="#e11d74" />
    <rect x="2" y="60" width="76" height="12" fill="#e11d74" />
    <circle cx="40" cy="12" r="4" fill="#fff" stroke="#be185d" strokeWidth="1.5" />
    <text x="8" y="90" fontSize="9" fontWeight="700" fill="#0b0b10" fontFamily="var(--font-sans)">
      GIVEUP
    </text>
    <text x="8" y="102" fontSize="8" fill="#0b0b10" opacity="0.6" fontFamily="var(--font-mono)">
      E11D74 C
    </text>
  </svg>
)

const CHIP = (
  <svg viewBox="0 0 96 96" className="h-[clamp(68px,7.5vw,100px)] w-auto" aria-hidden="true">
    {[24, 38, 52, 66].map((p) => (
      <g key={p} stroke="#5eead4" strokeWidth="3" strokeLinecap="round">
        <path d={`M${p + 3} 14v-8`} />
        <path d={`M${p + 3} 82v8`} />
        <path d={`M14 ${p + 3}h-8`} />
        <path d={`M82 ${p + 3}h8`} />
      </g>
    ))}
    <rect x="14" y="14" width="68" height="68" rx="12" fill="#0b1416" stroke="#5eead4" strokeWidth="2.5" />
    <rect x="28" y="28" width="40" height="40" rx="7" fill="#134e4a" />
    <text x="48" y="54" textAnchor="middle" fontSize="17" fontWeight="700" fill="#99f6e4" fontFamily="var(--font-sans)">
      AI
    </text>
    <circle cx="48" cy="6" r="3" fill="none" stroke="#5eead4" strokeWidth="2" />
  </svg>
)

const THEMES: Theme[] = [
  {
    name: 'Bharath A',
    role: 'Founder · Engineering',
    meta: 'Founder · Engineering · React · Three.js',
    question: 'Code stuck in review?',
    answer: 'Bharath ships it.',
    a: { bg: '#140a33', fg: '#c4b5fd' },
    b: { bg: '#c4b5fd', fg: '#140a33' },
    dot: '#a78bfa',
    string: 'rgb(255 255 255 / 0.55)',
    font: { fontFamily: 'Anton, var(--font-sans)', textTransform: 'uppercase', letterSpacing: '0.005em', lineHeight: 0.92 },
    object: DUCK,
    linkedin: '#',
  },
  {
    name: 'Sharathi M',
    role: 'Design · Product',
    meta: 'Design · Product · Figma · Motion',
    question: 'UI looking a bit mid?',
    answer: 'Sharathi makes it iconic.',
    a: { bg: '#f6ece6', fg: '#7a1f45' },
    b: { bg: '#e11d74', fg: '#fff1f6' },
    dot: '#f472b6',
    string: 'rgb(122 31 69 / 0.5)',
    font: { fontFamily: '"Instrument Serif", Georgia, serif', fontStyle: 'italic', letterSpacing: '-0.02em', lineHeight: 0.95 },
    object: SWATCH,
    linkedin: '#',
  },
  {
    name: 'Shyam V',
    role: 'Cloud · AI',
    meta: 'Cloud · AI · AWS · DevOps',
    question: 'Servers down at 3 a.m.?',
    answer: 'Shyam’s already on it.',
    a: { bg: '#071012', fg: '#5eead4' },
    b: { bg: '#5eead4', fg: '#042f2e' },
    dot: '#2dd4bf',
    string: 'rgb(94 234 212 / 0.6)',
    font: { fontFamily: '"Unbounded Variable", var(--font-sans)', fontWeight: 650, letterSpacing: '-0.04em', lineHeight: 1.02 },
    object: CHIP,
    linkedin: '#',
  },
]

/* ================================================================== */
/* Pendulum physics                                                    */
/* ================================================================== */

const K = (2 * Math.PI / 5.6) ** 2 // ≈ 5.6 s period (small-angle)
const AMP = (62 * Math.PI) / 180 // target swing amplitude
const TARGET_E = K * (1 - Math.cos(AMP))
const DAMP = 0.06
const PUMP = 0.35
const BIG = 5000

/* ================================================================== */
/* Section                                                             */
/* ================================================================== */

/**
 * Who's Behind — a swinging object whose string is a live diagonal wipe:
 * the problem on one side, the crew member's answer on the other.
 * Drag the object to fling it. Physics only runs while on screen.
 */
export function Team() {
  const root = useRef<HTMLElement>(null)
  const stage = useRef<HTMLDivElement>(null)
  const layerB = useRef<HTMLDivElement>(null)
  const bob = useRef<HTMLDivElement>(null)
  const [idx, setIdx] = useState(0)
  const touched = useRef(0) // last user interaction (ms)
  const phys = useRef({ phi: 0.9, w: 0, drag: false, lastPhi: 0, lastT: 0, crossings: 0 })

  const t = THEMES[idx]

  const go = useCallback((i: number, byUser = false) => {
    if (byUser) touched.current = performance.now()
    setIdx(i)
    phys.current.w += phys.current.phi > 0 ? -1.4 : 1.4 // kick on change
    phys.current.crossings = 0
  }, [])

  /* text swap animation on theme change */
  useEffect(() => {
    const el = stage.current
    if (!el) return
    gsap.fromTo(
      el.querySelectorAll('[data-say]'),
      { yPercent: 40, autoAlpha: 0 },
      { yPercent: 0, autoAlpha: 1, duration: 0.8, ease: 'expo.out', stagger: 0.05 },
    )
    gsap.fromTo(bob.current!.querySelector('[data-obj]'), { scale: 0.4, autoAlpha: 0 }, { scale: 1, autoAlpha: 1, duration: 0.9, ease: 'back.out(2)' })
  }, [idx])

  useGSAP(
    () => {
      const el = root.current!
      const st = stage.current!
      bindNavTheme(el, 'dark', 'dark')

      gsap.from(st, {
        scale: 0.94,
        borderRadius: 60,
        autoAlpha: 0,
        duration: 1.4,
        ease: 'expo.out',
        scrollTrigger: { trigger: el, start: 'top 70%', toggleActions: 'play none none reverse' },
      })

      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches

      /* ---- render ---- */
      const render = () => {
        const { phi } = phys.current
        const W = st.clientWidth
        const H = st.clientHeight
        const px = W * 0.5
        const py = -H * 0.06
        // direction of the string and its normal
        const dx = -Math.sin(phi)
        const dy = Math.cos(phi)
        const nx = Math.cos(phi)
        const ny = Math.sin(phi)
        const p1 = [px - dx * BIG, py - dy * BIG]
        const p2 = [px + dx * BIG, py + dy * BIG]
        const p3 = [p2[0] - nx * BIG, p2[1] - ny * BIG]
        const p4 = [p1[0] - nx * BIG, p1[1] - ny * BIG]
        layerB.current!.style.clipPath = `polygon(${p1[0]}px ${p1[1]}px, ${p2[0]}px ${p2[1]}px, ${p3[0]}px ${p3[1]}px, ${p4[0]}px ${p4[1]}px)`
        bob.current!.style.transform = `translate3d(${px}px, ${py}px, 0) rotate(${phi}rad)`
      }

      /* ---- physics tick ---- */
      const tick = (_time: number, deltaMs: number) => {
        const p = phys.current
        const dt = Math.min(deltaMs / 1000, 1 / 30)
        if (!p.drag && !reduce) {
          const E = 0.5 * p.w * p.w + K * (1 - Math.cos(p.phi))
          let acc = -K * Math.sin(p.phi) - DAMP * p.w
          if (E < TARGET_E) acc += PUMP * Math.sign(p.w || 1)
          p.w += acc * dt
          const prev = p.phi
          p.phi += p.w * dt
          // auto-advance after a few swings if nobody is playing with it
          if (Math.sign(prev) !== Math.sign(p.phi)) {
            p.crossings += 1
            if (p.crossings >= 5 && performance.now() - touched.current > 20000) {
              p.crossings = 0
              setIdx((i) => (i + 1) % THEMES.length)
            }
          }
        }
        render()
      }

      let running = false
      const start = () => {
        if (running) return
        running = true
        gsap.ticker.add(tick)
      }
      const stop = () => {
        running = false
        gsap.ticker.remove(tick)
      }
      render()
      ScrollTrigger.create({
        trigger: el,
        start: 'top bottom',
        end: 'bottom top',
        onToggle: (s) => (s.isActive ? start() : stop()),
      })

      /* ---- drag & fling ---- */
      const obj = bob.current!.querySelector('[data-grab]') as HTMLElement
      const angleAt = (e: PointerEvent) => {
        const r = st.getBoundingClientRect()
        const x = e.clientX - r.left - r.width * 0.5
        const y = e.clientY - r.top + r.height * 0.06
        return Math.atan2(-x, y)
      }
      const down = (e: PointerEvent) => {
        const p = phys.current
        p.drag = true
        p.lastPhi = angleAt(e)
        p.lastT = performance.now()
        touched.current = performance.now()
        obj.setPointerCapture(e.pointerId)
        obj.style.cursor = 'grabbing'
      }
      const move = (e: PointerEvent) => {
        const p = phys.current
        if (!p.drag) return
        const a = gsap.utils.clamp(-1.35, 1.35, angleAt(e))
        const now = performance.now()
        const dt = Math.max((now - p.lastT) / 1000, 1 / 120)
        p.w = gsap.utils.clamp(-6, 6, (a - p.lastPhi) / dt)
        p.phi = a
        p.lastPhi = a
        p.lastT = now
        render()
      }
      const up = () => {
        phys.current.drag = false
        obj.style.cursor = 'grab'
      }
      obj.addEventListener('pointerdown', down)
      obj.addEventListener('pointermove', move)
      obj.addEventListener('pointerup', up)
      obj.addEventListener('pointercancel', up)

      return () => {
        stop()
        obj.removeEventListener('pointerdown', down)
        obj.removeEventListener('pointermove', move)
        obj.removeEventListener('pointerup', up)
        obj.removeEventListener('pointercancel', up)
      }
    },
    { scope: root },
  )

  const bigText = 'text-[clamp(3rem,10vw,9.5rem)] md:text-[clamp(3.5rem,8.6vw,10rem)]'
  const bigTextWide = 'text-[clamp(2.1rem,7vw,5rem)] md:text-[clamp(2.4rem,5.6vw,6.6rem)]'
  const sizeCls = idx === 2 ? bigTextWide : bigText

  const renderLayer = (side: 'a' | 'b') => {
    const c = t[side]
    return (
      <div aria-hidden="true" className="absolute inset-0 transition-colors duration-700" style={{ background: c.bg, color: c.fg }}>
        <div className="absolute inset-x-[6%] top-[30%] text-center md:top-[32%]">
          <p data-say className={`mx-auto max-w-[14ch] ${sizeCls}`} style={t.font}>
            {side === 'a' ? t.question : t.answer}
          </p>
        </div>
        <p
          data-say
          className="absolute inset-x-0 bottom-[17%] text-center font-mono text-[10px] tracking-[0.28em] uppercase opacity-70 md:bottom-[15%] md:text-[11px]"
        >
          {t.meta}
        </p>
      </div>
    )
  }

  return (
    <section
      ref={root}
      id="whos-behind"
      aria-labelledby="team-title"
      className="relative bg-frame px-2.5 pb-2.5 md:px-3 md:pb-3"
    >
      <h2 id="team-title" className="sr-only">
        Who&apos;s behind GiveUp Solutions
      </h2>
      <p className="sr-only">
        {THEMES.map((m) => `${m.name}, ${m.role}.`).join(' ')}
      </p>

      <div
        ref={stage}
        className="relative h-[100svh] min-h-[600px] touch-pan-y overflow-hidden rounded-[22px] select-none md:rounded-[30px]"
      >
        {renderLayer('a')}
        <div ref={layerB} className="absolute inset-0 will-change-[clip-path]">
          {renderLayer('b')}
        </div>

        {/* pendulum: pivot sits just above the stage */}
        <div ref={bob} aria-hidden="true" className="pointer-events-none absolute top-0 left-0 z-20 will-change-transform" style={{ transformOrigin: '0 0' }}>
          <div className="absolute top-0 left-[-0.5px] w-px transition-colors duration-700" style={{ height: '58svh', background: t.string }} />
          <div
            data-grab
            className="pointer-events-auto absolute left-0 cursor-grab touch-none"
            style={{ top: '58svh', transform: 'translate(-50%, -6px)' }}
          >
            <div data-obj className="drop-shadow-[0_18px_16px_rgb(0_0_0/0.35)]">
              {t.object}
            </div>
          </div>
        </div>

        {/* chrome: label · CTA · tabs (never clipped) */}
        <div className="pointer-events-none absolute inset-0 z-30">
          <div className="absolute top-5 left-5 flex items-center gap-2.5 md:top-7 md:left-7">
            <span className="grid size-7 place-items-center rounded-lg bg-white/90 font-mono text-[11px] font-bold text-ink">
              {t.name[0]}
            </span>
            <span className="rounded-full bg-black/30 px-3 py-1.5 text-[12px] text-white/90 backdrop-blur-md">
              who&apos;s behind <span className="text-white/50">· {t.role.toLowerCase()}</span>
            </span>
          </div>

          <a
            href={t.linkedin}
            className="pointer-events-auto absolute top-5 right-5 hidden rounded-full px-4 py-2 text-[12px] font-semibold transition-colors duration-700 md:top-7 md:right-7 md:block"
            style={{ background: t.dot, color: '#0b0b10' }}
          >
            Say hi to {t.name.split(' ')[0]} →
          </a>

          <div className="absolute inset-x-0 bottom-5 flex justify-center px-4 md:bottom-7">
            <div role="tablist" aria-label="Crew" className="pointer-events-auto flex gap-1 rounded-full bg-black/45 p-1.5 backdrop-blur-xl">
              {THEMES.map((m, i) => (
                <button
                  key={m.name}
                  role="tab"
                  aria-selected={i === idx}
                  onClick={() => go(i, true)}
                  className={`flex items-center gap-2 rounded-full px-3.5 py-2 text-[12px] font-medium whitespace-nowrap transition-colors duration-300 md:px-4 md:text-[13px] ${
                    i === idx ? 'bg-white text-ink' : 'text-white/75 hover:text-white'
                  }`}
                >
                  <span className="size-1.5 rounded-full" style={{ background: m.dot }} />
                  {m.name}
                </button>
              ))}
            </div>
          </div>

          <p className="absolute right-5 bottom-20 hidden font-mono text-[10px] tracking-[0.2em] text-white/60 uppercase mix-blend-difference md:right-7 md:bottom-8 md:block">
            grab it ↻ fling it
          </p>
        </div>
      </div>
    </section>
  )
}
