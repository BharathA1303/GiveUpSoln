import '@fontsource/anton/latin-400.css'
import '@fontsource/instrument-serif/latin-400-italic.css'
import { useRef, type CSSProperties, type MouseEvent, type ReactNode } from 'react'
import { gsap, ScrollTrigger, useGSAP } from '../../lib/gsap'
import { setNavTheme, type NavTheme } from '../../lib/navTheme'
import { scroller } from '../../lib/useSmoothScroll'
import { Arrow, Eyebrow, Line } from '../kit'
import { SERVICES, hrefOf } from '../pages'
import { MOCKS } from './mocks'

const anton = "font-['Anton'] uppercase"
const serif = "font-['Instrument_Serif'] italic normal-case"
const WA = 'https://wa.me/919962060337'

/* ------------------------------------------------------------------ content (facts from each live product) */

type Case = {
  slug: keyof typeof MOCKS
  name: string
  short: string
  kind: string
  status: string
  hook: string
  brief: string
  built: string
  wins: string[]
  stack: string[]
  crews: number[] // SERVICES indexes
  link?: string
  bg: string
  fg: string
  ac: string
  on: string
}

export const WORK: Case[] = [
  {
    slug: 'hive', name: 'Hive', short: 'Hive', kind: 'Academic department OS', status: 'Live',
    hook: 'Your whole department, finally in one place.',
    brief: 'Department updates lived in WhatsApp groups, spreadsheets and email threads — and nobody was looking at the same version.',
    built: 'One live portal for HODs, faculty and students. Projects, classes, notes and announcements update in real time, and an AI coach tells students how placement-ready their resume actually is.',
    wins: ['3 roles, zero chaos', 'Real-time everything', 'AI that rates your resume (nicely)'],
    stack: ['React', 'Flask', 'PostgreSQL', 'Redis', 'Socket.IO', 'Docker'],
    crews: [0, 2, 5], link: 'https://hive.ddns.net',
    bg: '#6d28d9', fg: '#ffffff', ac: '#c4ff5a', on: '#0b0b10',
  },
  {
    slug: 'notes-dock', name: 'Notes Dock', short: 'Notes Dock', kind: 'Student notes platform', status: 'Live',
    hook: 'Notes that quiz you back.',
    brief: 'Notes scattered across drives and chats, and no quick way to test yourself before an exam.',
    built: 'Every subject, unit and semester’s notes in one place — and one tap turns any PDF, slide deck or even a scanned page into a practice quiz. Exam prep, but on easy mode.',
    wins: ['AI-made quizzes', 'Reads scanned notes', 'Works like an app'],
    stack: ['Flask', 'Python', 'AWS S3', 'OCR', 'PWA'],
    crews: [0, 2, 5], link: 'https://notesdock.ddns.net',
    bg: '#fbbf24', fg: '#1a1204', ac: '#1d4ed8', on: '#ffffff',
  },
  {
    slug: 'rani', name: 'Rani Thirumana Sevai Maiyam', short: 'Rani Matrimony', kind: 'Matrimony platform', status: 'Live',
    hook: 'Matchmaking, but make it digital.',
    brief: 'A trusted Tamil marriage centre that needed families to find them, and register with them, online.',
    built: 'Families register through a guided flow, horoscopes and birth stars do the matching, and the team reviews every profile before an introduction — on a site that installs like an app.',
    wins: ['Horoscope-first matching', 'Every profile human-reviewed', 'Installs like an app'],
    stack: ['React', 'Firebase', 'Cloudinary', 'PWA'],
    crews: [0, 4], link: 'https://raanimatrimony.netlify.app/',
    bg: '#5a0715', fg: '#fff3d6', ac: '#ffd56b', on: '#3b0a12',
  },
  {
    slug: 'dv-dream-homes', name: 'DV Dream Homes', short: 'DV Dream Homes', kind: 'Real estate & construction', status: 'Live',
    hook: 'Dream homes, now with a dream website.',
    brief: 'A Chennai home builder whose journey and projects deserved more than a plain brochure site.',
    built: 'Their story told the way it deserves — a cinematic scroll through the journey, completed and ongoing projects, and one-tap calls, visit bookings and a built-in chat assistant that turn browsers into buyers.',
    wins: ['Story-led scrolling', 'Book a site visit in a tap', 'Chat assistant built in'],
    stack: ['HTML', 'CSS', 'JavaScript', 'Netlify'],
    crews: [0, 4], link: 'https://dvdreamshomes.netlify.app/',
    bg: '#f5c400', fg: '#0b0b10', ac: '#c8102e', on: '#ffffff',
  },
  {
    slug: 'lockbox', name: 'LockBox', short: 'LockBox', kind: 'Offline password manager', status: 'Desktop app',
    hook: 'Your passwords. Your machine. Nobody else’s.',
    brief: 'Cloud password managers are one breach away from leaking everything people trust them with.',
    built: 'An offline-first vault for Windows: passwords, API keys, SSH keys, 2FA codes and private files in one encrypted file that never touches the internet. No cloud to breach, no account to leak, no tracking — ever.',
    wins: ['AES-256 + Argon2id', '0 servers, 0 tracking', 'Flags breached passwords'],
    stack: ['Python', 'CustomTkinter', 'Argon2', 'Windows'],
    crews: [4],
    bg: '#1d4ed8', fg: '#ffffff', ac: '#22c55e', on: '#04210f',
  },
]

const pad = (n: number) => String(n).padStart(2, '0')
const TOOLS = new Set(WORK.flatMap((w) => w.stack)).size
const LIVE = WORK.filter((w) => w.link).length
const STATS = [
  { v: pad(WORK.length), label: 'Shipped' },
  { v: pad(LIVE), label: 'Live now' },
  { v: pad(TOOLS), label: 'Tools used' },
  { v: '00', label: 'Hand-offs' },
]
const IDEAS = ['a food delivery app', 'an AI receptionist', 'a booking portal', 'a growth dashboard', 'your wild idea']

const themeOf = (c: Case): NavTheme => (c.fg === '#ffffff' || c.fg === '#fff3d6' ? 'dark' : 'light')

function jump(e: MouseEvent<HTMLAnchorElement>) {
  const id = e.currentTarget.getAttribute('href')?.slice(1)
  const el = id ? document.getElementById(id) : null
  if (!el) return
  e.preventDefault()
  if (scroller.lenis) scroller.lenis.scrollTo(el, { duration: 1.6, offset: -20 })
  else el.scrollIntoView({ behavior: 'smooth' })
}

/* ------------------------------------------------------------------ pieces */

const Plane = ({ className = '' }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
    <path d="M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5z" />
  </svg>
)

/** a word split into flip-in characters */
function Flip({ text, className = '', holo }: { text: string; className?: string; holo?: boolean }) {
  return (
    <span className={`block w-fit [perspective:600px] ${className}`} aria-label={text}>
      {[...text].map((ch, k) => (
        <span key={k} aria-hidden="true" data-ch className={`inline-block will-change-transform ${holo ? 'wk-holotext' : ''}`} style={holo ? ({ ['--k' as string]: k, ['--n' as string]: text.length } as CSSProperties) : undefined}>
          {ch === ' ' ? '\u00a0' : ch}
        </span>
      ))}
    </span>
  )
}

/* stamp spots on the envelope: [left, top] in % — desktop (d) and phone (m) — plus a resting tilt */
type Spot = { d: [number, number]; m: [number, number]; rot: number }
const STAMPS: Spot[] = [
  { d: [44, 9], m: [7, 19], rot: -3 },
  { d: [62, 8], m: [36, 18], rot: 2 },
  { d: [80, 10], m: [65, 19.5], rot: -1.5 },
  { d: [53, 41], m: [21.5, 49], rot: 3 },
  { d: [71, 40], m: [50.5, 48], rot: -2 },
]
/** short names that fit on a stamp, in WORK order */
const STAMP_NAMES = ['Hive', 'Notes Dock', 'Rani', 'DV Homes', 'LockBox']
const BLUE = '#1f3f9a'
const PAPER = '#fbf8f0'
const TO_LINES = ['Real users,', 'everywhere on the internet', 'PIN: 404 not found']
const WAVES = [0, 1, 2, 3, 4]

/** postage stamp: perforated edge, the real product printed in blue ink — full colour on hover */
function Stamp({ w, i }: { w: Case; i: number }) {
  const Mock = MOCKS[w.slug]
  const s = STAMPS[i]
  return (
    <a
      href={`#${w.slug}`}
      onClick={jump}
      data-stamp-in
      aria-label={`Stamp No. ${pad(i + 1)}, ${w.name} — read the story`}
      className="wk-stampwrap @container absolute block w-[28%] left-[var(--lm)] top-[var(--tm)] outline-none lg:w-[17%] lg:left-[var(--l)] lg:top-[var(--t)]"
      style={{ '--l': `${s.d[0]}%`, '--t': `${s.d[1]}%`, '--lm': `${s.m[0]}%`, '--tm': `${s.m[1]}%` } as CSSProperties}
    >
      <span data-stamp className="block drop-shadow-[0_6px_8px_rgb(20_30_70/0.28)]">
        <span className="wk-stamp block">
          <span className="flex flex-col gap-[4cqw] border-[1.5px] p-[5cqw]" style={{ borderColor: BLUE, color: BLUE }}>
            <span className="flex items-center justify-between font-mono text-[max(6px,6.5cqw)] font-bold tracking-[0.08em]">
              <span>GIVEUP POST</span>
              <span>{pad(i + 1)}</span>
            </span>
            <span className="relative block overflow-hidden [isolation:isolate]">
              <span className="wk-duo block">
                <Mock />
              </span>
              <span className="wk-ink pointer-events-none absolute inset-0 bg-[#f3efe6] mix-blend-multiply" />
              <span className="wk-ink pointer-events-none absolute inset-0 mix-blend-lighten" style={{ background: BLUE }} />
            </span>
            <span className={`${anton} truncate text-[max(10px,13cqw)] leading-[0.95]`}>{STAMP_NAMES[i]}</span>
            <span className="flex items-center justify-between font-mono text-[max(6px,5.6cqw)] uppercase opacity-75">
              <span className="truncate">{w.stack[0]}</span>
              <span>{w.link ? 'Live' : 'App'}</span>
            </span>
          </span>
        </span>
      </span>
    </a>
  )
}

/** the airmail envelope: five stamps, a postmark, an address typed out */
function Envelope() {
  return (
    <div data-hero data-stage className="relative mx-auto w-full max-w-[520px] pt-4 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:max-w-[760px] lg:self-center lg:pt-0">
      <div data-fan className="relative">
        {/* a second letter peeking out behind */}
        <div data-env-back aria-hidden="true" className="absolute inset-0 translate-x-[1%] -translate-y-[3%] rotate-[2.5deg] rounded-[6px] lg:translate-x-[3%] lg:-translate-y-[4%] lg:rotate-[4deg] bg-[#dde6f8] shadow-[0_20px_40px_-24px_rgb(20_30_70/0.5)]" />

        <div data-env-in className="relative">
          <div data-tilt className="relative will-change-transform">
            {/* envelope: airmail border → paper */}
            <div className="wk-airmail relative -rotate-[1.5deg] rounded-[6px] p-[9px] shadow-[0_40px_70px_-34px_rgb(20_30_70/0.55),0_10px_20px_-12px_rgb(20_30_70/0.35)] md:p-[12px]">
              <div className="@container relative aspect-[1/1.32] rounded-[2px] lg:aspect-[1.35/1]" style={{ background: PAPER }}>
                {/* from */}
                <div data-env-bit className="absolute top-[6%] left-[7%] font-mono text-[max(8px,2.6cqw)] leading-[1.5] lg:top-[8%] lg:left-[6%] lg:text-[max(8px,1.7cqw)]" style={{ color: BLUE }}>
                  <span className="block opacity-60">FROM</span>
                  <span className="block font-bold">GiveUp Solutions</span>
                  <span className="block">Chennai, Tamil Nadu, IN</span>
                </div>

                {/* priority label */}
                <div data-env-bit className="absolute top-[5%] right-[7%] -rotate-[3deg] border-2 px-[0.7em] py-[0.45em] text-center text-[max(8px,2.8cqw)] leading-none lg:top-[73%] lg:right-auto lg:left-[49%] lg:text-[max(8px,1.8cqw)]" style={{ borderColor: BLUE, color: BLUE }}>
                  <span className={`${anton} block text-[1.9em] leading-none`}>Priority</span>
                  <span className="mt-[0.4em] block font-mono text-[0.85em] tracking-[0.18em]">END-TO-END DELIVERY</span>
                </div>

                {/* to */}
                <div className="absolute bottom-[4%] left-[7%] w-[60%] font-mono text-[max(9px,3.3cqw)] leading-[1.9] text-[#16150f] lg:top-[58%] lg:bottom-auto lg:w-[40%] lg:text-[max(9px,2.05cqw)]">
                  <span data-env-bit className="block text-[0.8em] tracking-[0.2em] opacity-50">TO</span>
                  {TO_LINES.map((t) => (
                    <span key={t} className="block border-b border-dashed border-[#16150f]/25">
                      <span data-type={t}>{t}</span>&nbsp;
                    </span>
                  ))}
                </div>

                {/* stamps */}
                {WORK.map((w, i) => (
                  <Stamp key={w.slug} w={w} i={i} />
                ))}

                {/* postmark: ring + cancellation waves */}
                <svg
                  data-pm
                  viewBox="0 0 200 200"
                  aria-hidden="true"
                  className="pointer-events-none absolute top-[52%] left-[72%] w-[27%] mix-blend-multiply lg:top-[25%] lg:left-[12%] lg:w-[23.5%]"
                  style={{ color: BLUE }}
                >
                  <defs>
                    <filter id="wk-inkf">
                      <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="4" />
                      <feDisplacementMap in="SourceGraphic" scale="3" />
                    </filter>
                    <path id="wk-pm-ring" d="M100 100 m-66 0 a66 66 0 1 1 132 0 a66 66 0 1 1 -132 0" />
                  </defs>
                  <g filter="url(#wk-inkf)" opacity="0.88" transform="rotate(-10 100 100)">
                    <circle cx="100" cy="100" r="84" fill="none" stroke="currentColor" strokeWidth="5" />
                    <circle cx="100" cy="100" r="52" fill="none" stroke="currentColor" strokeWidth="2.5" />
                    <text fill="currentColor" fontFamily="ui-monospace, monospace" fontSize="13" fontWeight="700" letterSpacing="3.2">
                      <textPath href="#wk-pm-ring">GIVEUP POST · CHENNAI · INDIA ·</textPath>
                    </text>
                    <text x="100" y="104" textAnchor="middle" fontFamily="Anton" fontSize="27" fill="currentColor">SHIPPED</text>
                    <text x="100" y="122" textAnchor="middle" fontFamily="ui-monospace, monospace" fontSize="10" fontWeight="700" letterSpacing="1.5" fill="currentColor">5 OF 5 · 2026</text>
                  </g>
                </svg>
                <svg
                  viewBox="0 0 230 100"
                  aria-hidden="true"
                  className="pointer-events-none absolute top-[32%] left-[33%] hidden w-[30%] mix-blend-multiply lg:block"
                  style={{ color: BLUE }}
                >
                  <g filter="url(#wk-inkf)" opacity="0.8">
                    {WAVES.map((k) => (
                      <path
                        key={k}
                        data-wave
                        d={`M4 ${12 + k * 19} q 14 -9 28 0 t 28 0 t 28 0 t 28 0 t 28 0 t 28 0 t 28 0 t 28 0`}
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="4"
                        strokeLinecap="round"
                        pathLength={1}
                        strokeDasharray="1 1"
                      />
                    ))}
                  </g>
                </svg>

                {/* sticker */}
                <span
                  data-hype
                  className={`${anton} absolute right-[6%] bottom-[7%] rotate-[6deg] lg:right-[4%] rounded-[0.35em] px-[0.7em] py-[0.35em] text-[max(11px,3.6cqw)] leading-none tracking-[0.03em] shadow-[0_8px_16px_-8px_rgb(20_30_70/0.6)] lg:bottom-[5%] lg:text-[max(11px,2.3cqw)]`}
                  style={{ background: BLUE, color: '#f3efe6' }}
                >
                  Handle with hype
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

/** a row of split-flap tiles; the real text stays readable for screen readers */
function Tiles({ text, big }: { text: string; big?: boolean }) {
  const size = big
    ? 'w-[34px] h-[46px] text-[28px] md:w-[44px] md:h-[60px] md:text-[38px]'
    : 'w-[min(19px,4.9vw)] h-[min(27px,7vw)] text-[min(14px,3.7vw)] md:w-[24px] md:h-[33px] md:text-[17px] lg:w-[30px] lg:h-[41px] lg:text-[22px]'
  return (
    <span className="wk-flapline flex gap-[2px] md:gap-[3px]" aria-hidden="true">
      {[...text].map((ch, k) => (
        <span key={k} data-c={ch} className={`wk-tile shrink-0 ${size}`} style={{ ['--i' as string]: k } as CSSProperties}>{ch}</span>
      ))}
    </span>
  )
}

function CaseFile({ c, i }: { c: Case; i: number }) {
  const Mock = MOCKS[c.slug]
  return (
    <article id={c.slug} data-case={i} aria-labelledby={`n-${c.slug}`} className="relative mx-auto grid max-w-[1500px] gap-10 px-[5%] py-20 md:py-28 lg:grid-cols-[1fr_1.05fr] lg:gap-[5vw]" style={{ ['--ac' as string]: c.ac, ['--on' as string]: c.on } as CSSProperties}>
      <div className="lg:order-2">
        <div className="lg:sticky lg:top-[14vh]">
          <div data-mock-tilt className="relative">
            <Mock />
          </div>
        </div>
      </div>

      <div className="min-w-0 lg:order-1 lg:py-[6vh]">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-[11px] tracking-[0.18em] uppercase">
          <span className="font-bold">Case file {pad(i + 1)} / {pad(WORK.length)}</span>
          <span className="opacity-60">{c.kind}</span>
          <span className="rounded-full px-2.5 py-1 font-bold" style={{ background: 'var(--ac)', color: 'var(--on)' }}>● {c.status}</span>
        </div>
        <h2 id={`n-${c.slug}`} data-cname className={`${anton} mt-5 text-[clamp(3rem,13vw,5.4rem)] leading-[0.88] lg:text-[clamp(3.6rem,6.2vw,7.6rem)]`}>
          {c.name}
        </h2>
        <p className={`${serif} mt-3 text-[clamp(1.6rem,6.4vw,2.4rem)] leading-tight lg:text-[clamp(1.9rem,2.6vw,3rem)]`} style={{ color: 'var(--ac)' }}>{c.hook}</p>

        <div className="mt-9 grid gap-6 sm:grid-cols-2 sm:gap-8">
          <div data-rv>
            <p className="font-mono text-[10.5px] tracking-[0.2em] uppercase opacity-55">The brief</p>
            <p className="mt-2 text-[15px] leading-relaxed opacity-85 md:text-[16px]">{c.brief}</p>
          </div>
          <div data-rv>
            <p className="font-mono text-[10.5px] tracking-[0.2em] uppercase opacity-55">What we built</p>
            <p className="mt-2 text-[15px] leading-relaxed opacity-85 md:text-[16px]">{c.built}</p>
          </div>
        </div>

        <ul data-wins className="mt-9 grid gap-3 sm:grid-cols-3">
          {c.wins.map((w, k) => (
            <li key={w} data-win className="flex flex-col justify-between gap-6 rounded-[20px] border-2 border-current p-4 md:min-h-[130px]" style={{ rotate: `${[-2, 1.5, -1][k]}deg` }}>
              <span className="font-mono text-[11px] font-bold opacity-60">W{k + 1}</span>
              <span className="text-[16px] leading-tight font-bold tracking-[-0.01em] md:text-[17px]">{w}</span>
            </li>
          ))}
        </ul>

        <div className="mt-9 flex flex-wrap gap-1.5">
          {c.stack.map((t) => (
            <span key={t} className="rounded-full border border-current/25 px-3 py-1.5 font-mono text-[11.5px]">{t}</span>
          ))}
        </div>
        <p className="mt-6 font-mono text-[10.5px] tracking-[0.2em] uppercase opacity-55">Crews on it</p>
        <div className="mt-2 flex flex-wrap gap-2">
          {c.crews.map((k) => (
            <a key={k} href={hrefOf(SERVICES[k])} className="inline-flex items-center gap-1.5 rounded-full bg-current/10 px-3.5 py-2 text-[13px] font-semibold transition-colors hover:bg-current/20">
              {SERVICES[k].label} <Arrow className="size-3" />
            </a>
          ))}
        </div>

        <div className="mt-9">
          {c.link ? (
            <a href={c.link} target="_blank" rel="noreferrer" className="group inline-flex items-center gap-3 rounded-full py-1.5 pr-1.5 pl-6 text-[15px] font-bold transition-transform hover:scale-[1.03]" style={{ background: 'var(--ac)', color: 'var(--on)' }}>
              Visit it live
              <span className="grid size-10 place-items-center rounded-full bg-[var(--on)] text-[var(--ac)] transition-transform duration-300 group-hover:rotate-45"><Arrow /></span>
            </a>
          ) : (
            <a href={`${WA}?text=${encodeURIComponent(`Hi GiveUp Solutions! Can I see a demo of ${c.name}?`)}`} target="_blank" rel="noreferrer" className="group inline-flex items-center gap-3 rounded-full py-1.5 pr-1.5 pl-6 text-[15px] font-bold transition-transform hover:scale-[1.03]" style={{ background: 'var(--ac)', color: 'var(--on)' }}>
              Windows app · ask for a demo
              <span className="grid size-10 place-items-center rounded-full bg-[var(--on)] text-[var(--ac)] transition-transform duration-300 group-hover:rotate-45"><Arrow /></span>
            </a>
          )}
        </div>
      </div>
    </article>
  )
}

/* ------------------------------------------------------------------ page */

export function WorkPage({ footer }: { footer: ReactNode }) {
  const root = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const q = gsap.utils.selector(root)
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      const hover = window.matchMedia('(hover: hover) and (min-width: 768px)').matches
      const cleanups: (() => void)[] = []
      let theme: NavTheme = 'dark'
      const nav = (t: NavTheme) => { if (t !== theme) { theme = t; setNavTheme(t) } }
      setNavTheme('dark')

      q('[data-theme]').forEach((el: Element) => {
        const t = (el as HTMLElement).dataset.theme as NavTheme
        ScrollTrigger.create({ trigger: el, start: 'top 48px', end: 'bottom 48px', onToggle: (s) => s.isActive && nav(t) })
      })

      /* ---------- hero: letters flip up, the letter slides in, stamps get slapped on, the postmark thumps down */
      const stamps = q('[data-stamp]') as HTMLElement[]
      const addr = q('[data-type]') as HTMLElement[]
      gsap.set(stamps, { rotation: (i) => STAMPS[i].rot })

      const tl = gsap.timeline({ defaults: { ease: 'expo.out' }, delay: 0.15 })
      tl.set(q('[data-hero]'), { visibility: 'visible' })
        .from(q('[data-hero-eye]'), { y: 16, autoAlpha: 0, duration: 0.8 }, 0)
        .from(q('[data-ch]'), { yPercent: 70, rotationX: -110, autoAlpha: 0, transformOrigin: '50% 100%', duration: 1, ease: 'back.out(2.4)', stagger: 0.04 }, 0.1)
        .from(q('[data-hero-copy] > *'), { y: 24, autoAlpha: 0, duration: 0.9, stagger: 0.08 }, 0.75)

      if (reduce) {
        gsap.set(q('[data-wave]'), { strokeDashoffset: 0 })
      } else {
        addr.forEach((el) => { el.textContent = '' })
        tl.from(q('[data-env-back]'), { x: 80, rotation: 14, autoAlpha: 0, duration: 1.4 }, 0.25)
          .from(q('[data-env-in]'), { x: 160, y: 40, rotation: 9, autoAlpha: 0, duration: 1.4 }, 0.35)
          .from(q('[data-env-bit]'), { y: 12, autoAlpha: 0, duration: 0.8, stagger: 0.1 }, 0.95)
          .from(q('[data-stamp-in]'), { scale: 1.8, rotation: (i) => (i % 2 ? -26 : 26), autoAlpha: 0, duration: 0.5, ease: 'back.out(2.2)', stagger: 0.14 }, 1.2)
          .from(q('[data-pm]'), { scale: 1.5, autoAlpha: 0, duration: 0.3, ease: 'power4.in' }, 2.15)
          .to(q('[data-env-in]'), { y: 5, duration: 0.07, yoyo: true, repeat: 1, ease: 'power2.out' }, 2.45)
          .fromTo(q('[data-wave]'), { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.7, ease: 'power2.out', stagger: 0.05 }, 2.45)
          .from(q('[data-hype]'), { scale: 2, rotation: -30, autoAlpha: 0, duration: 0.5, ease: 'back.out(2.4)' }, 3.1)
        // the address types itself out
        let at = 1.4
        addr.forEach((el) => {
          const full = el.dataset.type ?? ''
          const p = { n: 0 }
          tl.to(p, { n: full.length, duration: full.length * 0.035, ease: 'none', onUpdate: () => { el.textContent = full.slice(0, Math.round(p.n)) } }, at)
          at += full.length * 0.035 + 0.15
        })
      }

      /* hover a stamp: it lifts and straightens (colour comes back in CSS); the letter tilts toward the pointer */
      if (hover && !reduce) {
        ;(q('[data-stamp-in]') as HTMLElement[]).forEach((a, i) => {
          const over = () => gsap.to(stamps[i], { rotation: 0, y: -8, scale: 1.1, duration: 0.5, ease: 'back.out(2)', overwrite: 'auto' })
          const out = () => gsap.to(stamps[i], { rotation: STAMPS[i].rot, y: 0, scale: 1, duration: 0.6, ease: 'power3.out', overwrite: 'auto' })
          a.addEventListener('pointerenter', over)
          a.addEventListener('pointerleave', out)
          cleanups.push(() => {
            a.removeEventListener('pointerenter', over)
            a.removeEventListener('pointerleave', out)
          })
        })
        const tilt = q('[data-tilt]')[0] as HTMLElement
        gsap.set(tilt, { transformPerspective: 1100 })
        const rx = gsap.quickTo(tilt, 'rotationX', { duration: 0.9, ease: 'power3.out' })
        const ry = gsap.quickTo(tilt, 'rotationY', { duration: 0.9, ease: 'power3.out' })
        const onMove = (e: PointerEvent) => {
          ry((e.clientX / window.innerWidth - 0.5) * 8)
          rx((0.5 - e.clientY / window.innerHeight) * 6)
        }
        window.addEventListener('pointermove', onMove, { passive: true })
        cleanups.push(() => window.removeEventListener('pointermove', onMove))
      }

      if (!reduce) {
        const hero = q('[data-sec=hero]')[0]
        gsap.to(q('[data-fan]'), { y: -60, rotation: -2, ease: 'none', scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true } })
        gsap.to(q('[data-hl]'), { yPercent: 18, ease: 'none', scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true } })
      }

      /* ---------- departures board: live IST clock + split-flap scramble */
      const clock = q('[data-clock]')[0] as HTMLElement
      if (clock) {
        const fmt = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false })
        const tick = () => { clock.textContent = fmt.format(new Date()) }
        tick()
        const iv = window.setInterval(tick, 1000)
        cleanups.push(() => window.clearInterval(iv))
      }

      const ABC = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'
      const NUM = '0123456789'
      const flaps = new WeakMap<HTMLElement, gsap.core.Tween>()
      const flap = (grp: HTMLElement, duration: number) => {
        const tiles = Array.from(grp.querySelectorAll<HTMLElement>('[data-c]'))
        const pool = grp.dataset.flap === 'num' ? NUM : ABC
        flaps.get(grp)?.kill()
        grp.classList.remove('wk-flapping')
        void grp.offsetWidth // restart the CSS flap
        grp.classList.add('wk-flapping')
        const p = { v: 0 }
        flaps.set(grp, gsap.to(p, {
          v: 1, duration, ease: 'none',
          onUpdate: () => tiles.forEach((t, k) => {
            const c = t.dataset.c as string
            const done = c === ' ' || p.v >= 0.3 + (k / tiles.length) * 0.7
            t.textContent = done ? c : pool[(Math.random() * pool.length) | 0]
          }),
          onComplete: () => { tiles.forEach((t) => { t.textContent = t.dataset.c as string }); grp.classList.remove('wk-flapping') },
        }))
      }
      if (!reduce) {
        ;(q('[data-flap]') as HTMLElement[]).forEach((grp) => {
          ScrollTrigger.create({ trigger: grp, start: 'top 92%', once: true, onEnter: () => flap(grp, 1.2) })
        })
        const board = q('[data-board]')[0]
        gsap.from(board, { y: 90, rotationX: -18, transformPerspective: 1200, transformOrigin: '50% 0%', autoAlpha: 0, duration: 1.3, ease: 'expo.out', scrollTrigger: { trigger: board, start: 'top 88%', once: true } })
        gsap.from(q('[data-flight]'), { rotationX: -80, transformPerspective: 900, transformOrigin: '50% 0%', autoAlpha: 0, duration: 0.9, ease: 'back.out(1.6)', stagger: 0.1, scrollTrigger: { trigger: q('[data-flights]')[0], start: 'top 85%', once: true } })
        if (hover) {
          ;(q('[data-flight]') as HTMLElement[]).forEach((row) => {
            const grp = row.querySelector('[data-flap]') as HTMLElement
            const enter = () => flap(grp, 0.55)
            row.addEventListener('pointerenter', enter)
            cleanups.push(() => row.removeEventListener('pointerenter', enter))
          })
        }
      }

      /* ---------- generic reveals */
      ScrollTrigger.batch(q('[data-rv]'), {
        start: 'top 88%', once: true,
        onEnter: (els) => gsap.from(els, { y: 36, autoAlpha: 0, duration: 1, ease: 'expo.out', stagger: 0.07, overwrite: true }),
      })
      q('[data-title]').forEach((t: Element) => {
        gsap.from(t.querySelectorAll('[data-line]'), { yPercent: 110, duration: 1.2, ease: 'expo.out', stagger: 0.1, scrollTrigger: { trigger: t, start: 'top 85%', once: true } })
      })

      /* ---------- case files: the whole page changes colour per project */
      const wrap = q('[data-cases]')[0] as HTMLElement
      ;(q('[data-case]') as HTMLElement[]).forEach((art, i) => {
        const c = WORK[i]
        ScrollTrigger.create({
          trigger: art, start: 'top 55%', end: 'bottom 55%',
          onToggle: (s) => {
            if (!s.isActive) return
            gsap.to(wrap, { backgroundColor: c.bg, color: c.fg, duration: reduce ? 0 : 0.8, ease: 'power2.out', overwrite: 'auto' })
          },
        })
        ScrollTrigger.create({ trigger: art, start: 'top 48px', end: 'bottom 48px', onToggle: (s) => s.isActive && nav(themeOf(c)) })

        const name = art.querySelector('[data-cname]')
        if (name && !reduce) {
          gsap.fromTo(name, { clipPath: 'inset(0% 0% 100% 0%)', y: 50 }, { clipPath: 'inset(0% 0% 0% 0%)', y: 0, ease: 'none', scrollTrigger: { trigger: name, start: 'top 92%', end: 'top 55%', scrub: 0.6 } })
        }
        const tilt = art.querySelector('[data-mock-tilt]')
        if (tilt && !reduce) {
          gsap.fromTo(tilt, { rotate: i % 2 ? 4 : -4, y: 60 }, { rotate: i % 2 ? -2 : 2, y: -40, ease: 'none', scrollTrigger: { trigger: art, start: 'top bottom', end: 'bottom top', scrub: true } })
        }
        gsap.from(art.querySelectorAll('[data-win]'), {
          scale: 0.4, y: 40, autoAlpha: 0, duration: 0.8, ease: 'back.out(2)', stagger: 0.1,
          scrollTrigger: { trigger: art.querySelector('[data-wins]'), start: 'top 88%', once: true },
        })
      })
      /* mocks only animate while on screen */
      ;(q('.wk-mock') as HTMLElement[]).forEach((m) => {
        ScrollTrigger.create({ trigger: m, start: 'top bottom', end: 'bottom top', toggleClass: 'wk-run' })
      })

      /* ---------- outro ticket */
      const ticket = q('[data-ticket]')[0]
      gsap.from(ticket, { y: 140, rotate: -16, autoAlpha: 0, duration: 1.4, ease: 'elastic.out(1, 0.55)', scrollTrigger: { trigger: ticket, start: 'top 90%', once: true } })
      const typed = q('[data-idea]')[0] as HTMLElement
      if (typed && !reduce) {
        const p = { n: 0 }
        const t = gsap.timeline({ repeat: -1, paused: true })
        IDEAS.forEach((idea) => {
          t.fromTo(p, { n: 0 }, { n: idea.length, duration: idea.length * 0.055, ease: 'none', onUpdate: () => { typed.textContent = idea.slice(0, Math.round(p.n)) } })
            .to({}, { duration: 1.4 })
            .to(p, { n: 0, duration: idea.length * 0.025, ease: 'none', onUpdate: () => { typed.textContent = idea.slice(0, Math.round(p.n)) } })
        })
        ScrollTrigger.create({ trigger: ticket, start: 'top bottom', end: 'bottom top', onToggle: (s) => (s.isActive ? t.play() : t.pause()) })
        cleanups.push(() => { t.kill() })
      }

      ScrollTrigger.sort()
      ScrollTrigger.refresh()
      return () => cleanups.forEach((f) => f())
    },
    { scope: root },
  )

  return (
    <div ref={root}>
      <main>
        {/* ============================== HERO — signed, sealed, shipped */}
        <section data-sec="hero" data-theme="light" className="wk-paper relative overflow-hidden text-[#16150f]">
          <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-b from-transparent to-[#f3f3f6]" />
          <div className="relative mx-auto grid min-h-svh max-w-[1500px] content-center gap-4 px-[5%] pt-28 pb-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-x-[4vw] lg:gap-y-0 lg:pt-24 lg:pb-16">
            <div className="min-w-0 lg:col-start-1 lg:row-start-1 lg:self-end">
              <p data-hero data-hero-eye className="flex items-center gap-3 font-mono text-[11px] tracking-[0.22em] uppercase" style={{ color: BLUE }}>
                <span className="h-px w-8 shrink-0 bg-current" /> (Our work) <span className="sm:hidden">5 parcels delivered</span><span className="hidden sm:inline">Five parcels, all delivered</span>
              </p>
              <h1 data-hero data-hl className={`${anton} mt-5 leading-[0.86]`}>
                <Flip text="Signed," className="text-[clamp(3.2rem,17vw,6.6rem)] lg:text-[clamp(4.2rem,7vw,8.6rem)]" />
                <Flip text="sealed," className="text-[clamp(3.2rem,17vw,6.6rem)] lg:text-[clamp(4.2rem,7vw,8.6rem)]" />
                <Flip text="shipped." className="text-[clamp(3.2rem,17vw,6.6rem)] text-[#1f3f9a] lg:text-[clamp(4.2rem,7vw,8.6rem)]" />
              </h1>
            </div>
            <Envelope />
            <div className="min-w-0 lg:col-start-1 lg:row-start-2 lg:self-start">
              <div data-hero data-hero-copy className="max-w-[520px] lg:mt-6">
                <p className="text-[clamp(1.3rem,5vw,1.7rem)] leading-[1.25] font-semibold tracking-[-0.01em] lg:text-[clamp(1.4rem,1.7vw,1.85rem)]">
                  Five real products, stamped and sent out into the world.
                </p>
                <p className="mt-4 text-[16px] leading-relaxed opacity-65 md:text-[17px]">
                  No concept shots, no fake brands. Built end to end by one crew, four of them live right now. Tap a stamp to open its story.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ============================== INDEX — departures board */}
        <section id="drops" data-theme="light" className="relative overflow-hidden bg-paper px-[4%] py-24 md:px-[5%] md:py-32">
          <div className="mx-auto max-w-[1400px]">
            <Eyebrow tone="light">The drops</Eyebrow>
            <h2 data-title className={`${anton} mt-4 text-[clamp(3rem,11vw,8.5rem)] leading-[0.9]`}>
              <Line>Now boarding.</Line>
              <Line><span className={`${serif} text-violet-700`}>five drops, zero delays.</span></Line>
            </h2>

            <div data-board className="relative mt-12 rounded-[22px] border-[5px] border-[#2a2730] bg-[#0d0c11] p-4 text-white shadow-[0_40px_80px_-20px_rgb(11_11_16/0.55)] md:mt-16 md:rounded-[28px] md:border-[7px] md:p-8">
              {['top-2.5 left-2.5', 'top-2.5 right-2.5', 'bottom-2.5 left-2.5', 'bottom-2.5 right-2.5'].map((pos) => (
                <span key={pos} aria-hidden="true" className={`absolute ${pos} size-2 rounded-full bg-[#3a3642] shadow-[inset_0_1px_1px_rgb(255_255_255/0.2)] md:size-2.5`} />
              ))}

              <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-b border-white/10 px-1 pb-4 font-mono text-[10.5px] tracking-[0.2em] uppercase md:text-[12px]">
                <span className="flex items-center gap-2 font-bold text-[#fde68a]"><Plane className="size-4 rotate-45" /> Departures</span>
                <span className="text-white/50">MAA · Chennai · <span data-clock className="text-[#fde68a] tabular-nums">--:--:--</span> IST</span>
              </div>

              <dl className="grid grid-cols-2 gap-x-3 gap-y-5 border-b border-white/10 px-1 py-6 md:grid-cols-4 md:py-8">
                {STATS.map((st) => (
                  <div key={st.label} className="flex flex-col gap-2">
                    <dt className="order-2 font-mono text-[10px] tracking-[0.2em] text-white/50 uppercase md:text-[11px]">{st.label}</dt>
                    <dd data-flap="num" aria-label={st.v}><Tiles text={st.v} big /></dd>
                  </div>
                ))}
              </dl>

              <div className="hidden grid-cols-[4.5rem_1fr_9.5rem] gap-5 px-4 pt-5 pb-2 font-mono text-[10.5px] tracking-[0.2em] text-white/35 uppercase md:grid lg:grid-cols-[5.5rem_1fr_11rem_6rem]">
                <span>Flight</span><span>Destination</span><span>Status</span><span className="hidden lg:block">Gate</span>
              </div>

              <div data-flights className="[perspective:1000px]">
                {WORK.map((w, i) => (
                  <a
                    key={w.slug}
                    href={`#${w.slug}`}
                    onClick={jump}
                    data-flight
                    className="wk-flight group relative grid grid-cols-[1fr_auto] items-center gap-x-3 gap-y-2.5 overflow-hidden border-b border-white/10 px-1 py-4 outline-none last:border-b-0 hover:bg-white/[0.04] focus-visible:bg-white/[0.06] md:grid-cols-[4.5rem_1fr_9.5rem] md:gap-5 md:px-4 md:py-5 lg:grid-cols-[5.5rem_1fr_11rem_6rem]"
                    style={{ ['--c' as string]: w.bg, ['--fg' as string]: w.fg } as CSSProperties}
                  >
                    <span className="col-start-1 row-start-1 font-mono text-[11px] font-bold tracking-[0.14em] text-white/60 md:text-[13px]">GU{pad(i + 1)}</span>
                    <span className="col-span-2 row-start-2 min-w-0 md:col-span-1 md:col-start-2 md:row-start-1">
                      <span data-flap className="block"><Tiles text={w.short.toUpperCase()} /></span>
                      <span className="sr-only">{w.name}</span>
                      <span className="mt-2 block truncate font-mono text-[10px] tracking-[0.16em] text-white/45 uppercase md:text-[11px]">{w.kind}</span>
                    </span>
                    <span className="col-start-2 row-start-1 justify-self-end md:col-start-3 md:justify-self-start">
                      <span className={`inline-flex items-center gap-2 rounded-full px-2.5 py-1 font-mono text-[10px] font-bold tracking-[0.12em] uppercase md:text-[11px] ${w.link ? 'bg-[#c4ff5a]/12 text-[#c4ff5a]' : 'bg-[#60a5fa]/14 text-[#93c5fd]'}`}>
                        <span className={`size-1.5 rounded-full bg-current ${w.link ? 'wk-blink' : ''}`} />
                        {w.link ? 'Boarding · live' : 'Desktop · demo'}
                      </span>
                    </span>
                    <span className="hidden items-center gap-2 font-mono text-[12px] font-bold text-white/70 transition-colors group-hover:text-[#fde68a] lg:col-start-4 lg:row-start-1 lg:flex">
                      G{pad(i + 1)} <Arrow className="size-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                    </span>
                    <span aria-hidden="true" className="wk-plane pointer-events-none absolute top-1/2 -translate-y-1/2 text-[#fde68a]"><Plane className="size-5 rotate-90" /></span>
                  </a>
                ))}
              </div>

              <p className="mt-4 border-t border-white/10 px-1 pt-4 font-mono text-[10px] leading-relaxed tracking-[0.18em] text-white/40 uppercase md:text-[11px]">
                Remarks: every flight built by one crew · zero hand-offs · tap a flight to board<span className="wk-blink ml-1 text-[#fde68a]">_</span>
              </p>
            </div>
          </div>
        </section>

        {/* ============================== CASE FILES (colour-shifting) */}
        <section data-cases aria-label="Case studies" className="relative" style={{ background: WORK[0].bg, color: WORK[0].fg }}>
          {WORK.map((w, i) => <CaseFile key={w.slug} c={w} i={i} />)}
        </section>

        {/* ============================== OUTRO TICKET */}
        <section data-theme="dark" className="relative overflow-hidden bg-[#0b0b10] px-[5%] py-24 text-white md:py-36">
          <div className="sp-grid-bg pointer-events-none absolute inset-0" />
          <div className="relative mx-auto max-w-[1300px]">
            <Eyebrow>Next drop</Eyebrow>
            <h2 data-title className={`${anton} mt-4 text-[clamp(3.2rem,11vw,10rem)] leading-[0.88]`}>
              <Line>Slot {pad(WORK.length + 1)}</Line>
              <Line><span className={`${serif} text-[#c4ff5a]`}>is open.</span></Line>
            </h2>

            <a
              href="/lets-cook/"
              data-ticket
              className="group mt-12 flex max-w-[980px] flex-col overflow-visible md:mt-16 md:flex-row"
              aria-label="Start your project — let's cook"
            >
              <span className="relative flex-1 rounded-t-[26px] bg-[#c4ff5a] p-6 text-ink md:rounded-[26px_0_0_26px] md:p-10">
                <span className="flex justify-between font-mono text-[11px] font-bold tracking-[0.2em] uppercase">
                  <span>Admit one</span>
                  <span>No. {pad(WORK.length + 1)}</span>
                </span>
                <span className={`${anton} mt-6 block text-[clamp(2.2rem,7vw,4.6rem)] leading-[0.92]`}>Your project here</span>
                <span className="mt-4 block min-h-[2.6em] font-mono text-[15px] md:text-[17px]">
                  &gt; building <span data-idea className="font-bold">your wild idea</span><span className="sp-caret ml-0.5 inline-block h-[1.1em] w-[2px] translate-y-[3px] bg-ink" />
                </span>
              </span>
              {/* perforation */}
              <span aria-hidden="true" className="relative h-0 border-t-[3px] border-dashed border-ink bg-[#c4ff5a] md:h-auto md:w-0 md:border-t-0 md:border-l-[3px]">
                <span className="absolute -top-[14px] -left-[14px] size-7 rounded-full bg-[#0b0b10] md:-top-[14px] md:-left-[15px]" />
                <span className="absolute -top-[14px] -right-[14px] size-7 rounded-full bg-[#0b0b10] md:top-auto md:right-auto md:-bottom-[14px] md:-left-[15px]" />
              </span>
              <span className="flex origin-top-left items-center justify-between gap-4 rounded-b-[26px] bg-white p-6 text-ink transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:translate-y-1 group-hover:rotate-[3deg] md:w-[240px] md:flex-col md:items-start md:rounded-[0_26px_26px_0] md:p-8">
                <span className="font-mono text-[11px] font-bold tracking-[0.2em] uppercase">Tear here</span>
                <span className="flex items-center gap-3 text-[18px] font-bold md:mt-auto">
                  Let’s cook
                  <span className="grid size-11 place-items-center rounded-full bg-ink text-[#c4ff5a] transition-transform duration-300 group-hover:rotate-45"><Arrow /></span>
                </span>
              </span>
            </a>

            <p data-rv className="mt-10 text-[15px] text-white/60">
              Rather chat? <a href={WA} target="_blank" rel="noreferrer" className="font-semibold text-white underline decoration-[#c4ff5a] underline-offset-4">WhatsApp +91 99620 60337</a>
            </p>
          </div>
        </section>
      </main>
      {footer}
    </div>
  )
}
