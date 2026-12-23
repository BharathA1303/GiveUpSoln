import '@fontsource/anton/latin-400.css'
import '@fontsource/instrument-serif/latin-400-italic.css'
import '@fontsource-variable/unbounded/index.css'
import { useRef, type CSSProperties, type MouseEvent, type ReactNode } from 'react'
import { gsap, ScrollTrigger, useGSAP } from '../../lib/gsap'
import { setNavTheme, type NavTheme } from '../../lib/navTheme'
import { scroller } from '../../lib/useSmoothScroll'
import { Arrow } from '../kit'

const anton = "font-['Anton'] uppercase"
const serif = "font-['Instrument_Serif'] italic normal-case"
const WA = 'https://wa.me/919962060337'
const PAPER = '#efe9dc'

/* ------------------------------------------------------------------ the crew (facts from each person's own portfolio) */

type Person = {
  slug: string
  no: string
  page: string
  name: string
  first: string
  title: string
  role: string
  tease: string
  deck: string
  bio: string[]
  quote: { t: string; by: string }
  file: [string, string][]
  kit: string[]
  shipped?: { name: string; what: string; href?: string }[]
  hire?: string[]
  links: { label: string; href: string }[]
  bg: string
  ink: string
  ac: string
  acInk: string
  font: CSSProperties
}

export const CREW: Person[] = [
  {
    slug: 'bharath', no: '01', page: '04', name: 'Bharath A', first: 'Bharath', title: 'The Architect', role: 'Founder · System design & AI automation',
    tease: 'draws the blueprint, then builds all of it',
    deck: 'Founder and system architect. He plans how every piece fits — apps, APIs, cloud and AI automation — then builds it end to end.',
    bio: [
      'Bharath turns ideas into real products — from the clean interface you tap on to the backend that keeps it standing. He started GiveUp in Chennai while finishing his Computer Science degree, and builds by day as a Trainee Developer at Vianmax Techno Ventures: web apps, REST APIs and responsive UIs.',
      'His rule is simple: write clean code, solve the real problem, ship something that actually moves the needle for the business behind it.',
    ],
    quote: { t: 'Great software should feel effortless.', by: 'Bharath, on every product he ships' },
    file: [
      ['At GiveUp', 'Founder · System architect'],
      ['Covers', 'System design, AI automation, web & mobile'],
      ['Based', 'Chennai, India'],
      ['Day job', 'Trainee Developer, Vianmax Techno Ventures'],
      ['Projects', '10+ web apps, websites & tools'],
      ['Certified', '4 — incl. Software & Data Science (A+)'],
      ['Hackathons', 'HackForge 2025 (national level)'],
    ],
    kit: ['Python', 'JavaScript', 'C#', 'SQL', 'React', 'FastAPI', 'Flask', 'PostgreSQL', 'SQL Server', 'AWS EC2 / S3', 'Docker', 'Linux', 'n8n'],
    shipped: [
      { name: 'Hive', what: 'Role-based department workspaces, real-time', href: '/work/#hive' },
      { name: 'NotesDock', what: 'Cloud notes PWA — 2,300+ visits, 1,000+ downloads', href: '/work/#notes-dock' },
      { name: 'StockPulse India', what: 'Live Indian stock watchlist & order book' },
      { name: 'VeriBuy', what: 'AI that sniffs out fake products' },
    ],
    links: [
      { label: 'Portfolio', href: 'https://devbharath.netlify.app/' },
      { label: 'GitHub', href: 'https://github.com/BharathA1303' },
      { label: 'LinkedIn', href: 'https://www.linkedin.com/in/dev--bharath' },
    ],
    bg: '#2a0f63', ink: '#ffffff', ac: '#c4ff5a', acInk: '#1a0b3d',
    font: { fontFamily: 'Anton, var(--font-sans)', textTransform: 'uppercase', letterSpacing: '0.01em' },
  },
  {
    slug: 'shyam', no: '02', page: '12', name: 'Shyam V', first: 'Shyam', title: 'The Experience Maker', role: 'Co-Founder · UI/UX design',
    tease: 'makes it feel obvious to use',
    deck: 'Co-founder who decides how your product looks, feels and flows — then tests it on real people until nobody gets lost.',
    bio: [
      'Shyam is the reason a GiveUp product feels easy the first time you open it. He maps the user flows, designs the screens, builds clickable prototypes and keeps everything consistent with a proper design system.',
      'Then he hands the prototype to real users, watches where they hesitate, and fixes it before a single line of code is written. Fewer surprises at launch, fewer “where’s the button?” messages after it.',
    ],
    quote: { t: 'If someone has to think about where to tap, it’s not done yet.', by: 'Shyam, on every screen he designs' },
    file: [
      ['At GiveUp', 'Co-Founder · UI/UX'],
      ['Based', 'Chennai, India'],
      ['Designs', 'User flows, interfaces & design systems'],
      ['Builds', 'Clickable prototypes'],
      ['Tests', 'Usability testing with real users'],
    ],
    kit: ['Figma', 'UI design', 'UX research', 'User flows', 'Wireframes', 'Prototyping', 'Design systems', 'Usability testing'],
    hire: ['UI design for apps & websites', 'UX flows that feel obvious', 'Clickable prototypes', 'Usability testing'],
    links: [{ label: 'LinkedIn', href: 'https://www.linkedin.com/in/shyam-v-3b6232352/' }],
    bg: '#06312e', ink: '#effffb', ac: '#5eead4', acInk: '#021a19',
    font: { fontFamily: '"Unbounded Variable", var(--font-sans)', fontWeight: 700, letterSpacing: '-0.05em' },
  },
  {
    slug: 'sharathi', no: '03', page: '20', name: 'Sharathi M', first: 'Sharathi', title: 'The Problem Solver', role: 'Applications developer',
    tease: 'thinks sideways, ships straight',
    deck: 'Applications developer who builds software, websites and mobile apps — and solves the tricky parts in ways nobody saw coming.',
    bio: [
      'Sharathi builds user-centric products right where modern web meets cloud infrastructure. She’s studying Computer Science at D.G. Vaishnav College, co-built NotesDock — 2,300+ views and 1,000+ downloads — and runs her own production deploys on AWS with Docker, Nginx and PM2.',
      'Before GiveUp she interned as a Full Stack Developer at Webbed, building GoPro: a platform where students browse and submit project ideas. Between deploys, she presents research on AI at international conferences.',
    ],
    quote: { t: 'From student platforms to real-time chat apps — deployed on the cloud.', by: 'Sharathi, on what she builds' },
    file: [
      ['At GiveUp', 'Applications developer'],
      ['Superpower', 'Creative + logical problem solving'],
      ['Studying', 'B.S. Computer Science, D.G. Vaishnav College'],
      ['Interned', 'Full Stack Developer, Webbed'],
      ['Shipped', '4 projects + GoPro'],
      ['Research', '3 papers on AI, 2 at international conferences'],
      ['Hackathons', 'HackForge 2025'],
    ],
    kit: ['Python', 'JavaScript', 'SQL', 'React (Vite)', 'Node.js', 'Flask', 'Socket.IO', 'AWS EC2 / S3 / IAM', 'Docker', 'Nginx', 'PM2', 'CI/CD', 'Linux'],
    shipped: [
      { name: 'NotesDock', what: 'Student resource PWA, co-built with Bharath', href: '/work/#notes-dock' },
      { name: 'VibeChat', what: 'Music chat with real-time “Listen Together”', href: 'https://vibechat.ddns.net/' },
      { name: 'Plagiarism Detection Tool', what: 'Parallel web search checks, way faster' },
      { name: 'UI Extractor Toolkit', what: 'Chrome extension that lifts any page’s styles' },
    ],
    links: [
      { label: 'Portfolio', href: 'https://sharathi.netlify.app/' },
      { label: 'GitHub', href: 'https://github.com/Sharathim' },
      { label: 'LinkedIn', href: 'https://linkedin.com/in/sharathi-m' },
    ],
    bg: '#6b0f33', ink: '#fff4f7', ac: '#fde047', acInk: '#4a0620',
    font: { fontFamily: '"Instrument Serif", Georgia, serif', fontStyle: 'italic', letterSpacing: '-0.02em' },
  },
]

const SUPER = [
  { q: 'draw the whole system on a napkin', win: 0 },
  { q: 'spot the confusing button in two seconds', win: 1 },
  { q: 'solve it a way nobody else tried', win: 2 },
  { q: 'automate the boring part of your job', win: 0 },
  { q: 'redesign this card while you read it', win: 1 },
  { q: 'present a research paper about it', win: 2 },
]

/* deterministic torn-paper edge */
const TORN = (() => {
  let d = 'M0 40V22'
  let s = 11
  for (let x = 24; x <= 1200; x += 24) {
    s = (s * 9301 + 49297) % 233280
    d += `L${x} ${(6 + (s / 233280) * 26) | 0}`
  }
  return d + 'V40Z'
})()

/* starburst sticker outline */
const BURST = (() => {
  const pts: string[] = []
  for (let k = 0; k < 32; k++) {
    const a = (k / 32) * Math.PI * 2
    const r = k % 2 ? 41 : 50
    pts.push(`${(50 + r * Math.cos(a)).toFixed(1)}% ${(50 + r * Math.sin(a)).toFixed(1)}%`)
  }
  return `polygon(${pts.join(',')})`
})()

function jump(e: MouseEvent<HTMLAnchorElement>) {
  const href = e.currentTarget.getAttribute('href') ?? ''
  if (!href.startsWith('#')) return
  const el = document.getElementById(href.slice(1))
  if (!el) return
  e.preventDefault()
  if (scroller.lenis) scroller.lenis.scrollTo(el, { duration: 1.6 })
  else el.scrollIntoView({ behavior: 'smooth' })
}

/* ------------------------------------------------------------------ pieces */

function Torn({ fill }: { fill: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 1200 40" preserveAspectRatio="none" className="pointer-events-none absolute inset-x-0 -top-[23px] h-6 w-full md:-top-[31px] md:h-8" style={{ fill }}>
      <path d={TORN} />
    </svg>
  )
}

/** letters that press onto the page like fresh ink */
function Ink({ text, className = '', style, attr = 'data-ink' }: { text: string; className?: string; style?: CSSProperties; attr?: string }) {
  return (
    <span className={`block ${className}`} style={style} aria-label={text}>
      {[...text].map((ch, k) => (
        <span key={k} aria-hidden="true" {...{ [attr]: '' }} className="inline-block">
          {ch === ' ' ? '\u00a0' : ch}
        </span>
      ))}
    </span>
  )
}

/* ransom-note masthead: every letter cut from a different magazine */
const UNB: CSSProperties = { fontFamily: '"Unbounded Variable", var(--font-sans)', fontWeight: 900 }
const SER: CSSProperties = { fontFamily: '"Instrument Serif", Georgia, serif', fontStyle: 'italic', fontSize: '1.18em', lineHeight: 0.8 }
const ANT: CSSProperties = { fontFamily: 'Anton, var(--font-sans)' }
const RANSOM: { ch: string; bg: string; fg: string; f: CSSProperties; r: number; y: number; border?: boolean }[] = [
  { ch: 'T', bg: '#0b0b10', fg: PAPER, f: ANT, r: -6, y: 0.04 },
  { ch: 'H', bg: '#c4ff5a', fg: '#0b0b10', f: UNB, r: 4, y: -0.05 },
  { ch: 'E', bg: '#ffffff', fg: '#0b0b10', f: SER, r: -3, y: 0.06, border: true },
  { ch: ' ', bg: '', fg: '', f: {}, r: 0, y: 0 },
  { ch: 'C', bg: '#ff4fa3', fg: '#ffffff', f: ANT, r: 5, y: -0.03 },
  { ch: 'R', bg: '#6d28d9', fg: '#ffffff', f: SER, r: -4, y: 0.05 },
  { ch: 'E', bg: '#fde047', fg: '#0b0b10', f: UNB, r: 3, y: -0.06 },
  { ch: 'W', bg: '#0b0b10', fg: '#5eead4', f: ANT, r: -7, y: 0.03 },
]

/** where each name tag sits, and where its doodle note points from (phone / desktop) */
const TAGS = [
  { pos: 'left-[0%] top-[1%] w-[56%] lg:left-[1%] lg:top-[6%] lg:w-[31%]', r: -7, note: 'draws the blueprint', ns: 'left-[96%] top-[2%] lg:left-[98%] lg:-top-[4%]', row: '', svg: '' },
  { pos: 'right-[0%] top-[33%] w-[56%] lg:right-auto lg:left-[35%] lg:top-[40%] lg:w-[31%]', r: 5, note: 'co-boss, pixel police', ns: 'right-[96%] top-[4%] lg:right-auto lg:left-[98%] lg:top-[30%]', row: 'flex-row-reverse lg:flex-row', svg: '-scale-x-100 lg:scale-x-100' },
  { pos: 'left-[3%] top-[65%] w-[56%] lg:left-auto lg:right-[0%] lg:top-[2%] lg:w-[31%]', r: -3, note: 'solves it sideways', ns: 'left-[96%] top-[6%] lg:left-auto lg:right-[99%] lg:top-[34%]', row: 'lg:flex-row-reverse', svg: 'lg:-scale-x-100' },
]

/** "HELLO my name is" sticker, slapped onto the cover */
function NameTag({ p, i }: { p: Person; i: number }) {
  const t = TAGS[i]
  return (
    <a href={`#${p.slug}`} onClick={jump} data-tag aria-label={`${p.name}, ${p.title} — read the feature`} className={`group absolute block outline-none ${t.pos}`} style={{ rotate: `${t.r}deg`, zIndex: 2 + i }}>
      <span data-tagin className="@container relative block">
        <span className="relative block overflow-hidden rounded-[6cqw] shadow-[0_18px_34px_-14px_rgb(11_11_16/0.55)] transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:-translate-y-[4%] group-hover:scale-[1.05] group-hover:-rotate-2" style={{ background: p.bg }}>
          <span className="block px-[6cqw] pt-[4.5cqw] pb-[3cqw] text-center text-white">
            <span className={`${anton} block text-[19cqw] leading-[0.92] tracking-[0.02em]`}>Hello</span>
            <span className="block font-mono text-[5.4cqw] font-bold tracking-[0.2em] uppercase opacity-85">my name is</span>
          </span>
          <span className="mx-[3.5cqw] mb-[3.5cqw] block rounded-[3.5cqw] bg-white px-[4cqw] pt-[5cqw] pb-[4cqw] text-center">
            <span className="block truncate text-[17cqw] leading-[1.05]" style={{ ...p.font, color: p.bg }}>{p.first}</span>
            <span className="mt-[2cqw] block font-mono text-[4.6cqw] font-bold tracking-[0.14em] text-ink/55 uppercase">{p.title}</span>
          </span>
          <span aria-hidden="true" className="tm-peel absolute right-0 bottom-0 size-[13cqw] group-hover:size-[22cqw]" />
        </span>
      </span>
      <span data-note aria-hidden="true" className={`pointer-events-none absolute flex w-max items-start gap-1 ${t.ns} ${t.row}`}>
        <svg viewBox="0 0 60 44" className={`mt-2 h-[30px] w-[42px] shrink-0 overflow-visible lg:h-[40px] lg:w-[56px] ${t.svg}`}>
          <path data-doodle pathLength={1} strokeDasharray="1" strokeDashoffset="1" d="M56 6C40 4 18 10 8 34M8 34l-3-12M8 34l11-6" fill="none" stroke="#0b0b10" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <span className={`${serif} max-w-[9.5em] text-[16px] leading-[1.05] text-ink lg:text-[21px]`}>{t.note}</span>
      </span>
    </a>
  )
}

function Spread({ p, i }: { p: Person; i: number }) {
  return (
    <section
      id={p.slug}
      data-spread={i}
      data-theme="dark"
      aria-labelledby={`n-${p.slug}`}
      className="relative"
      style={{ background: p.bg, color: p.ink, ['--ac' as string]: p.ac, ['--mk' as string]: `${p.ac}66` } as CSSProperties}
    >
      <Torn fill={p.bg} />
      <div className="mx-auto grid max-w-[1500px] gap-10 px-[5%] pt-20 pb-20 md:pt-28 md:pb-28 lg:grid-cols-[0.78fr_1.22fr] lg:gap-[5vw]">
        {/* left page: the portrait plate */}
        <div className={i % 2 ? 'lg:order-2' : ''}>
          <figure className="lg:sticky lg:top-[12vh]">
            <div data-plate className="@container relative mx-auto aspect-[4/5] w-full max-w-[460px] overflow-hidden rounded-t-full border-2 border-current/25" style={{ background: `linear-gradient(170deg, ${p.ac}26, transparent 70%)` }}>
              <span data-dots aria-hidden="true" className="tm-dots absolute inset-[-20%] opacity-30" style={{ color: p.ac }} />
              <span data-init aria-hidden="true" className="absolute inset-x-0 bottom-[8%] text-center text-[72cqw] leading-[0.8]" style={{ ...p.font, color: p.ac }}>
                {p.first[0]}
              </span>
              <span className="absolute top-[14%] left-1/2 -translate-x-1/2 rounded-full border border-current/30 px-3 py-1 font-mono text-[10px] tracking-[0.2em] whitespace-nowrap uppercase opacity-75">
                Fig. {p.no}
              </span>
            </div>
            <figcaption className="mx-auto mt-4 flex max-w-[460px] justify-between gap-4 font-mono text-[10.5px] tracking-[0.14em] uppercase opacity-60">
              <span>{p.name}, photographed never.</span>
              <span className="text-right">Too busy shipping.</span>
            </figcaption>
          </figure>
        </div>

        {/* right page: the article */}
        <article className="min-w-0">
          <p className="flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-[11px] tracking-[0.18em] uppercase">
            <span className="font-bold">Feature · p.{p.page}</span>
            <span className="opacity-60">{p.role}</span>
          </p>
          <h2 id={`n-${p.slug}`} className="mt-5">
            <Ink text={p.name} attr="data-nch" className="text-[clamp(3.4rem,15vw,6rem)] leading-[0.9] lg:text-[clamp(4rem,7vw,8rem)]" style={p.font} />
            <span className={`${serif} mt-2 block text-[clamp(1.6rem,6vw,2.4rem)] leading-tight`} style={{ color: p.ac }}>{p.title}</span>
          </h2>
          <p data-rv className="mt-6 max-w-[56ch] text-[18px] leading-snug font-semibold tracking-[-0.01em] md:text-[21px]">{p.deck}</p>

          <div data-rv className="mt-8 grid gap-5 text-[15.5px] leading-relaxed opacity-85 md:columns-2 md:gap-8 md:text-[16px] [&>p]:break-inside-avoid">
            {p.bio.map((b, k) => (
              <p key={k} className={k === 0 ? "first-letter:float-left first-letter:mt-1 first-letter:mr-3 first-letter:font-['Anton'] first-letter:text-[4.4em] first-letter:leading-[0.78] first-letter:text-[var(--ac)]" : 'mt-5 md:mt-0'}>
                {b}
              </p>
            ))}
          </div>

          <blockquote className="mt-10 border-l-4 pl-5 md:pl-7" style={{ borderColor: p.ac }}>
            <p className={`${serif} text-[clamp(1.9rem,7vw,3.2rem)] leading-[1.08]`}>
              <span data-mark className="tm-mark">“{p.quote.t}”</span>
            </p>
            <footer className="mt-3 font-mono text-[11px] tracking-[0.16em] uppercase opacity-60">— {p.quote.by}</footer>
          </blockquote>

          {/* classified file: the redaction bars slide off */}
          <div data-file className="mt-10 rounded-[20px] border-2 border-current/80 p-5 md:p-7">
            <p className="flex items-center justify-between font-mono text-[10.5px] font-bold tracking-[0.2em] uppercase">
              <span>File no. GU-{p.no}</span>
              <span className="rounded-full px-2.5 py-1" style={{ background: p.ac, color: p.acInk }}>Declassified</span>
            </p>
            <dl className="mt-4 grid gap-x-8 sm:grid-cols-2">
              {p.file.map(([k, v]) => (
                <div key={k} className="flex flex-col gap-1 border-t border-current/15 py-3">
                  <dt className="font-mono text-[10px] tracking-[0.18em] uppercase opacity-55">{k}</dt>
                  <dd className="relative w-fit text-[15px] leading-snug font-semibold">
                    {v}
                    <span data-redact aria-hidden="true" className="absolute -inset-x-1 -inset-y-0.5 origin-right rounded-[3px] bg-current" />
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {p.shipped && (
            <div className="mt-10">
              <p className="font-mono text-[10.5px] tracking-[0.2em] uppercase opacity-55">Shipped by {p.first}</p>
              <ol className="mt-3">
                {p.shipped.map((s, k) => {
                  const body = (
                    <>
                      <span className="font-mono text-[11px] opacity-50">{String(k + 1).padStart(2, '0')}</span>
                      <span className="min-w-0">
                        <span className="block text-[19px] leading-tight font-bold tracking-[-0.02em] md:text-[22px]">{s.name}</span>
                        <span className="mt-0.5 block text-[13.5px] opacity-65">{s.what}</span>
                      </span>
                      {s.href ? <Arrow className="size-4 transition-transform duration-300 group-hover:rotate-45" /> : <span />}
                    </>
                  )
                  const cls = 'group grid grid-cols-[2rem_1fr_auto] items-center gap-3 border-t border-current/15 py-3.5'
                  return (
                    <li key={s.name} data-row>
                      {s.href ? (
                        <a href={s.href} {...(s.href.startsWith('http') ? { target: '_blank', rel: 'noreferrer' } : {})} className={`${cls} transition-colors hover:text-[var(--ac)]`}>{body}</a>
                      ) : (
                        <div className={cls}>{body}</div>
                      )}
                    </li>
                  )
                })}
              </ol>
            </div>
          )}

          {p.hire && (
            <div className="mt-10">
              <p className="font-mono text-[10.5px] tracking-[0.2em] uppercase opacity-55">Hire {p.first} for</p>
              <ul className="mt-3 grid gap-2.5 sm:grid-cols-2">
                {p.hire.map((h) => (
                  <li key={h} data-row className="flex items-center gap-3 rounded-[14px] bg-current/10 px-4 py-3.5 text-[15px] font-semibold">
                    <span className="grid size-6 shrink-0 place-items-center rounded-full text-[12px] font-bold" style={{ background: p.ac, color: p.acInk }}>✓</span>
                    {h}
                  </li>
                ))}
              </ul>
            </div>
          )}

          <p className="mt-10 font-mono text-[10.5px] tracking-[0.2em] uppercase opacity-55">The toolkit</p>
          <ul data-kit className="mt-3 flex flex-wrap gap-1.5">
            {p.kit.map((t) => (
              <li key={t} className="rounded-full border border-current/25 px-3 py-1.5 font-mono text-[11.5px]">{t}</li>
            ))}
          </ul>

          <div className="mt-9 flex flex-wrap gap-2">
            {p.links.map((l) => (
              <a key={l.label} href={l.href} target="_blank" rel="noreferrer" className="group inline-flex items-center gap-2 rounded-full py-2.5 pr-3 pl-5 text-[14px] font-bold transition-transform hover:scale-[1.04]" style={{ background: p.ac, color: p.acInk }}>
                {l.label}
                <Arrow className="size-3.5 transition-transform duration-300 group-hover:rotate-45" />
              </a>
            ))}
          </div>
        </article>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ page */

export function TeamPage({ footer }: { footer: ReactNode }) {
  const root = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const q = gsap.utils.selector(root)
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      const hover = window.matchMedia('(hover: hover) and (min-width: 1024px)').matches
      const cleanups: (() => void)[] = []
      let theme: NavTheme = 'light'
      const nav = (t: NavTheme) => { if (t !== theme) { theme = t; setNavTheme(t) } }
      setNavTheme('light')

      q('[data-theme]').forEach((el: Element) => {
        const t = (el as HTMLElement).dataset.theme as NavTheme
        ScrollTrigger.create({ trigger: el, start: 'top 48px', end: 'bottom 48px', onToggle: (s) => s.isActive && nav(t) })
      })

      /* ---------- cover: ransom letters drop, name tags get slapped on, doodles sketch themselves */
      const jolt = q('[data-jolt]')[0]
      const tl = gsap.timeline({ defaults: { ease: 'expo.out' }, delay: 0.15 })
      tl.set(q('[data-hero]'), { visibility: 'visible' })
        .from(q('[data-bar] > *'), { y: -14, autoAlpha: 0, duration: 0.8, stagger: 0.08 }, 0)
        .from(q('[data-rl]'), { yPercent: -160, rotation: () => gsap.utils.random(-50, 50), autoAlpha: 0, duration: 0.9, ease: 'back.out(1.8)', stagger: 0.07 }, 0.1)
        .from(q('[data-cl]'), { y: 30, autoAlpha: 0, duration: 1, stagger: 0.1 }, 0.7)
        .add(() => q('[data-cover] .tm-mark').forEach((m: Element) => m.classList.add('is-on')), 1.15)
      ;(q('[data-tag]') as HTMLElement[]).forEach((tag, k) => {
        const at = 1 + k * 0.32
        tl.from(tag, { scale: 1.9, rotation: k % 2 ? 14 : -14, autoAlpha: 0, duration: 0.36, ease: 'power3.in' }, at)
          .fromTo(jolt, { y: 0 }, { keyframes: { y: [0, 5, -3, 1, 0] }, duration: 0.35, ease: 'none' }, at + 0.36)
      })
      tl.to(q('[data-doodle]'), { strokeDashoffset: 0, duration: 0.6, ease: 'power2.inOut', stagger: 0.15 }, 2.05)
        .from(q('[data-note] > span'), { autoAlpha: 0, x: -8, duration: 0.6, stagger: 0.15 }, 2.25)
        .from(q('[data-burst]'), { scale: 0, rotation: -140, duration: 1, ease: 'back.out(2.2)' }, 2.3)
      if (reduce) tl.progress(1)

      /* name tags drift with the cursor (desktop) */
      const cover = q('[data-cover]')[0] as HTMLElement
      if (hover && !reduce && cover) {
        const inner = q('[data-tagin]') as HTMLElement[]
        const mx = inner.map((a) => gsap.quickTo(a, 'x', { duration: 0.9, ease: 'power3.out' }))
        const my = inner.map((a) => gsap.quickTo(a, 'y', { duration: 0.9, ease: 'power3.out' }))
        const move = (e: PointerEvent) => {
          const nx = e.clientX / window.innerWidth - 0.5
          const ny = e.clientY / window.innerHeight - 0.5
          mx.forEach((m, k) => m(nx * [-30, 18, 40][k]))
          my.forEach((m, k) => m(ny * [-18, 24, 14][k]))
        }
        cover.addEventListener('pointermove', move)
        cleanups.push(() => cover.removeEventListener('pointermove', move))
      }

      /* ---------- the cover swings open on scroll, the contents page is underneath */
      const stage = q('[data-stage]')[0] as HTMLElement
      const open = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: stage, start: 'top top', end: '+=110%', pin: true, scrub: reduce ? true : 0.6,
          onUpdate: (s) => nav(s.progress > 0.42 ? 'dark' : 'light'),
          onLeaveBack: () => nav('light'),
        },
      })
      open.to(q('[data-cover]'), { rotationY: -100, ease: 'power2.in', duration: 1 }, 0)
        .to(q('[data-cover-shade]'), { opacity: 0.6, duration: 1 }, 0)
        .fromTo(q('[data-shade]'), { opacity: 0.85 }, { opacity: 0, duration: 0.9 }, 0)
        .from(q('[data-toc-head]'), { y: 40, autoAlpha: 0, duration: 0.45, ease: 'power2.out' }, 0.3)
        .fromTo(q('[data-scrib]'), { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.35 }, 0.45)
        .from(q('[data-ednote]'), { y: 60, rotation: 9, autoAlpha: 0, duration: 0.4, ease: 'power2.out' }, 0.5)
        .from(q('[data-toc]'), { x: 70, autoAlpha: 0, duration: 0.4, stagger: 0.07, ease: 'power2.out' }, 0.42)
        .set(q('[data-cover]'), { autoAlpha: 0 }, 1)

      /* ---------- feature spreads */
      ScrollTrigger.batch(q('[data-rv]'), {
        start: 'top 88%', once: true,
        onEnter: (els) => gsap.from(els, { y: 34, autoAlpha: 0, duration: 1, ease: 'expo.out', stagger: 0.08, overwrite: true }),
      })
      ;(q('[data-spread]') as HTMLElement[]).forEach((sec, i) => {
        const chars = sec.querySelectorAll('[data-nch]')
        const marks = sec.querySelectorAll('[data-mark]')
        const reds = sec.querySelectorAll('[data-redact]')
        if (reduce) {
          marks.forEach((m) => m.classList.add('is-on'))
          gsap.set(reds, { scaleX: 0 })
          return
        }
        // the page slides over the previous one with a slight hand-placed tilt
        gsap.from(sec, { y: 90, rotation: i % 2 ? 1.4 : -1.4, transformOrigin: '50% 0%', ease: 'none', scrollTrigger: { trigger: sec, start: 'top bottom', end: 'top 45%', scrub: true } })
        gsap.from(chars, { scaleY: 0, yPercent: 20, transformOrigin: '50% 100%', duration: 1, ease: 'expo.out', stagger: 0.045, scrollTrigger: { trigger: chars[0], start: 'top 88%', once: true } })
        const plate = sec.querySelector('[data-plate]')
        gsap.from(plate, { y: 80, autoAlpha: 0, duration: 1.3, ease: 'expo.out', scrollTrigger: { trigger: plate, start: 'top 88%', once: true } })
        gsap.fromTo(sec.querySelector('[data-dots]'), { scale: 1.7 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: sec, start: 'top bottom', end: 'top top', scrub: true } })
        gsap.fromTo(sec.querySelector('[data-init]'), { yPercent: 18 }, { yPercent: -6, ease: 'none', scrollTrigger: { trigger: sec, start: 'top bottom', end: 'bottom top', scrub: true } })
        marks.forEach((m) => ScrollTrigger.create({ trigger: m, start: 'top 82%', once: true, onEnter: () => m.classList.add('is-on') }))
        gsap.to(reds, { scaleX: 0, duration: 0.65, ease: 'power3.inOut', stagger: 0.11, scrollTrigger: { trigger: sec.querySelector('[data-file]'), start: 'top 78%', once: true } })
        gsap.from(sec.querySelectorAll('[data-row]'), { x: -30, autoAlpha: 0, duration: 0.9, ease: 'expo.out', stagger: 0.08, scrollTrigger: { trigger: sec.querySelector('[data-row]'), start: 'top 97%', once: true } })
        gsap.from(sec.querySelectorAll('[data-kit] > li'), { scale: 0.5, autoAlpha: 0, duration: 0.6, ease: 'back.out(2.4)', stagger: 0.03, scrollTrigger: { trigger: sec.querySelector('[data-kit]'), start: 'top 92%', once: true } })
      })

      /* ---------- yearbook superlatives: cards get pinned up, winners circled */
      const board = q('[data-board]')[0]
      const cards = q('[data-sup]') as HTMLElement[]
      if (reduce) {
        gsap.set(q('[data-loop]'), { strokeDashoffset: 0 })
      } else {
        gsap.from(cards, {
          y: -70, rotation: () => gsap.utils.random(-14, 14), autoAlpha: 0, duration: 1, ease: 'back.out(1.6)', stagger: 0.09,
          scrollTrigger: { trigger: board, start: 'top 80%', once: true },
        })
        cards.forEach((c, k) => {
          gsap.to(c.querySelector('[data-loop]'), { strokeDashoffset: 0, duration: 0.8, ease: 'power2.inOut', delay: 0.5 + (k % 3) * 0.12, scrollTrigger: { trigger: c, start: 'top 85%', once: true } })
          gsap.from(c.querySelector('[data-tick]'), { scale: 0, rotation: -40, duration: 0.5, ease: 'back.out(3)', delay: 1.1 + (k % 3) * 0.12, scrollTrigger: { trigger: c, start: 'top 85%', once: true } })
        })
      }

      /* ---------- back cover */
      const bc = q('[data-bc] [data-ink]')
      if (!reduce) gsap.from(bc, { scaleY: 0, transformOrigin: '50% 100%', duration: 1, ease: 'expo.out', stagger: 0.04, scrollTrigger: { trigger: q('[data-bc]')[0], start: 'top 85%', once: true } })
      const seal = q('[data-seal]')[0]
      if (seal) ScrollTrigger.create({ trigger: seal, start: 'top bottom', end: 'bottom top', toggleClass: 'tm-run' })

      ScrollTrigger.sort()
      ScrollTrigger.refresh()
      return () => cleanups.forEach((f) => f())
    },
    { scope: root },
  )

  return (
    <div ref={root}>
      <main className="overflow-x-clip">
        {/* ============================== COVER → CONTENTS (pinned, the cover swings open) */}
        <section aria-label="The Crew Issue — cover and contents" className="relative">
          <div data-stage className="relative h-svh overflow-hidden bg-[#121014] [perspective:2200px]">
            {/* contents page, underneath */}
            <div data-contents className="absolute inset-0 flex flex-col justify-center overflow-hidden px-[5%] pt-[72px] pb-5 md:pt-24" style={{ color: PAPER }}>
              <span aria-hidden="true" className="tm-dots pointer-events-none absolute inset-0 text-white opacity-[0.06]" />
              <span aria-hidden="true" className={`${anton} pointer-events-none absolute -right-[4vw] -bottom-[6vw] text-[34vw] leading-none text-white/[0.03]`}>01</span>
              <div className="relative mx-auto grid w-full max-w-[1400px] gap-4 lg:grid-cols-[0.8fr_1.2fr] lg:items-center lg:gap-[5vw]">
                <div data-toc-head className="relative">
                  <p className="flex items-center gap-3 font-mono text-[10px] tracking-[0.2em] text-white/50 uppercase md:text-[10.5px]">
                    <span className="rounded-full bg-[#c4ff5a] px-2 py-0.5 font-bold text-ink">In this issue</span> Vol. 01 · The Crew Issue
                  </p>
                  <h2 className={`${serif} relative mt-1 w-fit text-[clamp(3.4rem,14vw,9.5rem)] leading-[0.92]`}>
                    Contents
                    <svg aria-hidden="true" viewBox="0 0 300 24" preserveAspectRatio="none" className="absolute -bottom-[0.06em] left-[2%] h-[0.16em] w-[96%] overflow-visible">
                      <path data-scrib pathLength={1} strokeDasharray="1" strokeDashoffset="1" d="M4 14C60 4 120 20 180 10S270 6 296 14" fill="none" stroke="#ff4fa3" strokeWidth="6" strokeLinecap="round" />
                    </svg>
                  </h2>
                  <div data-ednote className="relative mt-7 hidden max-w-[400px] rotate-[-2deg] rounded-[6px] p-5 text-ink shadow-[0_24px_40px_-20px_rgb(0_0_0/0.8)] sm:block" style={{ background: PAPER }}>
                    <span aria-hidden="true" className="absolute -top-3 left-8 h-6 w-20 rotate-[-4deg] bg-[#fde047]/85" />
                    <p className="font-mono text-[10px] font-bold tracking-[0.2em] uppercase opacity-55">Editor’s note</p>
                    <p className="mt-2 text-[15px] leading-relaxed">The people you talk to are the people who build it. No account managers, no hand-offs, no “let me check with the team”. That’s the whole business model.</p>
                    <div className="mt-4 flex items-center justify-between gap-3">
                      <span className={`${serif} text-[22px] leading-none`}>— Bharath, editor-in-chief</span>
                      <span className="flex -space-x-2">
                        {CREW.map((c) => (
                          <span key={c.slug} className="grid size-8 place-items-center rounded-full border-2 text-[14px]" style={{ background: c.bg, color: c.ac, borderColor: PAPER, ...c.font }}>{c.first[0]}</span>
                        ))}
                      </span>
                    </div>
                  </div>
                </div>

                <ol className="min-w-0">
                  {CREW.map((p) => (
                    <li key={p.slug} data-toc>
                      <a href={`#${p.slug}`} onClick={jump} className="tm-row group grid grid-cols-[auto_1fr_auto] items-center gap-3 border-t border-white/15 px-2 py-2 md:gap-6 md:px-4 md:py-3.5" style={{ ['--c' as string]: p.ac, ['--ci' as string]: p.acInk } as CSSProperties}>
                        <span className={`${anton} tm-outline text-[clamp(2.3rem,9vw,4.4rem)] leading-none`}>{p.page}</span>
                        <span className="min-w-0">
                          <span className="tm-nm block truncate text-[clamp(1.45rem,6.2vw,2.8rem)] leading-[1.05] transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:translate-x-2" style={{ ...p.font, ['--nm' as string]: p.ac } as CSSProperties}>{p.name}</span>
                          <span className="mt-0.5 block truncate text-[12px] opacity-60 md:text-[14px]">{p.title} — {p.tease}</span>
                        </span>
                        <span className="flex items-center gap-3">
                          <span className="hidden rounded-full border border-current/40 px-3 py-1 font-mono text-[10px] font-bold tracking-[0.14em] uppercase xl:inline">{p.role.split(' · ')[0]}</span>
                          <span className="grid size-9 place-items-center rounded-full border border-current/40 transition-transform duration-500 group-hover:rotate-45 md:size-11"><Arrow className="size-4" /></span>
                        </span>
                      </a>
                    </li>
                  ))}
                  <li data-toc>
                    <a href="#superlatives" onClick={jump} className="tm-row group grid grid-cols-[auto_1fr_auto] items-center gap-3 border-t border-white/15 px-2 py-2 md:gap-6 md:px-4 md:py-3.5" style={{ ['--c' as string]: '#ffffff', ['--ci' as string]: '#0b0b10' } as CSSProperties}>
                      <span className={`${anton} tm-outline text-[clamp(2.3rem,9vw,4.4rem)] leading-none`}>28</span>
                      <span className={`${anton} block text-[clamp(1.3rem,5.4vw,2.4rem)] leading-[1.05]`}>Most likely to…</span>
                      <span className="grid size-9 place-items-center rounded-full border border-current/40 transition-transform duration-500 group-hover:rotate-45 md:size-11"><Arrow className="size-4" /></span>
                    </a>
                  </li>
                  <li data-toc>
                    <a href="#back-cover" onClick={jump} className="tm-row group grid grid-cols-[auto_1fr_auto] items-center gap-3 border-y border-white/15 px-2 py-2 md:gap-6 md:px-4 md:py-3.5" style={{ ['--c' as string]: '#c4ff5a', ['--ci' as string]: '#0b0b10' } as CSSProperties}>
                      <span className={`${anton} tm-outline text-[clamp(2.3rem,9vw,4.4rem)] leading-none`}>32</span>
                      <span className={`${serif} block text-[clamp(1.45rem,5.8vw,2.6rem)] leading-[1.05]`}>Hire the whole crew</span>
                      <span className="grid size-9 place-items-center rounded-full border border-current/40 transition-transform duration-500 group-hover:rotate-45 md:size-11"><Arrow className="size-4" /></span>
                    </a>
                  </li>
                </ol>
              </div>
            </div>
            <div data-shade aria-hidden="true" className="pointer-events-none absolute inset-0 bg-black" />

            {/* the cover */}
            <div data-cover className="absolute inset-0 flex origin-left flex-col overflow-hidden px-[5%] pt-[76px] text-ink [backface-visibility:hidden] md:pt-24" style={{ background: PAPER }}>
              <span aria-hidden="true" className="tm-grain pointer-events-none absolute inset-0 opacity-50" />
              <div data-hero data-bar className="relative z-10 flex items-center justify-between gap-3 border-y-2 border-ink py-1.5 font-mono text-[9.5px] font-bold tracking-[0.16em] uppercase md:text-[11px]">
                <span>Vol. 01 · The Crew Issue</span>
                <span className="hidden sm:inline">Chennai · December 2026</span>
                <span>₹0 · Free forever</span>
              </div>

              <div data-jolt className="relative flex min-h-0 flex-1 flex-col">
                <div data-hero aria-hidden="true" className="relative z-10 mt-4 flex justify-center gap-[0.05em] text-[12.6vw] leading-none uppercase md:mt-5 lg:text-[9.6vw]">
                  {RANSOM.map((l, k) =>
                    l.ch === ' ' ? (
                      <span key={k} className="w-[0.28em]" />
                    ) : (
                      <span key={k} data-rl className={`inline-grid h-[1.04em] min-w-[0.74em] place-items-center rounded-[0.05em] px-[0.08em] shadow-[0_0.04em_0.08em_rgb(0_0_0/0.25)] ${l.border ? 'border-[0.03em] border-ink' : ''}`} style={{ background: l.bg, color: l.fg, rotate: `${l.r}deg`, translate: `0 ${l.y}em`, ...l.f }}>
                        {l.ch}
                      </span>
                    ),
                  )}
                </div>

                <div className="relative flex min-h-0 flex-1 flex-col">
                  <div className="relative z-10 mt-4 lg:absolute lg:bottom-[9%] lg:left-0 lg:mt-0 lg:w-[38%]">
                    <h1 data-hero data-cl className={`${anton} text-[clamp(2rem,10vw,3.4rem)] leading-[0.92] lg:text-[clamp(3rem,4.4vw,5.2rem)]`}>
                      <span className="sr-only">Who’s behind GiveUp Solutions: </span>
                      Three humans. <span className="tm-mark">Zero middlemen.</span>
                    </h1>
                    <p data-hero data-cl className={`${serif} mt-2 text-[clamp(1.1rem,4.6vw,1.6rem)] leading-tight lg:mt-4 lg:text-[clamp(1.4rem,1.9vw,2.1rem)]`}>
                      Inside: the people who actually build your stuff.
                    </p>
                    <p data-hero data-cl className="mt-3 hidden font-mono text-[11px] font-bold tracking-[0.14em] uppercase lg:block">
                      + Yearbook superlatives · scroll to open ↓
                    </p>
                  </div>

                  <div data-hero className="relative z-[1] mt-5 min-h-[300px] flex-1 lg:absolute lg:top-[4%] lg:right-0 lg:bottom-[4%] lg:mt-0 lg:w-[58%]">
                    {CREW.map((p, i) => <NameTag key={p.slug} p={p} i={i} />)}
                    <span
                      data-burst
                      aria-hidden="true"
                      className={`${anton} absolute right-[2%] bottom-[2%] z-[6] grid size-[86px] place-items-center bg-[#ff4fa3] text-center text-[13px] leading-[1.02] text-white lg:size-[118px] lg:text-[17px]`}
                      style={{ clipPath: BURST }}
                    >
                      <span className="tm-wobble block">New!<br />3 humans<br />inside</span>
                    </span>
                  </div>
                </div>
              </div>
              <div data-cover-shade aria-hidden="true" className="pointer-events-none absolute inset-0 z-20 bg-[linear-gradient(90deg,transparent,rgb(0_0_0/0.7))] opacity-0" />
            </div>
          </div>
        </section>

        {/* ============================== FEATURE SPREADS */}
        {CREW.map((p, i) => <Spread key={p.slug} p={p} i={i} />)}

        {/* ============================== SUPERLATIVES */}
        <section id="superlatives" data-theme="light" className="relative text-ink" style={{ background: PAPER }}>
          <Torn fill={PAPER} />
          <span aria-hidden="true" className="tm-grain pointer-events-none absolute inset-0 opacity-50" />
          <div className="relative mx-auto max-w-[1400px] px-[5%] py-20 md:py-28">
            <p className="font-mono text-[11px] font-bold tracking-[0.2em] uppercase">p.28 · Yearbook · class of 2026</p>
            <h2 className={`${anton} mt-3 text-[clamp(3rem,12vw,9rem)] leading-[0.88]`}>
              Most likely <span className={`${serif} text-[#6d28d9]`}>to…</span>
            </h2>
            <p className="mt-4 max-w-[46ch] text-[16px] leading-relaxed text-ink/65">The votes are in. Results certified by absolutely nobody, accurate anyway.</p>

            <div data-board className="mt-12 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
              {SUPER.map((s, k) => {
                const w = CREW[s.win]
                return (
                  <div key={s.q} data-sup className="relative rounded-[6px] bg-white p-6 pt-8 shadow-[0_18px_40px_-18px_rgb(11_11_16/0.4)]" style={{ rotate: `${[-2, 1.5, -1, 2, -1.5, 1][k]}deg` }}>
                    <span aria-hidden="true" className="absolute -top-3 left-1/2 h-6 w-24 -translate-x-1/2 rotate-[-3deg] bg-[#fde047]/80 shadow-sm" />
                    <p className="font-mono text-[10.5px] font-bold tracking-[0.2em] text-ink/50 uppercase">Most likely to</p>
                    <p className={`${serif} mt-2 min-h-[2.3em] text-[clamp(1.6rem,6vw,2rem)] leading-[1.08]`}>{s.q}</p>
                    <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-3">
                      {CREW.map((c, j) => (
                        <li key={c.slug} className={`relative px-1 text-[15px] font-bold ${j === s.win ? '' : 'text-ink/35'}`}>
                          {c.first}
                          {j === s.win && (
                            <>
                              <svg aria-hidden="true" viewBox="0 0 200 60" preserveAspectRatio="none" className="pointer-events-none absolute -inset-x-3 -inset-y-2 h-[calc(100%+16px)] w-[calc(100%+24px)] overflow-visible">
                                <path data-loop pathLength={1} strokeDasharray="1" strokeDashoffset="1" d="M24 34C20 12 140 2 184 20c18 10-2 32-72 34C44 56 4 46 10 28 15 14 64 6 116 9" fill="none" stroke={w.bg} strokeWidth="4" strokeLinecap="round" />
                              </svg>
                              <span data-tick aria-hidden="true" className="absolute -top-3 -right-5 grid size-6 place-items-center rounded-full text-[12px] text-white" style={{ background: w.bg }}>✓</span>
                              <span className="sr-only"> (winner)</span>
                            </>
                          )}
                        </li>
                      ))}
                    </ul>
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        {/* ============================== BACK COVER (ad) */}
        <section id="back-cover" data-theme="light" className="relative bg-[#c4ff5a] text-ink">
          <Torn fill="#c4ff5a" />
          <div className="mx-auto grid max-w-[1400px] items-center gap-12 px-[5%] py-20 md:py-28 lg:grid-cols-[1.35fr_0.65fr]">
            <div>
              <p className="inline-block border-2 border-ink px-2.5 py-1 font-mono text-[10.5px] font-bold tracking-[0.24em] uppercase">Advertisement</p>
              <h2 data-bc className={`${anton} mt-5 text-[clamp(3.4rem,14vw,10.5rem)] leading-[0.86]`}>
                <Ink text="Hire the" />
                <span className={`${serif} block text-[1.02em] leading-[0.95]`}>whole crew.</span>
              </h2>
              <p className="mt-6 max-w-[44ch] text-[17px] leading-relaxed text-ink/75 md:text-[19px]">
                One chat. Three builders. Zero middlemen. Tell us the idea — we reply within 24 hours.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href="/lets-cook/" className="group inline-flex items-center gap-3 rounded-full bg-ink py-1.5 pr-1.5 pl-6 text-[15px] font-bold text-white transition-transform hover:scale-[1.03]">
                  Let’s cook
                  <span className="grid size-10 place-items-center rounded-full bg-[#c4ff5a] text-ink transition-transform duration-300 group-hover:rotate-45"><Arrow /></span>
                </a>
                <a href={WA} target="_blank" rel="noreferrer" className="inline-flex items-center rounded-full border-2 border-ink px-6 py-3 text-[15px] font-bold transition-colors hover:bg-ink hover:text-[#c4ff5a]">
                  WhatsApp us
                </a>
              </div>
            </div>
            <div data-seal className="relative mx-auto aspect-square w-[min(78vw,340px)]">
              <svg viewBox="0 0 200 200" aria-hidden="true" className="tm-seal absolute inset-0 size-full">
                <defs>
                  <path id="tm-ring" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" />
                </defs>
                <text className="font-mono" fontSize="12.5" fontWeight="700" fill="#0b0b10">
                  <textPath href="#tm-ring" textLength="486" lengthAdjust="spacing">THREE HUMANS · ZERO MIDDLEMEN · SHIPPED IN CHENNAI ·</textPath>
                </text>
              </svg>
              <div className="absolute inset-[22%] grid place-items-center rounded-full bg-ink text-center text-[#c4ff5a]">
                <span>
                  <span className={`${anton} block text-[clamp(3rem,14vw,5.4rem)] leading-[0.85]`}>03</span>
                  <span className="mt-1 block font-mono text-[10px] font-bold tracking-[0.2em] uppercase">builders</span>
                </span>
              </div>
            </div>
          </div>
        </section>
      </main>
      {footer}
    </div>
  )
}
