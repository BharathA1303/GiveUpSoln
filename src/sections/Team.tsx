import '@fontsource/anton/latin-400.css'
import '@fontsource/instrument-serif/latin-400-italic.css'
import '@fontsource-variable/unbounded/index.css'
import { useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { gsap, useGSAP } from '../lib/gsap'
import { bindNavTheme } from '../lib/navTheme'

/* ================================================================== */
/* Hanging objects — each is drawn with its hang point at top-centre   */
/* ================================================================== */

/** Founder — isometric blocks that drop in and stack into a tower, flag on top (loops) */
type Cube = [number, number, [string, string, string]]
const LIME: [string, string, string] = ['#e4ff9e', '#c4ff5a', '#7fae2a']
const VIOL: [string, string, string] = ['#ddd6fe', '#a78bfa', '#5b21b6']
const WHITE: [string, string, string] = ['#ffffff', '#dcdcea', '#9d9db8']
const PINK: [string, string, string] = ['#ffc2d8', '#ff5c97', '#a3164f']
// ground row (left, right, front), then two stacked on the front block — drawn back to front
const CUBES: Cube[] = [
  [70, 130, WHITE],
  [130, 130, PINK],
  [100, 147, LIME],
  [100, 113, VIOL],
  [100, 79, WHITE],
]
const cube = (x: number, y: number) => ({
  top: `M${x} ${y - 17}L${x + 30} ${y}L${x} ${y + 17}L${x - 30} ${y}Z`,
  left: `M${x - 30} ${y}L${x} ${y + 17}L${x} ${y + 51}L${x - 30} ${y + 34}Z`,
  right: `M${x + 30} ${y}L${x} ${y + 17}L${x} ${y + 51}L${x + 30} ${y + 34}Z`,
})
const BLOCKS = (
  <svg viewBox="28 8 144 196" className="h-[54cqw] w-auto overflow-visible" aria-hidden="true">
    <ellipse cx="100" cy="190" rx="66" ry="12" fill="#000" opacity="0.25" />
    {CUBES.map(([x, y, [t, l, r]], k) => {
      const c = cube(x, y)
      return (
        <g key={k} className="cc-blk" style={{ ['--d' as string]: `${k * 0.32}s` }}>
          <path d={c.left} fill={l} />
          <path d={c.right} fill={r} />
          <path d={c.top} fill={t} />
          <path d={`M${x - 30} ${y}L${x} ${y + 17}L${x + 30} ${y}`} fill="none" stroke="#fff" strokeOpacity="0.5" strokeWidth="1.2" />
        </g>
      )
    })}
    <g className="cc-blk" style={{ ['--d' as string]: `${CUBES.length * 0.32}s` }}>
      <path d="M100 62V20" stroke="#fff" strokeWidth="3" strokeLinecap="round" />
      <path className="cc-flag" d="M101 21h30l-8 9 8 9h-30Z" fill="#c4ff5a" />
    </g>
  </svg>
)

/** Co-founder, UI/UX — a phone prototype on a lanyard: a cursor taps the button, a "tested" tick pops */
const PROTO = (
  <span className="relative block">
    <svg viewBox="0 0 150 190" className="relative h-auto w-[46cqw] overflow-visible" aria-hidden="true">
      <circle cx="75" cy="5" r="4" fill="none" stroke="#5eead4" strokeWidth="2.5" />
      <path d="M75 9v13" stroke="#5eead4" strokeWidth="2.2" strokeLinecap="round" />
      <rect x="27" y="22" width="96" height="160" rx="16" fill="#0b2b29" stroke="#5eead4" strokeWidth="3" />
      <rect x="35" y="32" width="80" height="140" rx="10" fill="#effffb" />
      <rect x="62" y="37" width="26" height="5" rx="2.5" fill="#0b2b29" />
      {/* wireframe */}
      <rect x="43" y="50" width="64" height="38" rx="6" fill="#99f6e4" />
      <path d="M50 80l14-14 10 10 8-7 18 11" fill="none" stroke="#0f766e" strokeWidth="2.6" strokeLinejoin="round" strokeLinecap="round" />
      <rect x="43" y="96" width="44" height="6" rx="3" fill="#0f766e" opacity="0.7" />
      <rect x="43" y="108" width="60" height="5" rx="2.5" fill="#0f766e" opacity="0.3" />
      <rect x="43" y="118" width="52" height="5" rx="2.5" fill="#0f766e" opacity="0.3" />
      <rect className="cc-press" x="43" y="140" width="64" height="20" rx="10" fill="#0f766e" />
      {/* cursor */}
      <g className="cc-cursor">
        <path d="M98 120l0 24 6-6 5 11 5-2-5-11 8 0Z" fill="#fff" stroke="#021a19" strokeWidth="2.2" strokeLinejoin="round" />
      </g>
      <g className="cc-pop" style={{ ['--d' as string]: '0.9s' }}>
        <circle cx="128" cy="40" r="11" fill="#c4ff5a" />
        <path d="M122.5 40l4 4 7-7.5" fill="none" stroke="#021a19" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </svg>
  </span>
)

/** App developer — a puzzle on a hook: the last piece flies in sideways and clicks into place */
const PUZZLE = (
  <span className="relative block">
    <svg viewBox="0 0 170 170" className="relative h-auto w-[54cqw] overflow-visible" aria-hidden="true">
      <circle cx="85" cy="5" r="4" fill="none" stroke="#fde047" strokeWidth="2.5" />
      <path d="M85 9v13M85 22L40 40M85 22l45 18" stroke="#fde047" strokeWidth="2.2" strokeLinecap="round" />
      <rect x="22" y="40" width="126" height="118" rx="12" fill="#500724" />
      {/* three placed pieces */}
      <path d="M30 48h52v18a9 9 0 1 1 0 18v18H30Z" fill="#ff5c97" />
      <path d="M88 48h52v54h-18a9 9 0 1 0-18 0H88V84a9 9 0 1 1 0-18Z" fill="#f9a8d4" />
      <path d="M30 108h21a9 9 0 1 1 18 0h13v42H30Z" fill="#fde047" />
      {/* the last piece, snapping in */}
      <g className="cc-snap">
        <path d="M88 108h16a9 9 0 1 1 18 0h18v42H88Z" fill="#ffffff" />
        <path d="M104 128l7 7 13-14" fill="none" stroke="#be185d" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      <g className="cc-pop" style={{ ['--d' as string]: '1.4s' }}>
        <circle cx="156" cy="36" r="9" fill="#fde047" />
        <text x="156" y="40" textAnchor="middle" fontSize="11" fontWeight="800" fill="#500724" fontFamily="var(--font-mono)">!</text>
      </g>
    </svg>
  </span>
)

/* ================================================================== */
/* The crew. Copy is editable — keep "does" short and concrete.        */
/* ================================================================== */

type Member = {
  no: string
  name: string
  title: string
  badge: string
  does: string
  hire: string[]
  stack: string[]
  power: string
  bg: string
  glow: string
  accent: string
  accentInk: string
  font: CSSProperties
  object: ReactNode
}

const CREW: Member[] = [
  {
    no: '01',
    name: 'Bharath A',
    title: 'The Architect',
    badge: 'Founder',
    does: 'Plans how the whole system fits together, then builds it — architecture, AI automation, web and mobile.',
    hire: ['System design & architecture', 'AI agents & automation', 'Web & mobile apps', 'End-to-end product builds'],
    stack: ['System design', 'Python', 'React', 'n8n'],
    power: 'Sees the whole system before line one.',
    bg: 'linear-gradient(160deg, #1e0b4b 0%, #4c1d95 55%, #7c3aed 100%)',
    glow: '#a78bfa',
    accent: '#c4ff5a',
    accentInk: '#1a0b3d',
    font: { fontFamily: 'Anton, var(--font-sans)', textTransform: 'uppercase', letterSpacing: '0.01em' },
    object: BLOCKS,
  },
  {
    no: '02',
    name: 'Shyam V',
    title: 'The Experience Maker',
    badge: 'Co-Founder',
    does: 'Shapes how your product looks, feels and flows — UI design, UX, prototypes and testing with real users.',
    hire: ['UI design for apps & sites', 'UX flows that feel obvious', 'Clickable prototypes', 'Usability testing'],
    stack: ['Figma', 'Prototyping', 'Design systems', 'User testing'],
    power: 'If users have to think, he redesigns it.',
    bg: 'linear-gradient(160deg, #021a19 0%, #0f766e 55%, #2dd4bf 100%)',
    glow: '#5eead4',
    accent: '#5eead4',
    accentInk: '#021a19',
    font: { fontFamily: '"Unbounded Variable", var(--font-sans)', fontWeight: 700, letterSpacing: '-0.05em' },
    object: PROTO,
  },
  {
    no: '03',
    name: 'Sharathi M',
    title: 'The Problem Solver',
    badge: 'App Developer',
    does: 'Builds software, websites and mobile apps — and finds the fix nobody else thought of.',
    hire: ['Custom software', 'Websites & web apps', 'Mobile apps', 'Tricky problems, solved differently'],
    stack: ['React', 'Node.js', 'Flask', 'Python'],
    power: 'Thinks sideways, ships straight.',
    bg: 'linear-gradient(160deg, #500724 0%, #be185d 55%, #ff5c97 100%)',
    glow: '#ff8fb8',
    accent: '#fde047',
    accentInk: '#500724',
    font: { fontFamily: '"Instrument Serif", Georgia, serif', fontStyle: 'italic', letterSpacing: '-0.02em' },
    object: PUZZLE,
  },
]

/* ================================================================== */
/* Section — "Meet the crew": holographic cards                        */
/* Layers per card (each owns one transform, so nothing fights):       */
/*   slot (fan, CSS) > deal (GSAP entrance) > peek (GSAP hint)          */
/*   > tilt (pointer vars) > flip (CSS rotateY) > faces                 */
/* ================================================================== */

export function Team() {
  const root = useRef<HTMLElement>(null)
  const [hov, setHov] = useState<number | null>(null)
  const [flipped, setFlipped] = useState<boolean[]>(() => CREW.map(() => false))

  const flip = (i: number) => setFlipped((f) => f.map((v, j) => (j === i ? !v : v)))

  useGSAP(
    () => {
      const el = root.current!
      const q = gsap.utils.selector(root)
      bindNavTheme(el, 'dark', 'dark')
      const tl = gsap.timeline({ defaults: { ease: 'expo.out' }, scrollTrigger: { trigger: el, start: 'top 65%', toggleActions: 'play none none none' } })
      // where each card flies in from: left wing, out of the deep, right wing (phones: tighter arcs)
      const mob = window.matchMedia('(max-width: 767px)').matches
      const FROM = mob
        ? [
            { x: -140, y: 260, rotation: -38, rotationY: -55 },
            { x: 0, y: 380, rotation: 24, rotationX: 55 },
            { x: 140, y: 260, rotation: 38, rotationY: 55 },
          ]
        : [
            { x: -900, y: -180, rotation: -62, rotationY: -65 },
            { x: 0, y: 160, z: -1600, rotation: -14, rotationX: 50 },
            { x: 900, y: -180, rotation: 62, rotationY: 65 },
          ]
      tl.fromTo(q('[data-cc-word]'), { yPercent: 115, rotate: 6 }, { yPercent: 0, rotate: 0, duration: 1.1, stagger: 0.06, clearProps: 'transform' })
        .fromTo(q('[data-cc-in]'), { y: 24, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.9, stagger: 0.06, clearProps: 'transform,opacity,visibility' }, 0.25)
      q('[data-cc-deal]').forEach((d, i) => {
        tl.fromTo(
          d,
          { ...FROM[i], autoAlpha: 0, transformPerspective: 1100 },
          { x: 0, y: 0, z: 0, rotation: 0, rotationX: 0, rotationY: 0, autoAlpha: 1, duration: 1.35, ease: 'expo.out', clearProps: 'transform,opacity,visibility' },
          0.35 + i * 0.38,
        )
          // landing thump: a quick squash so it "clicks" into its slot
          .fromTo(d, { scaleY: 1 }, { scaleY: 0.97, scaleX: 1.02, duration: 0.12, ease: 'power2.out', yoyo: true, repeat: 1 }, 0.35 + i * 0.38 + 0.62)
      })
      tl
        // teach the flip: the middle card peeks at its back once
        .to(q('[data-cc-peek]')[1] ?? [], { rotateY: -32, duration: 0.45, ease: 'power2.inOut', yoyo: true, repeat: 1, clearProps: 'transform' }, '+=0.15')

      const io = new IntersectionObserver(([e]) => el.classList.toggle('is-live', e.isIntersecting), { rootMargin: '60px 0px' })
      io.observe(el)
      return () => io.disconnect()
    },
    { scope: root },
  )

  return (
    <section ref={root} id="whos-behind" aria-labelledby="team-title" className="cc relative bg-frame px-2.5 pb-2.5 md:px-3 md:pb-3">
      <div className="relative overflow-hidden rounded-[22px] bg-[#0b0910] text-white md:rounded-[30px]">
        {/* soft glow of the hovered card's colour */}
        {CREW.map((c, i) => (
          <div
            key={c.name}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 transition-opacity duration-700"
            style={{ opacity: hov === i ? 1 : 0, background: `radial-gradient(40% 50% at 50% 62%, ${c.glow}38, transparent 72%)` }}
          />
        ))}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(55%_45%_at_50%_70%,rgb(124_58_237/0.16),transparent_75%)]" />

        <div className="relative px-4 pt-24 pb-8 md:px-[5%] md:pt-28 md:pb-16">
          {/* ---------- heading ---------- */}
          <div className="text-center">
            <p data-cc-in className="font-mono text-[10px] tracking-[0.18em] text-white/50 uppercase sm:tracking-[0.3em] md:text-[11px]">
              Who&apos;s behind · 3 humans · 0 middlemen
            </p>
            <h2 id="team-title" className="mt-3 font-['Anton'] text-[clamp(3.2rem,9vw,9rem)] leading-[0.9] uppercase">
              {['Meet', 'the'].map((w) => (
                <span key={w} className="inline-block overflow-hidden pr-[0.22em] align-bottom">
                  <span data-cc-word className="inline-block">
                    {w}
                  </span>
                </span>
              ))}
              <span className="inline-block overflow-hidden align-bottom">
                <span data-cc-word className="cc-grad inline-block">
                  crew.
                </span>
              </span>
            </h2>
            <p data-cc-in className="mx-auto mt-4 max-w-[44ch] text-[14px] leading-relaxed text-white/55 md:text-[16px]">
              The people you talk to are the people who build it. Flip a card to see what each of us does for you.
            </p>
          </div>

          {/* ---------- the hand ---------- */}
          <div
            className="cc-hand -mx-4 mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto px-[9vw] pt-6 pb-6 md:mx-0 md:mt-16 md:justify-center md:gap-0 md:overflow-visible md:px-0 md:pt-8 md:pb-4"
            onPointerLeave={() => setHov(null)}
          >
            {CREW.map((c, i) => {
              const pos = i - 1 // -1, 0, 1
              // cards stay put in their fan — hover only tints the glow; click flips
              const rot = pos * 5
              const ty = pos === 0 ? -14 : 12
              return (
                <div
                  key={c.name}
                  className="cc-hit relative w-[80vw] max-w-[360px] shrink-0 cursor-pointer snap-center md:w-[clamp(280px,25vw,370px)] md:max-w-none"
                  onClick={() => flip(i)}
                  style={{ zIndex: pos === 0 ? 3 : 2 }}
                  onPointerEnter={(e) => e.pointerType === 'mouse' && setHov(i)}
                >
                  <div className="cc-slot pointer-events-none" style={{ ['--rot' as string]: `${rot}deg`, ['--ty' as string]: `${ty}px`, ['--tx' as string]: '0px' }}>
                    <div data-cc-deal className="[perspective:1300px]">
                      <div data-cc-peek className="[transform-style:preserve-3d]">
                        <CrewCard m={c} flipped={flipped[i]} onFlip={() => flip(i)} />
                      </div>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

/** sticker spots around the object (top-left, right, bottom-left) */
const STICK: CSSProperties[] = [
  { top: '8%', left: '2%', ['--r' as string]: '-8deg' },
  { top: '36%', right: '0%', ['--r' as string]: '7deg' },
  { bottom: '6%', left: '6%', ['--r' as string]: '4deg' },
]

/* ================================================================== */
/* One holographic card                                                */
/* ================================================================== */

function CrewCard({ m, flipped, onFlip }: { m: Member; flipped: boolean; onFlip: () => void }) {
  return (
    <div className="cc-tilt">
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation() // keyboard Enter/Space lands here; mouse clicks go to the hit box
          onFlip()
        }}
        aria-pressed={flipped}
        aria-label={`${m.name}, ${m.title}. ${flipped ? 'Show front' : 'Show what they do'}`}
        className="cc-flip relative block aspect-[5/7.2] w-full text-left"
        data-flipped={flipped || undefined}
      >
        {/* ---------- FRONT ---------- */}
        <span className="cc-face absolute inset-0 flex flex-col overflow-hidden rounded-[26px] p-[6cqw]" style={{ background: m.bg }}>
          <span aria-hidden="true" className="cc-holo" />
          <span aria-hidden="true" className="cc-sweep" />
          <span aria-hidden="true" className="absolute inset-[3cqw] rounded-[20px] border border-white/15" />

          <span className="relative flex items-center justify-between font-mono text-[3.2cqw] tracking-[0.18em] uppercase">
            <span className="opacity-70">GiveUp crew · No.{m.no}</span>
            <span className="rounded-full px-[2.6cqw] py-[1cqw] font-bold tracking-[0.1em]" style={{ background: m.accent, color: m.accentInk }}>
              {m.badge}
            </span>
          </span>

          {/* object stage: orbit ring, floating stack stickers, the object */}
          <span className="relative grid flex-1 place-items-center">
            <span aria-hidden="true" className="absolute size-[56cqw] rounded-full opacity-45" style={{ background: `radial-gradient(circle, ${m.glow}, transparent 66%)` }} />
            <span aria-hidden="true" className="cc-ring absolute size-[50cqw] rounded-full border-[0.5cqw] border-dashed border-white/20">
              <span className="absolute top-[-1.6cqw] left-1/2 size-[3cqw] rounded-full" style={{ background: m.accent, boxShadow: `0 0 3cqw ${m.accent}` }} />
            </span>
            <span className="cc-par relative">
              <span className="cc-float block drop-shadow-[0_22px_22px_rgb(0_0_0/0.4)]">{m.object}</span>
            </span>
            {m.stack.slice(0, 3).map((t, k) => (
              <span
                key={t}
                aria-hidden="true"
                className="cc-stk absolute rounded-full border border-white/25 bg-black/30 px-[2.4cqw] py-[1cqw] font-mono text-[2.8cqw] font-bold tracking-wider whitespace-nowrap uppercase backdrop-blur-[2px]"
                style={{ ...STICK[k], ['--d' as string]: `${k * -1.2}s` }}
              >
                {t}
              </span>
            ))}
          </span>

          {/* role — the hero */}
          <span className="relative block font-['Anton'] text-[13.5cqw] leading-[0.92] uppercase">{m.title}</span>
          <span className="relative mt-[1.5cqw] block text-[7.2cqw] leading-none" style={{ ...m.font, color: m.accent }}>
            {m.name}
          </span>
          <span className="relative mt-[3cqw] block text-[3.8cqw] leading-snug opacity-85">{m.does}</span>
          {/* ticker of what you can hire them for + flip chip */}
          <span className="relative mt-[4cqw] flex items-center gap-[2.4cqw]">
            <span className="cc-mask flex-1 overflow-hidden">
              <span className="cc-tick flex w-max font-mono text-[2.9cqw] tracking-[0.14em] uppercase">
                {[0, 1].map((r) => (
                  <span key={r} aria-hidden={r === 1 || undefined} className="flex shrink-0">
                    {m.hire.map((h) => (
                      <span key={h} className="flex items-center gap-[2.4cqw] pr-[2.4cqw] opacity-80">
                        {h}
                        <span aria-hidden="true" className="inline-block size-[0.45em] rounded-full" style={{ background: m.accent }} />
                      </span>
                    ))}
                  </span>
                ))}
              </span>
            </span>
            <span className="flex shrink-0 items-center gap-[1.4cqw] rounded-full px-[2.8cqw] py-[1.3cqw] font-mono text-[2.8cqw] font-bold tracking-[0.12em] uppercase" style={{ background: m.accent, color: m.accentInk }}>
              <span className="cc-spin inline-block text-[3.6cqw] leading-none">↻</span>
              Flip
            </span>
          </span>
        </span>

        {/* ---------- BACK — headline + capability grid ---------- */}
        <span className="cc-face cc-back absolute inset-0 flex flex-col overflow-hidden rounded-[26px] p-[6cqw]" style={{ background: m.bg }}>
          <span aria-hidden="true" className="cc-holo" />
          <span aria-hidden="true" className="absolute inset-0 bg-[#0b0910]/72" />
          <span aria-hidden="true" className="absolute -top-[30cqw] -right-[30cqw] size-[80cqw] rounded-full opacity-30 blur-[10cqw]" style={{ background: m.glow }} />

          {/* header */}
          <span className="relative flex items-center justify-between font-mono text-[2.8cqw] tracking-[0.2em] uppercase">
            <span className="opacity-60">Profile · No.{m.no}</span>
            <span className="rounded-full border px-[2.4cqw] py-[0.8cqw]" style={{ borderColor: `${m.accent}66`, color: m.accent }}>
              {m.badge}
            </span>
          </span>

          {/* superpower headline */}
          <span className="relative mt-[6cqw] block">
            <span className="flex items-center gap-[2cqw] font-mono text-[2.6cqw] tracking-[0.24em] uppercase opacity-60">
              <span className="cc-rule block h-[0.5cqw] w-[8cqw] rounded-full" style={{ background: m.accent }} />
              Superpower
            </span>
            <span className="mt-[2.6cqw] block font-['Anton'] text-[8cqw] leading-[0.98] tracking-[0.005em] uppercase">
              {m.power.replace(/\.$/, '').split(' ').slice(0, -1).join(' ')}{' '}
              <span style={{ color: m.accent }}>{m.power.replace(/\.$/, '').split(' ').slice(-1)}.</span>
            </span>
          </span>

          {/* capability grid */}
          <span className="relative mt-[5cqw] block font-mono text-[2.6cqw] tracking-[0.24em] uppercase opacity-60">What {m.name.split(' ')[0]} does for you</span>
          <span className="relative mt-[2.4cqw] grid grid-cols-2 gap-[2.2cqw]">
            {m.hire.map((h, k) => {
              const lead = k === 0
              return (
                <span
                  key={h}
                  className="cc-item flex min-h-[21cqw] flex-col justify-between rounded-[3.6cqw] border p-[3cqw]"
                  style={{
                    background: lead ? m.accent : 'rgb(255 255 255 / 0.06)',
                    borderColor: lead ? m.accent : 'rgb(255 255 255 / 0.12)',
                    color: lead ? m.accentInk : '#fff',
                    transitionDelay: flipped ? `${260 + k * 80}ms` : '0ms',
                  }}
                >
                  <span className="flex items-center justify-between font-mono text-[2.6cqw] font-bold">
                    <span style={{ color: lead ? m.accentInk : m.accent }}>{String(k + 1).padStart(2, '0')}</span>
                    <span aria-hidden="true" className="opacity-50">↗</span>
                  </span>
                  <span className="mt-[2cqw] block text-[3.6cqw] leading-[1.15] font-semibold">{h}</span>
                </span>
              )
            })}
          </span>

          {/* toolkit */}
          <span className="relative mt-[4.4cqw] flex flex-wrap items-center gap-x-[2.4cqw] gap-y-[1.2cqw] font-mono text-[2.6cqw] tracking-[0.14em] uppercase">
            <span className="opacity-55">Toolkit</span>
            {m.stack.map((t, k) => (
              <span key={t} className="flex items-center gap-[2.4cqw] opacity-90">
                {k > 0 && <span aria-hidden="true" className="size-[1cqw] rounded-full" style={{ background: m.accent }} />}
                {t}
              </span>
            ))}
          </span>

          {/* footer bar */}
          <span className="relative mt-auto flex items-center justify-between gap-[3cqw] border-t border-white/15 pt-[3.6cqw]">
            <span className="min-w-0">
              <span className="block truncate font-['Anton'] text-[5.4cqw] leading-none tracking-[0.02em] uppercase">{m.name}</span>
              <span className="mt-[1.2cqw] block truncate font-mono text-[2.5cqw] tracking-[0.18em] uppercase opacity-55">{m.title}</span>
            </span>
            <span className="flex shrink-0 items-center gap-[1.4cqw] rounded-full px-[2.8cqw] py-[1.3cqw] font-mono text-[2.8cqw] font-bold tracking-[0.12em] uppercase" style={{ background: m.accent, color: m.accentInk }}>
              <span className="text-[3.6cqw] leading-none">↺</span>
              Back
            </span>
          </span>
        </span>
      </button>
    </div>
  )
}
