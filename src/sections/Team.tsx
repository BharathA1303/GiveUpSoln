import '@fontsource/anton/latin-400.css'
import '@fontsource/instrument-serif/latin-400-italic.css'
import '@fontsource-variable/unbounded/index.css'
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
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
/* The crew. Roles / handles / copy are placeholders — edit freely.    */
/* ================================================================== */

type Scene = 'launch' | 'canvas' | 'status'

type Member = {
  name: string
  handle: string
  role: string
  stack: string[]
  question: string
  answer: string
  scene: Scene
  bg: string
  fg: string
  ring: string
  sticker: string
  stickerInk: string
  font: CSSProperties
  qSize: string
  object: ReactNode
}

const CREW: Member[] = [
  {
    name: 'Bharath A',
    handle: 'bharath.builds',
    role: 'Founder · Engineering',
    stack: ['React', 'Three.js', 'Node'],
    question: 'Idea stuck in the backlog?',
    answer: 'Bharath launches it.',
    scene: 'launch',
    bg: 'linear-gradient(165deg, #6d28d9 0%, #2e1065 70%, #1a0838 100%)',
    fg: '#f5f3ff',
    ring: '#a78bfa',
    sticker: '#c4ff5a',
    stickerInk: '#1a0b3d',
    font: { fontFamily: 'Anton, var(--font-sans)', textTransform: 'uppercase', letterSpacing: '0.005em', lineHeight: 0.95 },
    qSize: 'text-[13.5cqw]',
    object: ROCKET,
  },
  {
    name: 'Sharathi M',
    handle: 'sharathi.designs',
    role: 'Design · Product',
    stack: ['Figma', 'Motion', 'Brand'],
    question: 'UI looking a bit mid?',
    answer: 'Sharathi makes it iconic.',
    scene: 'canvas',
    bg: 'linear-gradient(165deg, #ff5c97 0%, #c2185b 70%, #8e0e42 100%)',
    fg: '#fff1f6',
    ring: '#ff8fb8',
    sticker: '#fff1f6',
    stickerInk: '#a3104a',
    font: { fontFamily: '"Instrument Serif", Georgia, serif', fontStyle: 'italic', letterSpacing: '-0.025em', lineHeight: 0.95 },
    qSize: 'text-[14.5cqw]',
    object: PENCIL,
  },
  {
    name: 'Shyam V',
    handle: 'shyam.ships',
    role: 'Cloud · AI',
    stack: ['AWS', 'DevOps', 'LLMs'],
    question: 'Servers down at 3 a.m.?',
    answer: 'Shyam’s already on it.',
    scene: 'status',
    bg: 'linear-gradient(165deg, #5eead4 0%, #14b8a6 60%, #0f766e 100%)',
    fg: '#032421',
    ring: '#5eead4',
    sticker: '#032421',
    stickerInk: '#5eead4',
    font: { fontFamily: '"Unbounded Variable", var(--font-sans)', fontWeight: 700, letterSpacing: '-0.06em', lineHeight: 1 },
    qSize: 'text-[9.6cqw]',
    object: CLOUD,
  },
]

const STORY_MS = 7000

const initials = (name: string) =>
  name
    .split(' ')
    .map((w) => w[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()

/* ================================================================== */
/* Section — "The crew, in 3 stories"                                   */
/* Tap right = next, tap left = back, hold = pause (like the real app). */
/* Every loop inside a story runs only on the story you're watching.    */
/* ================================================================== */

export function Team() {
  const root = useRef<HTMLElement>(null)
  const [active, setActive] = useState(0)
  const [live, setLive] = useState(false)
  const [held, setHeld] = useState(false)
  const [run, setRun] = useState(0)
  const press = useRef({ t: 0, x: 0, w: 0 })
  const lastNav = useRef(0)

  const go = (i: number) => {
    lastNav.current = performance.now()
    setActive(((i % CREW.length) + CREW.length) % CREW.length)
    setRun((r) => r + 1)
  }

  useGSAP(
    () => {
      const el = root.current!
      const q = gsap.utils.selector(root)
      bindNavTheme(el, 'dark', 'dark')
      gsap
        .timeline({ defaults: { ease: 'expo.out' }, scrollTrigger: { trigger: el, start: 'top 70%', toggleActions: 'play none none none' } })
        .fromTo(q('[data-st-in]'), { y: 40, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 1, stagger: 0.07, clearProps: 'transform,opacity,visibility' })
        .fromTo(q('[data-st-deck]'), { y: 90, rotate: -4, autoAlpha: 0 }, { y: 0, rotate: 0, autoAlpha: 1, duration: 1.2, ease: 'back.out(1.3)', clearProps: 'transform,opacity,visibility' }, 0.15)
      const io = new IntersectionObserver(
        ([e]) => {
          el.classList.toggle('is-live', e.isIntersecting)
          setLive(e.isIntersecting)
        },
        { threshold: 0.25 },
      )
      io.observe(el)
      return () => io.disconnect()
    },
    { scope: root },
  )

  /* kinetic entrance of the active story */
  useEffect(() => {
    const card = root.current?.querySelector(`[data-st-card="${active}"]`)
    if (!card) return
    const t = gsap.timeline({ defaults: { ease: 'expo.out' } })
    t.fromTo(card.querySelectorAll('[data-k="q"]'), { yPercent: 110, rotate: 4 }, { yPercent: 0, rotate: 0, duration: 0.8, stagger: 0.07, clearProps: 'transform' }, 0.1)
      .fromTo(card.querySelector('[data-k="a"]'), { scale: 0.3, rotate: -30, autoAlpha: 0 }, { scale: 1, rotate: -4, autoAlpha: 1, duration: 0.8, ease: 'back.out(2.6)' }, 0.5)
      .fromTo(card.querySelectorAll('[data-k="pop"]'), { scale: 0.4, autoAlpha: 0 }, { scale: 1, autoAlpha: 1, duration: 0.7, ease: 'back.out(2.2)', stagger: 0.12, clearProps: 'transform,opacity,visibility' }, 0.15)
      .fromTo(card.querySelectorAll('[data-k="up"]'), { y: 26, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.7, stagger: 0.08, clearProps: 'transform,opacity,visibility' }, 0.65)
    return () => {
      t.kill()
    }
  }, [active, run])

  const paused = !live || held

  const onDown = (e: React.PointerEvent) => {
    if ((e.target as HTMLElement).closest('[data-st-ui]')) return
    const r = (e.currentTarget as HTMLElement).getBoundingClientRect()
    press.current = { t: performance.now(), x: e.clientX - r.left, w: r.width }
    setHeld(true)
  }
  const onUp = () => {
    setHeld(false)
    const p = press.current
    if (!p.t || performance.now() - p.t > 260) return // a hold, not a tap
    p.t = 0
    go(p.x < p.w * 0.32 ? active - 1 : active + 1)
  }

  return (
    <section ref={root} id="whos-behind" aria-labelledby="team-title" className="st relative bg-frame px-2.5 pb-2.5 md:px-3 md:pb-3">
      <div className="relative overflow-hidden rounded-[22px] bg-[#0b0910] text-white md:rounded-[30px]">
        {CREW.map((c, i) => (
          <div
            key={c.name}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 transition-opacity duration-700"
            style={{ opacity: i === active ? 1 : 0, background: `radial-gradient(45% 55% at 68% 55%, ${c.ring}40, transparent 70%)` }}
          />
        ))}

        <div className="relative grid min-h-[100svh] gap-6 px-4 pt-24 pb-6 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:items-center md:gap-10 md:px-[5%] md:pt-28 md:pb-12">
          {/* ---------- copy + highlights ---------- */}
          <div>
            <p data-st-in className="font-mono text-[10px] tracking-[0.14em] whitespace-nowrap text-white/50 uppercase sm:tracking-[0.3em] md:text-[11px]">
              Who&apos;s behind · 3 humans · 0 middlemen
            </p>
            <h2 id="team-title" data-st-in className="mt-3 font-['Anton'] text-[clamp(3rem,7.4vw,8rem)] leading-[0.9] uppercase">
              The crew,
              <br />
              in <span className="st-grad">3 stories.</span>
            </h2>
            <p data-st-in className="mt-4 hidden max-w-[38ch] text-[15px] leading-relaxed text-white/55 md:block">
              Tap through like you would at 2 a.m. The people in these stories are the people who build your thing.
            </p>
            <div data-st-in role="tablist" aria-label="Crew stories" className="mt-5 flex gap-4 md:mt-9 md:gap-6">
              {CREW.map((c, i) => (
                <button key={c.name} role="tab" aria-selected={i === active} onClick={() => go(i)} className="group flex flex-col items-center gap-1.5">
                  <span
                    className="st-ring grid size-[58px] place-items-center rounded-full p-[3px] md:size-[76px]"
                    data-on={i === active || undefined}
                    style={{ background: i === active ? `conic-gradient(${c.ring}, #c4ff5a, ${c.ring})` : 'rgb(255 255 255 / 0.18)' }}
                  >
                    <span className="grid size-full place-items-center rounded-full border-[3px] border-[#0b0910] text-[14px] font-bold md:text-[17px]" style={{ background: c.bg, color: c.fg }}>
                      {initials(c.name)}
                    </span>
                  </span>
                  <span className={`text-[11px] font-medium transition-colors md:text-[12px] ${i === active ? 'text-white' : 'text-white/50 group-hover:text-white/80'}`}>{c.name.split(' ')[0]}</span>
                </button>
              ))}
            </div>
            <p data-st-in className="mt-6 hidden font-mono text-[10px] tracking-[0.2em] text-white/35 uppercase md:block">
              Tap → next · tap ← back · hold to pause
            </p>
          </div>

          {/* ---------- the story deck ---------- */}
          <div data-st-deck className="relative mx-auto h-[min(calc(100svh-250px),720px)] min-h-[470px] w-full md:h-[min(80vh,760px)]">
            {CREW.map((c, i) => {
              const off = ((i - active + 1 + CREW.length) % CREW.length) - 1
              const on = off === 0
              return (
                <article
                  key={c.name}
                  data-st-card={i}
                  aria-hidden={!on}
                  aria-label={`${c.name} — ${c.role}`}
                  onPointerDown={on ? onDown : undefined}
                  onPointerUp={on ? onUp : undefined}
                  onPointerLeave={on ? () => setHeld(false) : undefined}
                  onPointerCancel={on ? () => setHeld(false) : undefined}
                  onClick={on ? undefined : () => performance.now() - lastNav.current > 450 && go(i)}
                  className="st-card absolute top-0 left-1/2 touch-pan-y overflow-hidden rounded-[24px] select-none md:rounded-[28px]"
                  style={{ background: c.bg, color: c.fg, ['--off' as string]: off, ['--s' as string]: on ? 1 : 0.72 }}
                  data-on={on || undefined}
                >
                  <div className="st-inner relative flex h-full flex-col p-[4.5cqw]">
                    <SceneBackdrop scene={c.scene} />

                    {/* progress */}
                    <div className="relative z-10 flex gap-1">
                      {CREW.map((_, j) => (
                        <span key={j} className="h-[3px] flex-1 overflow-hidden rounded-full" style={{ background: `color-mix(in srgb, ${c.fg} 28%, transparent)` }}>
                          {on && j === i ? (
                            <span
                              key={run}
                              className={`st-prog block h-full origin-left rounded-full ${paused ? 'is-paused' : ''}`}
                              style={{ background: c.fg, animationDuration: `${STORY_MS}ms` }}
                              onAnimationEnd={() => go(active + 1)}
                            />
                          ) : (
                            <span className="block h-full rounded-full" style={{ background: c.fg, transform: `scaleX(${j < i ? 1 : 0})` }} />
                          )}
                        </span>
                      ))}
                    </div>

                    {/* user row */}
                    <div className="relative z-10 mt-[3cqw] flex items-center gap-2">
                      <span className="grid size-[9cqw] max-h-9 max-w-9 place-items-center rounded-full text-[3.2cqw] font-bold" style={{ background: c.fg, color: c.scene === 'status' ? '#5eead4' : '#0b0910' }}>
                        {initials(c.name)}
                      </span>
                      <span className="text-[3.6cqw] leading-tight font-semibold">
                        {c.handle}
                        <span className="ml-1.5 font-normal opacity-60">· now</span>
                        <span className="block text-[2.9cqw] font-normal opacity-70">{c.role}</span>
                      </span>
                      <span className="ml-auto font-mono text-[2.8cqw] opacity-70">{held && on ? '❚❚ paused' : `0${i + 1}/0${CREW.length}`}</span>
                    </div>

                    {/* scene stickers */}
                    <div className="relative z-10 mt-[2cqw] flex-1">
                      {c.scene === 'launch' && <LaunchScene m={c} />}
                      {c.scene === 'canvas' && <CanvasScene m={c} />}
                      {c.scene === 'status' && <StatusScene m={c} />}
                    </div>

                    <StoryBody key={`${c.name}-${run}`} m={c} on={on} />
                  </div>

                  <div className="st-peek pointer-events-none absolute inset-0 grid place-items-center bg-[#0b0910]/60">
                    <span className="grid place-items-center gap-2 text-center">
                      <span className="grid size-16 place-items-center rounded-full border-[3px] text-[20px] font-bold" style={{ borderColor: c.ring, background: c.bg, color: c.fg }}>
                        {initials(c.name)}
                      </span>
                      <span className="text-[15px] font-semibold text-white">{c.name}</span>
                    </span>
                  </div>
                </article>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

/* ================================================================== */
/* Story body — question, answer sticker, one interactive sticker,     */
/* tags.                                                                */
/* ================================================================== */

const VIBES = ['#fff1f6', '#c4ff5a', '#fde047', '#7dd3fc']

function StoryBody({ m, on }: { m: Member; on: boolean }) {
  const [vibe, setVibe] = useState(0)
  const answerBg = m.scene === 'canvas' ? VIBES[vibe] : m.sticker
  return (
    <div className="relative z-10">
      <h3 className={`relative max-w-[94%] ${m.qSize}`} style={m.font}>
        {m.scene === 'canvas' && <SelectionBox />}
        {m.question.split(' ').map((w, k) => (
          <span key={k} className="inline-block overflow-hidden pr-[0.18em] align-bottom">
            <span data-k="q" className="inline-block">
              {w}
            </span>
          </span>
        ))}
      </h3>

      <div className="mt-[3cqw]">
        <span
          data-k="a"
          className="inline-block origin-left rotate-[-4deg] rounded-[2cqw] px-[3cqw] py-[1.2cqw] text-[6.2cqw] font-bold tracking-[-0.03em] shadow-[0_10px_24px_-10px_rgb(0_0_0/0.5)] transition-colors duration-300"
          style={{ background: answerBg, color: m.stickerInk }}
        >
          {m.answer}
        </span>
      </div>

      <div data-k="up" data-st-ui className="mt-[3.5cqw]">
        {m.scene === 'launch' && <Poll m={m} disabled={!on} />}
        {m.scene === 'canvas' && <Vibes value={vibe} onPick={setVibe} disabled={!on} />}
        {m.scene === 'status' && <Stress disabled={!on} />}
      </div>

      <div data-k="up" className="mt-[3cqw] flex flex-wrap items-center gap-[1.6cqw]">
        {m.stack.map((s) => (
          <span key={s} className="rounded-[1.6cqw] px-[2cqw] py-[0.8cqw] text-[3.2cqw] font-semibold" style={{ background: `color-mix(in srgb, ${m.fg} 16%, transparent)` }}>
            @{s}
          </span>
        ))}
      </div>
    </div>
  )
}

/* ---------------- backdrops ---------------- */

const STREAKS = [
  [6, 2.1, 0],
  [14, 1.6, 0.7],
  [23, 2.6, 1.3],
  [31, 1.9, 0.3],
  [42, 2.3, 1.8],
  [51, 1.5, 0.9],
  [60, 2.8, 0.2],
  [68, 1.7, 1.5],
  [77, 2.2, 0.6],
  [85, 1.8, 1.1],
  [93, 2.5, 0.4],
] as const

function SceneBackdrop({ scene }: { scene: Scene }) {
  if (scene === 'launch')
    return (
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        {STREAKS.map(([x, d, delay], i) => (
          <span key={i} className="st-a st-streak absolute top-0 h-full w-px" style={{ left: `${x}%`, animationDuration: `${d}s`, animationDelay: `-${delay}s`, opacity: 0.25 + (i % 3) * 0.15 }} />
        ))}
      </div>
    )
  if (scene === 'canvas') return <div aria-hidden="true" className="st-dots pointer-events-none absolute inset-0 opacity-30" />
  return <div aria-hidden="true" className="st-scan pointer-events-none absolute inset-0 opacity-[0.12]" />
}

/* ---------------- Bharath: launch control ---------------- */

function LaunchScene({ m }: { m: Member }) {
  return (
    <div aria-hidden="true" className="absolute inset-0">
      <div data-k="pop" className="absolute top-[4%] left-0 rotate-[-6deg] rounded-[2.4cqw] px-[2.6cqw] py-[1.6cqw] font-mono shadow-[0_10px_20px_-10px_rgb(0_0_0/0.5)]" style={{ background: m.sticker, color: m.stickerInk }}>
        <span className="block text-[2.4cqw] font-bold tracking-[0.2em] opacity-70">LAUNCH IN</span>
        <span className="block h-[6.4cqw] overflow-hidden text-[5.6cqw] leading-[6.4cqw] font-black">
          <span className="st-a st-count block">
            <span className="block">T-3</span>
            <span className="block">T-2</span>
            <span className="block">T-1</span>
            <span className="block">LIFTOFF</span>
          </span>
        </span>
      </div>

      <div data-k="pop" className="absolute bottom-[8%] left-0 w-[58%] rotate-[3deg] overflow-hidden rounded-[2.4cqw] bg-[#0b0910]/85 font-mono text-[2.8cqw] shadow-[0_14px_28px_-12px_rgb(0_0_0/0.6)]">
        <div className="flex gap-[1cqw] border-b border-white/10 px-[2cqw] py-[1.4cqw]">
          <i className="size-[1.6cqw] rounded-full bg-[#ff5f57]" />
          <i className="size-[1.6cqw] rounded-full bg-[#febc2e]" />
          <i className="size-[1.6cqw] rounded-full bg-[#28c840]" />
        </div>
        <div className="px-[2.4cqw] py-[1.8cqw] leading-[1.6]">
          <span className="block text-white/50">~/your-idea</span>
          <span className="st-a st-type block overflow-hidden whitespace-nowrap text-white">$ npm run ship</span>
          <span className="st-a st-ok block text-[#c4ff5a]">✓ live in 42s</span>
        </div>
      </div>

      <div data-k="pop" className="absolute top-[6%] right-[6%]">
        <div className="st-a st-rumble">
          <div className="st-a st-float drop-shadow-[0_16px_18px_rgb(0_0_0/0.35)] [&_svg]:h-[34cqw]">{m.object}</div>
        </div>
      </div>
    </div>
  )
}

/* ---------------- Sharathi: live design canvas ---------------- */

function CanvasScene({ m }: { m: Member }) {
  return (
    <div aria-hidden="true" className="absolute inset-0">
      <svg data-k="pop" viewBox="0 0 220 120" className="absolute top-[6%] left-0 w-[62%] overflow-visible">
        <path className="st-a st-draw" d="M6 90 C 30 20, 60 20, 72 64 S 112 110, 128 56 S 168 4, 184 44 S 206 96, 214 70" fill="none" stroke={m.fg} strokeWidth="5" strokeLinecap="round" pathLength={100} />
      </svg>

      <div data-k="pop" className="absolute top-[58%] left-[2%] flex rotate-[-5deg] gap-[1.2cqw] rounded-full bg-white px-[2cqw] py-[1.5cqw] shadow-[0_10px_20px_-10px_rgb(0_0_0/0.5)]">
        {['#ff5c97', '#c4ff5a', '#7dd3fc', '#fde047', '#0b0910'].map((c, i) => (
          <i key={c} className="st-a st-swatch block size-[4.4cqw] rounded-full" style={{ background: c, animationDelay: `${i * 0.18}s` }} />
        ))}
      </div>

      <div data-k="pop" className="absolute top-[2%] right-[8%] rotate-[24deg]">
        <div className="st-a st-float drop-shadow-[0_16px_18px_rgb(0_0_0/0.3)] [&_svg]:h-[38cqw]">{m.object}</div>
      </div>

      <div className="st-a st-cursor absolute top-[30%] left-[30%]">
        <svg viewBox="0 0 16 16" className="size-[5cqw]" aria-hidden="true">
          <path d="M2 1l11 6-5 1.4L6 14Z" fill="#0b0910" stroke="#fff" strokeWidth="1.2" strokeLinejoin="round" />
        </svg>
        <span className="-mt-[1cqw] ml-[3cqw] block w-max rounded-[1.2cqw] rounded-tl-none bg-[#0b0910] px-[1.8cqw] py-[0.6cqw] text-[2.8cqw] font-semibold text-white">Sharathi</span>
      </div>
    </div>
  )
}

function SelectionBox() {
  const corners = ['-top-[1.3cqw] -left-[1.3cqw]', '-top-[1.3cqw] -right-[1.3cqw]', '-bottom-[1.3cqw] -left-[1.3cqw]', '-bottom-[1.3cqw] -right-[1.3cqw]']
  return (
    <span aria-hidden="true" data-k="pop" className="pointer-events-none absolute -inset-x-[2cqw] -inset-y-[1.6cqw] rounded-[0.6cqw] border-[0.4cqw] border-dashed border-current/70">
      {corners.map((p) => (
        <i key={p} className={`absolute size-[2.4cqw] border-[0.4cqw] border-current bg-white ${p}`} />
      ))}
      <span className="absolute -top-[6.4cqw] left-0 rounded-[1cqw] bg-white px-[1.6cqw] py-[0.4cqw] text-[2.6cqw] font-bold text-[#a3104a] not-italic" style={{ fontFamily: 'var(--font-mono)', letterSpacing: 0, textTransform: 'none' }}>
        Frame · hero-copy
      </span>
    </span>
  )
}

/* ---------------- Shyam: status page ---------------- */

function StatusScene({ m }: { m: Member }) {
  return (
    <div aria-hidden="true" className="absolute inset-0">
      <div data-k="pop" className="absolute top-[3%] left-0 flex items-center gap-[1.6cqw] rounded-full bg-[#032421] px-[2.6cqw] py-[1.4cqw] text-[2.9cqw] font-semibold text-[#ccfbf1]">
        <i className="st-a st-ping relative block size-[2cqw] rounded-full bg-[#4ade80]" />
        All systems operational
      </div>

      <div data-k="pop" className="absolute top-[22%] left-0 w-[60%] rotate-[-3deg] rounded-[2.6cqw] bg-[#032421]/90 p-[2.6cqw] text-[#ccfbf1] shadow-[0_14px_28px_-12px_rgb(0_0_0/0.5)]">
        <div className="flex items-baseline justify-between font-mono text-[2.4cqw] opacity-70">
          <span>UPTIME · 90D</span>
          <span>p95 12ms</span>
        </div>
        <div className="mt-[0.6cqw] text-[6cqw] font-bold tracking-[-0.04em]">99.99%</div>
        <svg viewBox="0 0 120 32" className="mt-[1cqw] w-full overflow-visible">
          <path className="st-a st-draw" pathLength={100} d="M0 24 L12 22 L22 25 L32 14 L42 18 L52 9 L62 13 L72 6 L84 10 L96 4 L108 8 L120 3" fill="none" stroke="#5eead4" strokeWidth="2.4" strokeLinejoin="round" strokeLinecap="round" />
        </svg>
        <div className="mt-[1.4cqw] flex gap-[0.6cqw]">
          {Array.from({ length: 18 }, (_, i) => (
            <i key={i} className="block h-[3cqw] flex-1 rounded-[0.4cqw]" style={{ background: i === 11 ? '#fbbf24' : '#4ade80' }} />
          ))}
        </div>
      </div>

      <div data-k="pop" className="absolute top-[10%] right-[2%]">
        <div className="st-a st-float drop-shadow-[0_16px_18px_rgb(0_0_0/0.25)] [&_svg]:h-[22cqw]">{m.object}</div>
      </div>

      <div className="st-a st-toast absolute right-0 bottom-[6%] flex items-center gap-[1.6cqw] rounded-[2.2cqw] bg-white px-[2.6cqw] py-[1.8cqw] text-[2.9cqw] font-semibold text-[#032421] shadow-[0_14px_28px_-12px_rgb(0_0_0/0.5)]">
        <i className="grid size-[4cqw] place-items-center rounded-full bg-[#4ade80] text-[2.6cqw] text-white not-italic">✓</i>
        <span>
          Incident auto-resolved
          <span className="block font-mono text-[2.4cqw] font-normal opacity-60">0.3s · by Shyam</span>
        </span>
      </div>
    </div>
  )
}

/* ---------------- interactive stickers ---------------- */

function Poll({ m, disabled }: { m: Member; disabled: boolean }) {
  const [vote, setVote] = useState<number | null>(null)
  const opts = ['Yes', 'Yesss']
  return (
    <div className="rounded-[3.5cqw] bg-white p-[3cqw] text-[#0b0910] shadow-[0_14px_30px_-14px_rgb(0_0_0/0.5)]">
      <p className="text-center text-[3.6cqw] font-bold">Ship it this month?</p>
      <div className="mt-[2.2cqw] grid grid-cols-2 gap-[2cqw]">
        {opts.map((a, i) => (
          <button key={a} type="button" disabled={disabled} onClick={() => setVote(i)} className="relative overflow-hidden rounded-[2.2cqw] border border-black/10 py-[2.2cqw] text-[3.4cqw] font-bold">
            <span className="absolute inset-0 origin-left transition-transform duration-700 ease-out" style={{ background: m.ring, opacity: 0.45, transform: `scaleX(${vote === null ? 0 : i === vote ? 1 : 0})` }} />
            <span className="relative">
              {a}
              {vote !== null && <span className="ml-1 opacity-60">{i === vote ? 100 : 0}%</span>}
            </span>
          </button>
        ))}
      </div>
    </div>
  )
}

function Vibes({ value, onPick, disabled }: { value: number; onPick: (i: number) => void; disabled: boolean }) {
  const names = ['Clean', 'Loud', 'Sunny', 'Chill']
  return (
    <div className="flex items-center justify-between gap-[2cqw] rounded-[3.5cqw] bg-white px-[3cqw] py-[2.4cqw] text-[#0b0910] shadow-[0_14px_30px_-14px_rgb(0_0_0/0.5)]">
      <span className="text-[3.4cqw] leading-tight font-bold">
        Pick a vibe
        <span className="block text-[2.8cqw] font-medium opacity-55">{names[value]}</span>
      </span>
      <span className="flex gap-[1.8cqw]">
        {VIBES.map((c, i) => (
          <button
            key={c}
            type="button"
            disabled={disabled}
            aria-label={names[i]}
            onClick={() => onPick(i)}
            className="size-[7cqw] rounded-full border-2 transition-transform duration-300 active:scale-90"
            style={{ background: c, borderColor: i === value ? '#0b0910' : 'rgb(0 0 0 / 0.12)', transform: i === value ? 'scale(1.15)' : undefined }}
          />
        ))}
      </span>
    </div>
  )
}

function Stress({ disabled }: { disabled: boolean }) {
  const [v, setV] = useState(30)
  const say = v < 34 ? 'Chill. Shyam’s got it.' : v < 67 ? 'Spicy. Auto-scaling…' : 'On fire. Shyam’s already on it.'
  return (
    <div className="rounded-[3.5cqw] bg-white px-[3cqw] py-[2.6cqw] text-[#032421] shadow-[0_14px_30px_-14px_rgb(0_0_0/0.5)]">
      <div className="flex items-baseline justify-between text-[3.4cqw] font-bold">
        Server stress
        <span className="font-mono text-[2.8cqw] opacity-60">{v}%</span>
      </div>
      <input type="range" min={0} max={100} value={v} disabled={disabled} onChange={(e) => setV(Number(e.target.value))} aria-label="Server stress" className="st-range mt-[2cqw] w-full" />
      <p className="mt-[1.2cqw] text-[3cqw] font-semibold opacity-70">{say}</p>
    </div>
  )
}
