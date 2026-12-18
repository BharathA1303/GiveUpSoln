import '@fontsource/anton/latin-400.css'
import '@fontsource/instrument-serif/latin-400-italic.css'
import '@fontsource-variable/unbounded/index.css'
import { useCallback, useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { gsap, useGSAP } from '../lib/gsap'
import { bindNavTheme } from '../lib/navTheme'

/* ================================================================== */
/* Hanging objects — each is drawn with its hang point at top-centre   */
/* ================================================================== */

/** Founder — a rocket, hung by its nose, engine flickering */
const ROCKET = (
  <svg viewBox="0 0 84 168" className="h-[clamp(120px,13vw,170px)] w-auto overflow-visible" aria-hidden="true">
    <defs>
      <linearGradient id="rk-body" x1="0" x2="1">
        <stop offset="0" stopColor="#d4d4de" />
        <stop offset="0.45" stopColor="#ffffff" />
        <stop offset="1" stopColor="#a3a3b5" />
      </linearGradient>
      <linearGradient id="rk-fire" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#fde68a" />
        <stop offset="0.5" stopColor="#fb923c" />
        <stop offset="1" stopColor="#f43f5e" stopOpacity="0" />
      </linearGradient>
    </defs>
    <circle cx="42" cy="5" r="4" fill="none" stroke="#c4b5fd" strokeWidth="2.5" />
    {/* body */}
    <path d="M42 9c16 14 22 36 22 62v38H20V71c0-26 6-48 22-62Z" fill="url(#rk-body)" />
    <path d="M42 9c8 7 13 16 16 26H26c3-10 8-19 16-26Z" fill="#7c3aed" />
    {/* window */}
    <circle cx="42" cy="62" r="11" fill="#2e1065" stroke="#c4b5fd" strokeWidth="3" />
    <circle cx="38.5" cy="58.5" r="3" fill="#fff" opacity="0.7" />
    {/* fins */}
    <path d="M20 84 4 108v14l16-9Z" fill="#7c3aed" />
    <path d="M64 84l16 24v14l-16-9Z" fill="#7c3aed" />
    <path d="M37 96h10v26H37Z" fill="#6d28d9" />
    {/* nozzle + flame */}
    <path d="M28 109h28l-4 9H32Z" fill="#52525b" />
    <path className="rk-flame" d="M32 118h20c0 14-4 30-10 44-6-14-10-30-10-44Z" fill="url(#rk-fire)" />
  </svg>
)

/** Designer — a pencil, hung from its eraser, tip down */
const PENCIL = (
  <svg viewBox="0 0 48 200" className="h-[clamp(140px,15vw,200px)] w-auto overflow-visible" aria-hidden="true">
    <circle cx="24" cy="5" r="4" fill="none" stroke="#be185d" strokeWidth="2.5" />
    {/* eraser + ferrule */}
    <rect x="11" y="9" width="26" height="20" rx="6" fill="#fda4af" />
    <rect x="10" y="27" width="28" height="16" fill="#d4d4d8" />
    <path d="M10 31h28M10 35h28M10 39h28" stroke="#a1a1aa" strokeWidth="1.2" />
    {/* body with facets */}
    <rect x="10" y="43" width="28" height="112" fill="#e11d74" />
    <rect x="10" y="43" width="9" height="112" fill="#f472b6" />
    <rect x="29" y="43" width="9" height="112" fill="#be185d" />
    <text x="24" y="104" transform="rotate(90 24 104)" textAnchor="middle" fontSize="8" fontWeight="700" letterSpacing="2" fill="#fff" fontFamily="var(--font-mono)">
      GIVEUP·HB
    </text>
    {/* sharpened wood + graphite */}
    <path d="M10 155h28l-14 34Z" fill="#f5d0a9" />
    <path d="M10 155c3 3 6 3 9 0 3 3 7 3 10 0 3 3 6 3 9 0" fill="#e11d74" />
    <path d="M19.6 178h8.8L24 189Z" fill="#27272a" />
  </svg>
)

/** Cloud engineer — a cloud with a live upload arrow */
const CLOUD = (
  <svg viewBox="0 0 160 112" className="h-[clamp(84px,9vw,118px)] w-auto overflow-visible" aria-hidden="true">
    <defs>
      <linearGradient id="cl-g" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#ffffff" />
        <stop offset="1" stopColor="#a5f3fc" />
      </linearGradient>
    </defs>
    <circle cx="80" cy="5" r="4" fill="none" stroke="#2dd4bf" strokeWidth="2.5" />
    <path d="M80 9v10" stroke="#2dd4bf" strokeWidth="2" />
    <path
      d="M42 100a30 30 0 0 1-3-60 36 36 0 0 1 68-8 30 30 0 0 1 16 68Z"
      fill="url(#cl-g)"
      stroke="#5eead4"
      strokeWidth="2"
    />
    <g className="cl-arrow">
      <path d="M80 82V54" stroke="#0f766e" strokeWidth="7" strokeLinecap="round" />
      <path d="M67 66l13-13 13 13" stroke="#0f766e" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </g>
  </svg>
)

/* ================================================================== */
/* Crew themes. Roles / stacks / links are placeholders.               */
/* ================================================================== */

type Theme = {
  name: string
  role: string
  meta: string
  question: [string, string]
  answer: [string, string]
  a: { bg: string; fg: string } // problem side
  b: { bg: string; fg: string } // answer side
  accent: string
  string: string
  font: CSSProperties
  size: string
  object: ReactNode
  linkedin: string
  /** optional headshot URL — falls back to a monogram */
  photo?: string
}

const THEMES: Theme[] = [
  {
    name: 'Bharath A',
    role: 'Founder · Engineering',
    meta: 'Founder · Engineering · React · Three.js',
    question: ['Idea stuck in', 'the backlog?'],
    answer: ['Bharath', 'launches it.'],
    a: { bg: '#140a33', fg: '#c4b5fd' },
    b: { bg: '#c4b5fd', fg: '#140a33' },
    accent: '#a78bfa',
    string: 'rgb(196 181 253 / 0.75)',
    font: { fontFamily: 'Anton, var(--font-sans)', textTransform: 'uppercase', letterSpacing: '0.01em', lineHeight: 0.95 },
    size: 'text-[clamp(3.2rem,13vw,6rem)] md:text-[clamp(4rem,9vw,10.5rem)]',
    object: ROCKET,
    linkedin: '#',
  },
  {
    name: 'Sharathi M',
    role: 'Design · Product',
    meta: 'Design · Product · Figma · Motion',
    question: ['UI looking', 'a bit mid?'],
    answer: ['Sharathi makes', 'it iconic.'],
    a: { bg: '#f6ece6', fg: '#7a1f45' },
    b: { bg: '#e11d74', fg: '#fff1f6' },
    accent: '#f472b6',
    string: 'rgb(122 31 69 / 0.55)',
    font: { fontFamily: '"Instrument Serif", Georgia, serif', fontStyle: 'italic', letterSpacing: '-0.02em', lineHeight: 0.98 },
    size: 'text-[clamp(3rem,12vw,5.6rem)] md:text-[clamp(4rem,8.4vw,10rem)]',
    object: PENCIL,
    linkedin: '#',
  },
  {
    name: 'Shyam V',
    role: 'Cloud · AI',
    meta: 'Cloud · AI · AWS · DevOps',
    question: ['Servers down', 'at 3 a.m.?'],
    answer: ['Shyam’s already', 'on it.'],
    a: { bg: '#071012', fg: '#5eead4' },
    b: { bg: '#5eead4', fg: '#042f2e' },
    accent: '#2dd4bf',
    string: 'rgb(94 234 212 / 0.7)',
    font: { fontFamily: '"Unbounded Variable", var(--font-sans)', fontWeight: 650, letterSpacing: '-0.045em', lineHeight: 1.04 },
    size: 'text-[clamp(1.7rem,7.2vw,3.4rem)] md:text-[clamp(2.2rem,5.2vw,6.2rem)]',
    object: CLOUD,
    linkedin: '#',
  },
]

/* ================================================================== */
/* Pendulum geometry & physics                                         */
/* ================================================================== */

/**
 * The pivot sits far above the stage on a very long string, so the
 * object travels almost purely left ↔ right. The swing amplitude is
 * derived from the stage's aspect ratio so the wipe line fully clears
 * the screen at both extremes.
 */
const PIVOT_UP = 2.6 // pivot height above the stage, in stage-heights
const REST_Y = 0.6 // where the object rests, as a fraction of stage height
const PERIOD = 5.2 // seconds per full swing
const K = (2 * Math.PI / PERIOD) ** 2
const DAMP = 0.08
const PUMP = 0.12
const BIG = 20000

/* ================================================================== */
/* Avatar — headshot if provided, otherwise a monogram                 */
/* ================================================================== */

const initials = (name: string) =>
  name
    .split(' ')
    .map((w) => w[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()

function Avatar({ m, className = '', spin = false }: { m: Theme; className?: string; spin?: boolean }) {
  return (
    <span className={`relative grid shrink-0 place-items-center rounded-full ${className}`}>
      {spin && (
        <span
          className="spin-slow absolute -inset-[3px] rounded-full"
          style={{ background: `conic-gradient(from 0deg, ${m.accent}, transparent 55%, ${m.accent})` }}
        />
      )}
      <span
        className="relative grid h-full w-full place-items-center overflow-hidden rounded-full font-semibold tracking-[-0.02em]"
        style={{ background: m.a.bg, color: m.accent, boxShadow: `inset 0 0 0 1.5px ${m.accent}55` }}
      >
        {m.photo ? <img src={m.photo} alt="" className="h-full w-full object-cover" /> : initials(m.name)}
      </span>
    </span>
  )
}

/* ================================================================== */
/* Section                                                             */
/* ================================================================== */

export function Team() {
  const root = useRef<HTMLElement>(null)
  const stage = useRef<HTMLDivElement>(null)
  const layerB = useRef<HTMLDivElement>(null)
  const bob = useRef<HTMLDivElement>(null)
  const objRef = useRef<HTMLDivElement>(null)
  const [idx, setIdx] = useState(0)
  const touched = useRef(0)
  const phys = useRef({ phi: 0, w: 0, amp: 0.3, drag: false, lastPhi: 0, lastT: 0, crossings: 0 })

  const t = THEMES[idx]

  const select = useCallback((i: number, byUser: boolean) => {
    if (byUser) touched.current = performance.now()
    phys.current.crossings = 0
    setIdx(i)
  }, [])

  /* swap animation when the member changes */
  const first = useRef(true)
  useEffect(() => {
    if (first.current) {
      first.current = false
      return
    }
    const el = stage.current
    if (!el) return
    gsap.fromTo(
      el.querySelectorAll('[data-say]'),
      { yPercent: 45, autoAlpha: 0 },
      { yPercent: 0, autoAlpha: 1, duration: 0.9, ease: 'expo.out', stagger: 0.06, overwrite: true },
    )
    gsap.fromTo(objRef.current, { y: -60, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 1.1, ease: 'elastic.out(1, 0.45)', overwrite: true })
  }, [idx])

  useGSAP(
    () => {
      const el = root.current!
      const st = stage.current!
      const lb = layerB.current!
      const pend = bob.current!
      const grab = objRef.current!
      bindNavTheme(el, 'dark', 'dark')

      gsap.from(st, {
        scale: 0.95,
        autoAlpha: 0,
        duration: 1.4,
        ease: 'expo.out',
        scrollTrigger: { trigger: el, start: 'top 75%', toggleActions: 'play none none reverse' },
      })

      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches

      /* ---- geometry (recomputed on resize) ---- */
      let W = 0
      let H = 0
      let px = 0
      let py = 0
      let L = 0
      const measure = () => {
        W = st.clientWidth
        H = st.clientHeight
        px = W / 2
        py = -H * PIVOT_UP
        L = H * (PIVOT_UP + REST_Y)
        // angle at which the line reaches past the bottom corner (+8% margin)
        const reach = Math.atan((W / 2) * 1.08 / (H - py))
        phys.current.amp = reach * 1.06
        pend.style.setProperty('--len', `${L}px`)
      }

      /* ---- render one frame ---- */
      const render = () => {
        const { phi } = phys.current
        const dx = -Math.sin(phi)
        const dy = Math.cos(phi)
        const nx = Math.cos(phi)
        const ny = Math.sin(phi)
        const ax = px - dx * BIG
        const ay = py - dy * BIG
        const bx = px + dx * BIG
        const by = py + dy * BIG
        lb.style.clipPath = `polygon(${ax}px ${ay}px, ${bx}px ${by}px, ${bx - nx * BIG}px ${by - ny * BIG}px, ${ax - nx * BIG}px ${ay - ny * BIG}px)`
        pend.style.transform = `translate3d(${px}px, ${py}px, 0) rotate(${phi}rad)`
      }

      /* ---- physics ---- */
      const phone = window.matchMedia('(max-width: 767px)').matches
      let frame = 0
      const tick = (_t: number, deltaMs: number) => {
        const p = phys.current
        if (p.drag || reduce) return
        const dt = Math.min(deltaMs / 1000, 1 / 30)
        const targetE = K * (1 - Math.cos(p.amp))
        const E = 0.5 * p.w * p.w + K * (1 - Math.cos(p.phi))
        let acc = -K * Math.sin(p.phi) - DAMP * p.w
        // keep it swinging at the target amplitude (gentle motor)
        if (E < targetE) acc += PUMP * Math.sign(p.w || 1)
        // after a hard fling, bleed energy back down to the normal swing
        else if (E > targetE * 1.4) acc -= 0.9 * p.w
        p.w += acc * dt
        const prev = p.phi
        p.phi += p.w * dt
        // hard stop just past the target so it never flies up
        const limit = p.amp * 1.15
        if (Math.abs(p.phi) > limit) {
          p.phi = Math.sign(p.phi) * limit
          p.w *= -0.35
        }
        if (Math.sign(prev) !== Math.sign(p.phi)) {
          p.crossings += 1
          if (p.crossings >= 6 && performance.now() - touched.current > 20000) {
            p.crossings = 0
            setIdx((i) => (i + 1) % THEMES.length)
          }
        }
        // phones: repaint the full-screen wipe every other frame (motion stays smooth)
        if (!phone || (frame = (frame + 1) % 2) === 0) render()
      }

      /* ---- run only while visible (robust: IntersectionObserver) ---- */
      let running = false
      const start = () => {
        if (running) return
        running = true
        gsap.ticker.add(tick)
      }
      const stop = () => {
        if (!running) return
        running = false
        gsap.ticker.remove(tick)
      }
      measure()
      phys.current.phi = phys.current.amp // start at one extreme
      phys.current.w = 0
      render()
      const io = new IntersectionObserver(([e]) => (e.isIntersecting ? start() : stop()), { threshold: 0 })
      io.observe(st)
      const ro = new ResizeObserver(() => {
        measure()
        render()
      })
      ro.observe(st)

      /* ---- drag & fling ---- */
      const angleAt = (e: PointerEvent) => {
        const r = st.getBoundingClientRect()
        const x = e.clientX - r.left - px
        const y = e.clientY - r.top - py
        return Math.atan2(-x, y)
      }
      const end = () => {
        const p = phys.current
        if (!p.drag) return
        p.drag = false
        grab.style.cursor = 'grab'
      }
      const down = (e: PointerEvent) => {
        const p = phys.current
        p.drag = true
        p.lastPhi = angleAt(e)
        p.lastT = performance.now()
        p.w = 0
        touched.current = performance.now()
        grab.setPointerCapture(e.pointerId)
        grab.style.cursor = 'grabbing'
      }
      const move = (e: PointerEvent) => {
        const p = phys.current
        if (!p.drag) return
        const lim = p.amp * 1.15
        const a = gsap.utils.clamp(-lim, lim, angleAt(e))
        const now = performance.now()
        const dt = Math.max((now - p.lastT) / 1000, 1 / 120)
        p.w = gsap.utils.clamp(-2.5, 2.5, (a - p.lastPhi) / dt)
        p.phi = a
        p.lastPhi = a
        p.lastT = now
        render()
      }
      grab.addEventListener('pointerdown', down)
      grab.addEventListener('pointermove', move)
      grab.addEventListener('pointerup', end)
      grab.addEventListener('pointercancel', end)
      grab.addEventListener('lostpointercapture', end)
      window.addEventListener('blur', end)

      return () => {
        stop()
        io.disconnect()
        ro.disconnect()
        grab.removeEventListener('pointerdown', down)
        grab.removeEventListener('pointermove', move)
        grab.removeEventListener('pointerup', end)
        grab.removeEventListener('pointercancel', end)
        grab.removeEventListener('lostpointercapture', end)
        window.removeEventListener('blur', end)
      }
    },
    { scope: root },
  )

  const renderLayer = (side: 'a' | 'b') => {
    const c = t[side]
    const lines = side === 'a' ? t.question : t.answer
    return (
      <div aria-hidden="true" className="absolute inset-0 transition-colors duration-700" style={{ background: c.bg, color: c.fg }}>
        <div className="absolute inset-x-0 top-[22%] bottom-[34%] flex items-center justify-center px-[4%] md:top-[18%] md:bottom-[30%]">
          <p className={`text-center ${t.size}`} style={t.font}>
            {lines.map((l) => (
              <span key={l} data-say className="block whitespace-nowrap">
                {l}
              </span>
            ))}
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
    <section ref={root} id="whos-behind" aria-labelledby="team-title" className="relative bg-frame px-2.5 pb-2.5 md:px-3 md:pb-3">
      <h2 id="team-title" className="sr-only">
        Who&apos;s behind GiveUp Solutions
      </h2>
      <p className="sr-only">{THEMES.map((m) => `${m.name}, ${m.role}.`).join(' ')}</p>

      <div
        ref={stage}
        className="relative h-[100svh] min-h-[600px] touch-pan-y overflow-hidden rounded-[22px] select-none md:rounded-[30px]"
      >
        {renderLayer('a')}
        <div ref={layerB} className="absolute inset-0 will-change-[clip-path]">
          {renderLayer('b')}
        </div>

        {/* pendulum — pivot far above the stage; only the lower string is visible */}
        <div ref={bob} aria-hidden="true" className="pointer-events-none absolute top-0 left-0 z-20 will-change-transform" style={{ transformOrigin: '0 0' }}>
          <div className="absolute top-0 left-[-0.75px] w-[1.5px] transition-colors duration-700" style={{ height: 'var(--len)', background: t.string }} />
          <div className="absolute left-0" style={{ top: 'var(--len)' }}>
            <div
              ref={objRef}
              className="pointer-events-auto -translate-x-1/2 cursor-grab touch-none drop-shadow-[0_22px_18px_rgb(0_0_0/0.35)]"
              style={{ marginTop: -2 }}
            >
              {t.object}
            </div>
          </div>
        </div>

        {/* chrome — never clipped */}
        <div className="pointer-events-none absolute inset-0 z-30">
          <div className="pointer-events-auto absolute top-[88px] left-1/2 flex -translate-x-1/2 items-center gap-3 rounded-full bg-black/40 py-1.5 pr-4 pl-1.5 whitespace-nowrap backdrop-blur-md md:top-7 md:left-7 md:translate-x-0">
            <div className="flex -space-x-2.5">
              {THEMES.map((m, i) => (
                <button
                  key={m.name}
                  type="button"
                  aria-label={`Show ${m.name}`}
                  onClick={() => select(i, true)}
                  className="relative rounded-full ring-2 ring-black/60 transition-transform duration-500 ease-out hover:-translate-y-1"
                  style={{ zIndex: i === idx ? 3 : 2 - i, transform: i === idx ? 'translateY(-3px) scale(1.08)' : undefined }}
                >
                  <Avatar m={m} className={`size-8 text-[11px] ${i === idx ? '' : 'opacity-60 grayscale-[0.4]'}`} />
                </button>
              ))}
            </div>
            <span className="text-[12px] leading-tight text-white/90">
              Who&apos;s behind
              <span className="block font-mono text-[9px] tracking-[0.2em] text-white/50 uppercase">
                {THEMES.length} humans · 1 crew
              </span>
            </span>
          </div>

          <a
            href={t.linkedin}
            className="pointer-events-auto absolute top-5 right-5 hidden rounded-full px-4 py-2 text-[12px] font-semibold text-ink transition-colors duration-700 md:top-7 md:right-7 md:block"
            style={{ background: t.accent }}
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
                  onClick={() => select(i, true)}
                  className={`flex items-center gap-2 rounded-full px-3.5 py-2 text-[12px] font-medium whitespace-nowrap transition-colors duration-300 md:px-4 md:text-[13px] ${
                    i === idx ? 'bg-white text-ink' : 'text-white/75 hover:text-white'
                  }`}
                >
                  <Avatar m={m} className="-my-1 -ml-1.5 size-6 text-[9px]" />
                  {m.name}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
