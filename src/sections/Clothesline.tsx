import '@fontsource/anton/latin-400.css'
import '@fontsource/instrument-serif/latin-400-italic.css'
import type { CSSProperties, ReactNode } from 'react'
import { useRef } from 'react'
import { gsap, ScrollTrigger, useGSAP } from '../lib/gsap'
import { bindNavTheme } from '../lib/navTheme'

const anton = "font-['Anton'] uppercase"
const serif = "font-['Instrument_Serif'] italic normal-case"

/**
 * DRAFT QUOTES — written from each project's brief. Swap in the client's real words
 * (and their OK to publish) before this goes live.
 */
type Kind = 'notebook' | 'towel' | 'silk' | 'denim' | 'polaroid' | 'free'
type Item = { kind: Kind; quote?: string; who?: string; project?: string; tilt: number; w: number }

const ITEMS: Item[] = [
  {
    kind: 'notebook',
    quote: 'Made a quiz from my unit 4 PDF at 1am. Passed the internal at 9am. Not even joking.',
    who: 'Final-year student',
    project: 'Notes Dock',
    tilt: -3,
    w: 250,
  },
  {
    kind: 'towel',
    quote: 'Our department lived in eleven WhatsApp groups. Now it’s one portal, and people actually find things.',
    who: 'Head of department',
    project: 'Hive',
    tilt: 2,
    w: 262,
  },
  {
    kind: 'silk',
    quote: 'Families from other cities register on their own now. It answers questions even when our phone is busy.',
    who: 'Founder',
    project: 'Rani Thirumana Sevai Maiyam',
    tilt: -2,
    w: 258,
  },
  {
    kind: 'denim',
    quote: 'A vault that doesn’t ask for my email first. Fully offline, which is exactly the point.',
    who: 'Freelance developer',
    project: 'LockBox',
    tilt: 3,
    w: 244,
  },
  {
    kind: 'polaroid',
    quote: 'Buyers walk into our site office already knowing the project. The website does half the talking.',
    who: 'Sales team',
    project: 'DV Dream Homes',
    tilt: -2.5,
    w: 236,
  },
  { kind: 'free', tilt: 2.5, w: 230 },
]

const DROP = 46 // how far the rope sags in the middle (px)
const sag = (t: number) => 4 + 4 * t * (1 - t) * DROP

export function Clothesline() {
  const root = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const el = root.current!
      const q = gsap.utils.selector(root)
      bindNavTheme(el, 'light', 'dark')
      ScrollTrigger.create({ trigger: el, start: 'top bottom', end: 'bottom top', toggleClass: { targets: el, className: 'cl-live' } })
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

      gsap
        .timeline({ defaults: { ease: 'expo.out' }, scrollTrigger: { trigger: el, start: 'top 70%', toggleActions: 'play none none none' } })
        .fromTo(q('[data-cl-line] > span'), { yPercent: 110 }, { yPercent: 0, duration: 1.1, stagger: 0.08 }, 0)
        .fromTo(q('[data-cl-in]'), { y: 24, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.9, stagger: 0.06, clearProps: 'all' }, 0.2)

      // each rope draws itself, then its clothes drop on and swing into place
      q('[data-cl-rope]').forEach((rope) => {
        const hangs = rope.parentElement!.querySelectorAll('[data-wind]')
        gsap
          .timeline({ scrollTrigger: { trigger: rope.parentElement, start: 'top 80%', toggleActions: 'play none none none' } })
          .fromTo(rope, { clipPath: 'inset(-20px 100% -20px 0)' }, { clipPath: 'inset(-20px 0% -20px 0)', duration: 1.2, ease: 'power2.inOut' })
          .fromTo(
            hangs,
            { y: -140, autoAlpha: 0, rotation: (i) => (i % 2 ? 24 : -24) },
            { y: 0, autoAlpha: 1, rotation: 0, duration: 1.6, stagger: 0.12, ease: 'elastic.out(1, 0.35)' },
            0.45,
          )
      })

      // wind: scrolling fast makes the clothes flap, then they settle back
      const hangs = q('[data-wind]')
      let settle: gsap.core.Tween | null = null
      ScrollTrigger.create({
        trigger: el,
        start: 'top bottom',
        end: 'bottom top',
        onUpdate: (s) => {
          const r = gsap.utils.clamp(-9, 9, s.getVelocity() / -260)
          if (Math.abs(r) < 0.6) return
          hangs.forEach((h, i) => gsap.to(h, { rotation: r * (0.6 + (i % 3) * 0.25), duration: 0.45, ease: 'power2.out', overwrite: 'auto' }))
          settle?.kill()
          settle = gsap.delayedCall(0.15, () => {
            gsap.to(hangs, { rotation: 0, duration: 2, ease: 'elastic.out(1, 0.22)', stagger: 0.04, overwrite: 'auto' })
          })
        },
      })
    },
    { scope: root },
  )

  return (
    <section ref={root} id="lets-cook" aria-labelledby="cl-title" className="relative bg-frame p-2.5 md:p-3">
      <div className="relative overflow-hidden rounded-[22px] bg-[#f7f1e6] text-[#17130f] md:rounded-[30px]">
        {/* sunny afternoon */}
        <div aria-hidden="true" className="pointer-events-none absolute -top-48 -right-40 size-[640px] rounded-full bg-[radial-gradient(closest-side,#ffd56b66,#ffd56b14_60%,transparent)]" />
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-[linear-gradient(transparent,#efe4d0)]" />

        <div className="relative pt-24 pb-14 md:pt-32 md:pb-20">
          {/* ---------- heading ---------- */}
          <div className="mx-auto flex max-w-[1320px] flex-col gap-5 px-5 md:px-[5%] lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p data-cl-in className="font-mono text-[10px] tracking-[0.28em] text-[#17130f]/50 uppercase md:text-[11px]">
                Kind words · fresh off the line
              </p>
              <h2 id="cl-title" className={`${anton} mt-4 text-[clamp(2.6rem,6vw,5.6rem)] leading-[0.92]`}>
                <span data-cl-line className="block overflow-hidden pb-1"><span className="block">What they said,</span></span>
                <span data-cl-line className="block overflow-hidden pb-2">
                  <span className="block">
                    hung out <span className={`${serif} text-[1.05em] tracking-normal text-[#e8552f]`}>to dry.</span>
                  </span>
                </span>
              </h2>
            </div>
            <p data-cl-in className="max-w-[380px] text-[15px] leading-relaxed text-[#17130f]/65 md:text-base">
              Students, teachers, founders and builders we&apos;ve shipped for. Pegged up, unedited, swaying a little when you scroll.
            </p>
          </div>

          {/* ---------- desktop: two lines ---------- */}
          <div className="mt-14 hidden flex-col gap-10 md:flex">
            <Line items={ITEMS.slice(0, 3)} />
            <Line items={ITEMS.slice(3)} />
          </div>

          {/* ---------- phones: one long line you swipe ---------- */}
          <div data-cl-in className="mt-10 md:hidden">
            <div className="snap-x snap-mandatory overflow-x-auto overscroll-x-contain pb-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              <div style={{ width: ITEMS.length * 268 + 40 }} className="px-5">
                <Line items={ITEMS} snap />
              </div>
            </div>
            <p className="px-5 font-mono text-[10px] tracking-[0.2em] text-[#17130f]/45 uppercase">Swipe the line →</p>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */

function Line({ items, snap }: { items: Item[]; snap?: boolean }) {
  const n = items.length
  return (
    <div className="relative">
      {/* posts on the ends */}
      <span aria-hidden="true" className="absolute top-0 left-0 h-6 w-2 -translate-y-1 rounded-r-sm bg-[#8a6a4a]" />
      <span aria-hidden="true" className="absolute top-0 right-0 h-6 w-2 -translate-y-1 rounded-l-sm bg-[#8a6a4a]" />
      <svg data-cl-rope aria-hidden="true" viewBox={`0 0 100 ${DROP + 10}`} preserveAspectRatio="none" className="absolute inset-x-0 top-0 h-[56px] w-full overflow-visible">
        <path
          d={`M0 4 Q50 ${4 + 2 * DROP} 100 4`}
          fill="none"
          stroke="#6b5540"
          strokeWidth="2.2"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
      <ul className="relative grid" style={{ gridTemplateColumns: `repeat(${n}, minmax(0, 1fr))` }}>
        {items.map((it, i) => {
          const t = (i + 0.5) / n
          return (
            <li key={it.kind} className={`flex justify-center ${snap ? 'snap-center' : ''}`} style={{ paddingTop: sag(t) }}>
              <Hang item={it} slope={(1 - 2 * t) * -9} />
            </li>
          )
        })}
      </ul>
    </div>
  )
}

function Hang({ item, slope }: { item: Item; slope: number }) {
  return (
    <figure data-wind className="relative origin-top will-change-transform" style={{ width: `min(${item.w}px, 82vw)` }}>
      <div className="cl-sway origin-top" style={{ '--a': `${item.tilt}deg`, '--d': `${(item.w % 7) * -0.6}s` } as CSSProperties}>
        <div className="cl-card relative origin-top" style={{ '--t': `${item.tilt}deg` } as CSSProperties}>
          <Pegs slope={slope} />
          <Card item={item} />
        </div>
      </div>
    </figure>
  )
}

function Pegs({ slope }: { slope: number }) {
  return (
    <>
      {[18, 82].map((x) => (
        <svg key={x} aria-hidden="true" viewBox="0 0 14 36" className="absolute -top-[17px] z-10 h-9 w-3.5 drop-shadow-[0_2px_1px_rgb(0_0_0/0.2)]" style={{ left: `calc(${x}% - 7px)`, rotate: `${slope}deg` }}>
          <rect x="1" y="0" width="12" height="36" rx="3" fill="#d9a066" />
          <rect x="1" y="0" width="5.6" height="36" rx="2.5" fill="#c98e55" />
          <rect x="0" y="13" width="14" height="3.2" rx="1.2" fill="#9aa3ad" />
        </svg>
      ))}
    </>
  )
}

function Sig({ who, project, light }: { who?: string; project?: string; light?: boolean }) {
  return (
    <figcaption className={`mt-4 flex items-end justify-between gap-3 text-[11px] leading-tight ${light ? 'text-white/70' : 'text-[#17130f]/60'}`}>
      <span>
        <span className={`block font-semibold ${light ? 'text-white' : 'text-[#17130f]'}`}>{who}</span>
        {project}
      </span>
      <span className="font-mono text-[9px] tracking-widest uppercase opacity-70">GiveUp built</span>
    </figcaption>
  )
}

const Quote = ({ children, className = '' }: { children: ReactNode; className?: string }) => (
  <blockquote className={`${serif} text-[21px] leading-[1.18] ${className}`}>“{children}”</blockquote>
)

function Card({ item }: { item: Item }) {
  const { kind, quote, who, project } = item
  switch (kind) {
    case 'notebook':
      return (
        <div className="relative rounded-[3px] bg-[#fffdf6] px-6 pt-7 pb-5 shadow-[0_18px_30px_-16px_rgb(60_40_20/0.45)] [background-image:linear-gradient(transparent_27px,#c9dcf0_28px)] [background-size:100%_28px]">
          <span aria-hidden="true" className="absolute inset-y-0 left-4 w-px bg-[#f2a0a0]" />
          <span aria-hidden="true" className="cl-torn absolute inset-x-0 -bottom-2 h-3 bg-[#fffdf6]" />
          <Quote className="pl-2 text-[#1d2a44]">{quote}</Quote>
          <div className="pl-2"><Sig who={who} project={project} /></div>
        </div>
      )
    case 'towel':
      return (
        <div className="relative rounded-md bg-[#ece4ff] px-6 pt-8 pb-6 shadow-[0_22px_34px_-18px_rgb(60_30_120/0.5)]">
          <span aria-hidden="true" className="absolute inset-x-0 top-3 h-2 bg-[repeating-linear-gradient(90deg,#a78bfa_0_10px,#c4b5fd_10px_20px)]" />
          <span aria-hidden="true" className="absolute inset-x-0 bottom-3 h-2 bg-[repeating-linear-gradient(90deg,#a78bfa_0_10px,#c4b5fd_10px_20px)]" />
          <span aria-hidden="true" className="cl-fringe absolute inset-x-2 -bottom-2 h-2.5" />
          <Quote className="text-[#2b1a5c]">{quote}</Quote>
          <Sig who={who} project={project} />
        </div>
      )
    case 'silk':
      return (
        <div className="relative overflow-hidden rounded-sm bg-[#8c1f2e] px-6 pt-8 pb-7 text-[#fff4dc] shadow-[0_22px_34px_-18px_rgb(90_10_20/0.6)]">
          <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-5 bg-[#e0a92e] [background-image:repeating-linear-gradient(45deg,transparent_0_6px,#b8801a_6px_8px)]" />
          <span aria-hidden="true" className="absolute inset-y-0 right-3 w-1 bg-[#e0a92e]/70" />
          <Quote className="pr-3">{quote}</Quote>
          <div className="pb-3"><Sig who={who} project={project} light /></div>
        </div>
      )
    case 'denim':
      return (
        <div className="relative rounded-lg bg-[#2f4a72] px-6 pt-8 pb-6 text-white shadow-[0_22px_34px_-18px_rgb(20_40_80/0.6)] [background-image:repeating-linear-gradient(45deg,#ffffff08_0_2px,transparent_2px_5px)]">
          <span aria-hidden="true" className="pointer-events-none absolute inset-2 rounded-md border border-dashed border-[#f0b35a]/70" />
          <span className="absolute top-4 right-4 rounded-sm bg-[#f0b35a] px-1.5 py-0.5 font-mono text-[8.5px] font-bold tracking-widest text-[#2f4a72]">OFFLINE</span>
          <Quote className="pt-2">{quote}</Quote>
          <Sig who={who} project={project} light />
        </div>
      )
    case 'polaroid':
      return (
        <div className="relative bg-white p-3 pb-5 shadow-[0_22px_34px_-18px_rgb(40_30_10/0.5)]">
          <div className="relative grid h-28 place-items-center overflow-hidden bg-[linear-gradient(160deg,#ffe8a3,#f5c400_70%,#e2a800)]">
            <svg viewBox="0 0 120 70" className="h-20 w-auto" aria-hidden="true">
              <path d="M10 66V36l26-18 26 18v30z" fill="#17130f" />
              <path d="M58 66V28l30-20 30 20v38z" fill="#2b241c" />
              <rect x="70" y="36" width="8" height="10" fill="#ffd56b" />
              <rect x="86" y="36" width="8" height="10" fill="#ffd56b" />
              <rect x="22" y="44" width="7" height="9" fill="#ffd56b" />
              <rect x="0" y="66" width="120" height="4" fill="#17130f" />
            </svg>
          </div>
          <Quote className="mt-3 px-1 text-[19px] text-[#17130f]">{quote}</Quote>
          <div className="px-1"><Sig who={who} project={project} /></div>
        </div>
      )
    default:
      return (
        <div className="relative rounded-md border-2 border-dashed border-[#17130f]/25 bg-[#c4ff5a] px-6 pt-8 pb-6 shadow-[0_22px_34px_-18px_rgb(60_90_10/0.45)]">
          <p className={`${anton} text-[30px] leading-[0.95] text-[#17130f]`}>This peg&apos;s free.</p>
          <p className={`${serif} mt-2 text-[21px] leading-tight text-[#17130f]/80`}>Your project could be hanging here next.</p>
          <a
            href="/lets-cook/"
            className="group mt-5 inline-flex items-center gap-2 rounded-full bg-[#17130f] px-5 py-3 text-sm font-semibold text-white transition-transform duration-300 hover:-translate-y-0.5"
          >
            Start your brief
            <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">→</span>
          </a>
        </div>
      )
  }
}
