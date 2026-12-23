import '@fontsource/anton/latin-400.css'
import '@fontsource/instrument-serif/latin-400-italic.css'
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { gsap, ScrollTrigger, useGSAP } from '../../lib/gsap'
import { setNavTheme, type NavTheme } from '../../lib/navTheme'
import { scroller } from '../../lib/useSmoothScroll'
import { Sparkle } from '../../components/Sparkle'
import { Arrow, Chars, Eyebrow, Line } from '../kit'
import { SERVICES } from '../pages'
import { SCENES } from './crewArt'

const LIME = '#c4ff5a'
const anton = "font-['Anton'] uppercase"
const serif = "font-['Instrument_Serif'] italic normal-case"
const WA = 'https://wa.me/919962060337'

/* ------------------------------------------------------------------ content */

type Crew = {
  slug: string
  short: string
  title: [string, string]
  hook: string
  body: string
  chips: string[]
  bg: string
  fg: string
  theme: NavTheme
  art: keyof typeof SCENES
}

const CREW: Crew[] = [
  {
    slug: 'web-app-development', short: 'Web Apps', title: ['Web apps', '& platforms'], hook: 'Sites and SaaS that actually ship.',
    body: 'Marketing websites, SaaS products, dashboards, customer portals and online stores — fast, secure and built to grow with your business.',
    chips: ['Websites', 'SaaS', 'Dashboards', 'Portals', 'E-commerce'], bg: LIME, fg: '#0b0b10', theme: 'light', art: 'web',
  },
  {
    slug: 'mobile-app-development', short: 'Mobile', title: ['Mobile', 'apps'], hook: 'In their pocket. On their home screen.',
    body: 'iOS and Android apps from one codebase — smooth, offline-friendly, and launched on the App Store and Play Store for you.',
    chips: ['iOS', 'Android', 'Flutter', 'React Native', 'Store launch'], bg: '#ff4fa3', fg: '#0b0b10', theme: 'light', art: 'mobile',
  },
  {
    slug: 'ai-agents-automation', short: 'AI Agents', title: ['AI agents', '& automation'], hook: 'Busywork? The bots got it.',
    body: 'AI chatbots, agents and workflows that answer customers, qualify leads and move data between your tools — around the clock.',
    chips: ['AI chatbots', 'WhatsApp bots', 'LLM agents', 'n8n / Zapier', 'RAG search'], bg: '#6d28d9', fg: '#ffffff', theme: 'dark', art: 'ai',
  },
  {
    slug: 'business-growth-intelligence', short: 'Growth', title: ['Growth', 'intelligence'], hook: 'Know what works. Do more of it.',
    body: 'Tracking, dashboards and AI insights that show where customers come from — plus Google and Meta ads measured down to every click.',
    chips: ['Analytics', 'KPI dashboards', 'Google & Meta ads', 'SEO', 'AI insights'], bg: '#fbbf24', fg: '#1a1204', theme: 'light', art: 'growth',
  },
  {
    slug: 'ui-ux-design', short: 'Design', title: ['UI / UX', 'design'], hook: 'Looks good. Feels even better.',
    body: 'Research, wireframes, interfaces and design systems in Figma — designed by the same crew that writes the code, so nothing gets lost.',
    chips: ['Research', 'Wireframes', 'UI design', 'Prototypes', 'Design systems'], bg: '#1d4ed8', fg: '#ffffff', theme: 'dark', art: 'design',
  },
  {
    slug: 'cloud-devops', short: 'Cloud', title: ['Cloud', '& DevOps'], hook: 'Deploy on a Friday. Sleep anyway.',
    body: 'AWS and Google Cloud set-ups, CI/CD pipelines, Docker, monitoring and backups — so your product stays up while you grow.',
    chips: ['AWS / GCP', 'CI/CD', 'Docker', 'Monitoring', 'Backups'], bg: '#0f0b1e', fg: '#ffffff', theme: 'dark', art: 'cloud',
  },
]

/** Hero stickers: where each one lands on desktop (x/y) and on phones (mx/my), in % of the hero. */
const STICKERS = [
  { x: 7, y: 22, mx: 4, my: 12, r: -8, shape: 'pill' },
  { x: 79, y: 19, mx: 57, my: 13, r: 7, shape: 'card' },
  { x: 5, y: 58, mx: 5, my: 69, r: 6, shape: 'circle' },
  { x: 81, y: 56, mx: 57, my: 70, r: -6, shape: 'pill' },
  { x: 21, y: 65, mx: 27, my: 23, r: 9, shape: 'card' },
  { x: 67, y: 78, mx: 30, my: 80, r: -4, shape: 'pill' },
] as const

/** Tiny line icons for the hero stickers, in CREW order. */
const ICONS = [
  <path key="w" d="M3 5.5h18v13H3zM3 9h18M6 7.2h.01M8.5 7.2h.01" />,
  <path key="m" d="M7 2.5h10v19H7zM10.5 18.5h3" />,
  <path key="a" d="M12 3l2.2 6.8L21 12l-6.8 2.2L12 21l-2.2-6.8L3 12l6.8-2.2z" />,
  <path key="g" d="M3 17l6-6 4 4 8-8M15 7h6v6" />,
  <path key="d" d="M4 20l4-1L19 8l-3-3L5 16zM14 7l3 3" />,
  <path key="c" d="M7 18h10a4 4 0 0 0 .6-7.95A6 6 0 0 0 6.1 9.2 4.4 4.4 0 0 0 7 18z" />,
]

const SCRAMBLE = '#%&*+=?@ABCDEFGHJKLMNPQRSTUVWXYZ'
/** Text decodes from random glyphs into the real word. */
function scramble(el: Element, final: string, duration = 0.9) {
  const p = { v: 0 }
  return gsap.to(p, {
    v: 1, duration, ease: 'none',
    onUpdate: () => {
      const n = Math.floor(p.v * final.length)
      el.textContent = final.slice(0, n) + [...final.slice(n)].map((c) => (c === ' ' || c === '.' ? c : SCRAMBLE[(Math.random() * SCRAMBLE.length) | 0])).join('')
    },
    onComplete: () => { el.textContent = final },
  })
}

/** Shared handle to the pinned reel, so hero stickers can jump to a panel. */
const reel: { tl: gsap.core.Timeline | null } = { tl: null }
function goToPanel(slug: string, immediate = false) {
  const st = reel.tl?.scrollTrigger
  const y = st ? st.labelToScroll(slug) : (document.getElementById(slug)?.getBoundingClientRect().top ?? 0) + window.scrollY
  if (scroller.lenis) scroller.lenis.scrollTo(y, immediate ? { immediate: true } : { duration: 1.8 })
  else window.scrollTo({ top: y, behavior: immediate ? 'auto' : 'smooth' })
}

/** Combo recipes, keyed by the sorted indexes of two picked services. */
const RECIPES: Record<string, [string, string]> = {
  '0-1': ['The everywhere product', 'A web app and mobile apps on one shared backend. Customers pick the screen; the data stays in sync.'],
  '0-2': ['The smart platform', 'A web app with AI built in — a chatbot that knows your business, auto-replies and reports that write themselves.'],
  '0-3': ['The data-driven storefront', 'A fast website or store wired with tracking, dashboards and ads, so every visit and every rupee is measured.'],
  '0-4': ['The glow-up', 'Research-backed design first, then the build — a site that looks premium and is genuinely easy to use.'],
  '0-5': ['The scale-ready launch', 'A web app on solid cloud plumbing: auto-deploys, monitoring and backups from day one.'],
  '1-2': ['The pocket assistant', 'A mobile app with an AI helper inside — answers, recommendations and smart notifications.'],
  '1-3': ['The retention machine', 'An app plus analytics and push campaigns that show who comes back, who leaves, and why.'],
  '1-4': ['The thumb-friendly app', 'Designed screen by screen for real thumbs, then built for iOS and Android.'],
  '1-5': ['The app that never blinks', 'A mobile app on a backend that scales, with crash monitoring and smooth store releases.'],
  '2-3': ['The autopilot growth stack', 'AI that qualifies leads, follows up on WhatsApp and reports what is actually converting.'],
  '2-4': ['The friendly bot', 'AI assistants with conversations and screens designed so people actually enjoy using them.'],
  '2-5': ['The always-on agent', 'AI agents and automations hosted securely in the cloud, monitored and running 24/7.'],
  '3-4': ['The conversion makeover', 'Find where visitors drop off, redesign those exact screens, then measure the lift.'],
  '3-5': ['The single source of truth', 'All your data pulled into one cloud home, with live dashboards the whole team trusts.'],
  '4-5': ['The design-to-deploy pipeline', 'A design system that ships straight to production through automated pipelines.'],
}

const PROMISES = [
  { t: 'One crew. Zero hand-offs.', d: 'The people who design it are the people who build it — and they stick around after launch.', bg: LIME, fg: '#0b0b10', r: -5 },
  { t: 'Talk to builders, not middlemen.', d: 'You chat directly with the crew writing your code. On WhatsApp, if you like.', bg: '#ff4fa3', fg: '#0b0b10', r: 4 },
  { t: 'Plain words. No jargon.', d: 'Trade-offs explained in normal language, so you can make calls fast.', bg: '#fbbf24', fg: '#1a1204', r: -3 },
  { t: 'Built in Chennai. Shipped anywhere.', d: 'Face-to-face when you want it, fully remote-ready for everyone else.', bg: '#ffffff', fg: '#0b0b10', r: 6 },
]

/** Services FAQ. `s` is the CREW index the question belongs to (-1 = any service). */
export const FAQ: { q: string; a: string; s: number }[] = [
  { s: 0, q: 'Which service do I need for a business website or online store?', a: 'Web Apps & Platforms. We build fast marketing websites, online stores with UPI and card payments, customer portals and dashboards — designed, built, launched and looked after by the same crew.' },
  { s: 1, q: 'Do you build apps for both Android and iPhone?', a: 'Yes. We usually build with Flutter or React Native, so one codebase runs on Android and iOS — and we handle the Play Store and App Store launch for you. If you also need a website, it can share the same backend.' },
  { s: 2, q: 'What can an AI agent actually do for my business?', a: 'Answer customer questions on your website or WhatsApp, qualify new leads, book appointments, update your CRM and send follow-ups — around the clock. We connect it to the tools you already use, like Google Sheets, your CRM, or n8n and Zapier workflows.' },
  { s: 3, q: 'What is business growth intelligence?', a: 'It is how you find out what is really working. We set up tracking and analytics, build live dashboards for your key numbers, run and measure Google and Meta ads, improve SEO, and use AI to surface insights — so your money goes where customers come from.' },
  { s: 4, q: 'Do you only design, or design and build?', a: 'Both. Our UI/UX crew handles research, wireframes, interface design, prototypes and design systems in Figma, and the same team builds it — so what you approve is exactly what ships.' },
  { s: 5, q: 'Do you take care of hosting and maintenance after launch?', a: 'Yes. Our Cloud & DevOps crew sets up hosting on AWS or Google Cloud, automated deployments, monitoring, backups and security updates, and stays on for post-launch support so your product keeps running smoothly.' },
  { s: -1, q: 'Can I start with one service and add more later?', a: 'Absolutely. Most products start with one crew — often a website or an app — and add AI, growth or cloud work as the business grows. Everything is built to plug together, so nothing has to be rebuilt.' },
  { s: -1, q: 'How do I pick the right services for my idea?', a: 'Tell us the problem or the idea on WhatsApp or through the Let’s Cook form. We will suggest the smallest combo of services that gets you to launch. You can also play with the combo builder above.' },
]

/* ------------------------------------------------------------------ pieces */

function Panel({ c, i }: { c: Crew; i: number }) {
  const Scene = SCENES[c.art]
  const page = SERVICES[i]
  return (
    <article id={c.slug} data-panel aria-labelledby={`t-${c.slug}`} className="relative min-h-svh overflow-hidden" style={{ background: c.bg, color: c.fg }}>
      <span data-bignum aria-hidden="true" className={`${anton} pointer-events-none absolute -right-[4vw] -bottom-[10vw] text-[56vw] leading-none opacity-[0.08] lg:-bottom-[8vw] lg:text-[34vw]`}>
        0{i + 1}
      </span>
      <div data-pin-in className="relative mx-auto flex h-full min-h-svh max-w-[1500px] flex-col px-[6%] pt-[84px] pb-6 lg:grid lg:grid-cols-[1.05fr_1fr] lg:items-center lg:gap-[4vw] lg:px-[5%] lg:pt-20 lg:pb-10">
        <div className="contents lg:block">
          <div className="order-1 flex items-center gap-3 font-mono text-[11px] tracking-[0.18em] uppercase">
            <span className="font-bold">0{i + 1} / 06</span>
            <span className="flex gap-1" aria-hidden="true">
              {CREW.map((_, k) => (
                <span key={k} className="h-1 w-4 rounded-full bg-current md:w-6" style={{ opacity: k <= i ? 1 : 0.2 }} />
              ))}
            </span>
            <span className="hidden opacity-60 sm:inline">What we do</span>
          </div>
          <h2 id={`t-${c.slug}`} data-ttl className={`${anton} order-2 mt-4 text-[clamp(2.7rem,12.5vw,4.6rem)] leading-[0.86] lg:mt-6 lg:text-[clamp(3.6rem,6.4vw,8rem)]`}>
            <span className="block"><Chars text={c.title[0]} /></span>
            <span className="block"><Chars text={c.title[1]} /></span>
          </h2>
          <p data-hook className={`${serif} order-3 mt-1 text-[clamp(1.45rem,6vw,2.1rem)] leading-tight lg:mt-3 lg:text-[clamp(1.8rem,2.5vw,2.9rem)]`}>{c.hook}</p>
          <div data-rest className="order-5 lg:mt-7">
            <p className="max-w-[46ch] text-[14.5px] leading-relaxed opacity-80 [@media(max-height:740px)]:hidden lg:block lg:text-[17px]">{c.body}</p>
            <ul className="mt-4 flex flex-wrap gap-1.5 lg:mt-6 lg:gap-2">
              {c.chips.map((t) => (
                <li key={t} className="rounded-full border border-current/25 px-3 py-1.5 text-[12px] font-medium lg:px-4 lg:py-2 lg:text-[14px]">{t}</li>
              ))}
            </ul>
            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3 lg:mt-8">
              {page.ready ? (
                <a href={page.path} className="group inline-flex items-center gap-3 rounded-full py-1.5 pr-1.5 pl-5 text-[15px] font-semibold transition-transform hover:scale-[1.03]" style={{ background: c.fg, color: c.bg }}>
                  Dive in
                  <span className="grid size-9 place-items-center rounded-full transition-transform duration-300 group-hover:rotate-45" style={{ background: c.bg, color: c.fg }}><Arrow /></span>
                </a>
              ) : (
                <a href="/lets-cook/" className="group inline-flex items-center gap-3 rounded-full py-1.5 pr-1.5 pl-5 text-[15px] font-semibold transition-transform hover:scale-[1.03]" style={{ background: c.fg, color: c.bg }}>
                  Let’s talk
                  <span className="grid size-9 place-items-center rounded-full transition-transform duration-300 group-hover:rotate-45" style={{ background: c.bg, color: c.fg }}><Arrow /></span>
                </a>
              )}
              {!page.ready && <span className="font-mono text-[10.5px] tracking-[0.16em] uppercase opacity-60">Deep-dive page dropping soon</span>}
            </div>
          </div>
        </div>
        <div data-art className="relative order-4 mx-auto my-4 w-[clamp(210px,calc((100svh-490px)*1.25),100%)] max-w-[460px] shrink-0 lg:my-0 lg:w-full lg:max-w-[min(660px,calc((100svh-180px)*1.25))]">
          <Scene />
        </div>
      </div>
    </article>
  )
}

function Combo() {
  const [picked, setPicked] = useState<number[]>([0, 2])
  const card = useRef<HTMLDivElement>(null)
  const first = useRef(true)

  useEffect(() => {
    if (first.current) { first.current = false; return }
    if (!card.current || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    gsap.fromTo(card.current, { rotate: -2, scale: 0.97 }, { rotate: -2, scale: 1, duration: 0.6, ease: 'elastic.out(1, 0.45)' })
    gsap.fromTo(card.current.querySelectorAll('[data-swap]'), { y: 24, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.55, stagger: 0.05, ease: 'expo.out' })
  }, [picked])

  const toggle = (i: number) => setPicked((p) => (p.includes(i) ? p.filter((x) => x !== i) : [...p, i].sort((a, b) => a - b)))

  const n = picked.length
  const names = picked.map((i) => SERVICES[i].label)
  let name = 'Pick a crew'
  let desc = 'Tap the services you need. We’ll tell you what that combo turns into.'
  if (n === 1) { name = 'Solo mode'; desc = `${names[0]}, done properly. Start here and add more crews whenever you’re ready.` }
  else if (n === 2) [name, desc] = RECIPES[picked.join('-')]
  else if (n >= 3 && n < 6) { name = n === 3 ? 'The power trio' : 'The full-crew build'; desc = `${names.join(' + ')} — one team, one plan, one launch. This is where we have the most fun.` }
  else if (n === 6) { name = 'The whole thing. Literally.'; desc = 'All six crews on your product: design, build, launch, scale and grow. You bring the idea; we bring everything else.' }

  const msg = n ? `Hi GiveUp Solutions! I'm interested in: ${names.join(' + ')}` : 'Hi GiveUp Solutions! I have an idea.'

  return (
    <div className="mt-14 grid gap-10 lg:mt-20 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:gap-16">
      <div data-rv className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:gap-4">
        {CREW.map((c, i) => {
          const on = picked.includes(i)
          return (
            <button
              key={c.slug}
              type="button"
              aria-pressed={on}
              onClick={() => toggle(i)}
              className={`group relative flex aspect-[1/0.82] flex-col justify-between overflow-hidden rounded-[22px] border-2 border-ink p-4 text-left transition-[transform,box-shadow,background-color] duration-300 lg:p-5 ${
                on ? '-translate-x-1 -translate-y-1 shadow-[6px_6px_0_#0b0b10]' : 'bg-white shadow-[0_0_0_#0b0b10] hover:-translate-y-0.5'
              }`}
              style={on ? { background: c.bg, color: c.fg } : undefined}
            >
              <span className="flex items-center justify-between font-mono text-[11px] font-bold">
                0{i + 1}
                <span className={`grid size-7 place-items-center rounded-full border-2 transition-transform duration-300 ${on ? 'rotate-0 border-current' : 'rotate-45 border-ink/25'}`}>
                  {on ? (
                    <svg viewBox="0 0 16 16" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="2.6" aria-hidden="true"><path d="m3.5 8.5 3 3 6-7" strokeLinecap="round" strokeLinejoin="round" /></svg>
                  ) : (
                    <svg viewBox="0 0 16 16" className="size-3" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true"><path d="M8 3v10M3 8h10" strokeLinecap="round" /></svg>
                  )}
                </span>
              </span>
              <span className={`${anton} text-[clamp(1.35rem,5.4vw,2.3rem)] leading-[0.92] lg:text-[clamp(1.5rem,2.2vw,2.4rem)]`}>
                {c.title[0]}
                <br />
                {c.title[1]}
              </span>
            </button>
          )
        })}
      </div>

      <div ref={card} className="relative -rotate-2 rounded-[30px] border-2 border-ink bg-ink p-7 text-white shadow-[10px_10px_0_#6d28d9] md:p-10">
        <div className="flex items-center justify-between font-mono text-[11px] tracking-[0.18em] text-white/55 uppercase">
          <span>Your combo</span>
          <span>{n} / 6 crews</span>
        </div>
        <div className="mt-4 flex gap-1.5" aria-hidden="true">
          {CREW.map((c, i) => (
            <span key={c.slug} className="h-2.5 flex-1 rounded-full transition-colors duration-500" style={{ background: picked.includes(i) ? c.bg : 'rgb(255 255 255 / 0.12)' }} />
          ))}
        </div>
        <p data-swap className="mt-8 font-mono text-[11px] tracking-[0.18em] text-[#c4ff5a] uppercase" aria-live="polite">{n ? names.join(' + ') : 'Nothing picked yet'}</p>
        <h3 data-swap className={`${anton} mt-3 text-[clamp(2.2rem,6vw,3.8rem)] leading-[0.92]`}>{name}</h3>
        <p data-swap className="mt-4 max-w-[44ch] text-[15px] leading-relaxed text-white/70 md:text-[16px]">{desc}</p>
        <div data-swap className="mt-8 flex flex-wrap gap-3">
          <a href={`${WA}?text=${encodeURIComponent(msg)}`} target="_blank" rel="noreferrer" className="group inline-flex items-center gap-3 rounded-full bg-[#c4ff5a] py-1.5 pr-1.5 pl-5 text-[15px] font-semibold text-ink transition-transform hover:scale-[1.03]">
            Cook this combo
            <span className="grid size-9 place-items-center rounded-full bg-ink text-[#c4ff5a] transition-transform duration-300 group-hover:rotate-45"><Arrow /></span>
          </a>
          <a href="/lets-cook/" className="inline-flex items-center rounded-full border border-white/25 px-5 py-3 text-[15px] font-medium transition-colors hover:bg-white/10">Send a brief</a>
        </div>
      </div>
    </div>
  )
}

function VelRow({ words, outline = false }: { words: string[]; outline?: boolean }) {
  const set = (
    <div className="flex shrink-0 items-center">
      {words.map((w) => (
        <span key={w} className="flex items-center">
          <span className={`${anton} px-[0.25em] text-[clamp(3.4rem,11vw,10.5rem)] leading-[1.02] whitespace-nowrap ${outline ? 'wd-outline' : ''}`} style={outline ? ({ '--stroke': LIME } as CSSProperties) : undefined}>
            {w}
          </span>
          <Sparkle className="size-[clamp(1.6rem,4vw,3.6rem)] shrink-0 text-[#c4ff5a]" />
        </span>
      ))}
    </div>
  )
  return (
    <div data-vrow className="flex w-max">
      {set}
      <div aria-hidden="true" className="flex">{set}</div>
    </div>
  )
}

function ChatFaq() {
  const [tag, setTag] = useState<number | 'all'>('all')
  const [open, setOpen] = useState<number[]>([0])
  const [fresh, setFresh] = useState<number | null>(null)
  const list = useRef<HTMLUListElement>(null)
  const firstTag = useRef(true)
  const reduce = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

  const items = FAQ.map((f, i) => ({ ...f, i })).filter((f) => tag === 'all' || f.s === tag)

  // re-filtered thread pops in like new messages
  useEffect(() => {
    if (firstTag.current) { firstTag.current = false; return }
    if (!list.current || reduce()) return
    gsap.fromTo(list.current.children, { y: 26, autoAlpha: 0, scale: 0.96 }, { y: 0, autoAlpha: 1, scale: 1, duration: 0.6, stagger: 0.07, ease: 'back.out(1.6)' })
  }, [tag])

  // a freshly opened question: typing dots, then the reply bubble lands
  useEffect(() => {
    if (fresh == null || !list.current || reduce()) return
    const li = list.current.querySelector(`[data-qi="${fresh}"]`)
    if (!li) return
    const dots = li.querySelector('[data-typing]'), ans = li.querySelector('[data-ans]'), seen = li.querySelector('[data-seen]')
    const t = gsap.timeline()
    t.set(ans, { autoAlpha: 0 })
      .fromTo(seen, { autoAlpha: 0, y: -6 }, { autoAlpha: 1, y: 0, duration: 0.3 }, 0.1)
      .fromTo(dots, { autoAlpha: 0, scale: 0.5, transformOrigin: '0% 100%' }, { autoAlpha: 1, scale: 1, duration: 0.3, ease: 'back.out(2)' }, 0.15)
      .to(dots, { autoAlpha: 0, scale: 0.6, duration: 0.2 }, 0.85)
      .fromTo(ans, { autoAlpha: 0, y: 14, scale: 0.88, rotate: -2, transformOrigin: '0% 100%' }, { autoAlpha: 1, y: 0, scale: 1, rotate: 0, duration: 0.6, ease: 'back.out(1.8)' }, 0.9)
    return () => { t.kill() }
  }, [fresh])

  const toggle = (i: number) => {
    const opening = !open.includes(i)
    setOpen((o) => (opening ? [...o, i] : o.filter((x) => x !== i)))
    setFresh(opening ? i : null)
  }

  const tags: (number | 'all')[] = ['all', 0, 1, 2, 3, 4, 5]

  return (
    <div className="grid gap-10 lg:grid-cols-[0.72fr_1.28fr] lg:gap-16">
      <div className="min-w-0 lg:sticky lg:top-28 lg:self-start">
        <Eyebrow tone="light">Services FAQ</Eyebrow>
        <h2 data-title className={`${anton} mt-4 text-[clamp(3rem,8vw,6.4rem)] leading-[0.9]`}>
          <Line>Slide into</Line>
          <Line><span className={`${serif} text-violet-700`}>our DMs.</span></Line>
        </h2>
        <p data-rv className="mt-5 max-w-[420px] text-[16px] leading-relaxed text-ink/60">
          The questions people ask before picking a crew. Filter by service, tap a question, get the answer.
        </p>
        <div data-rv className="-mx-[5vw] mt-7 flex gap-2 overflow-x-auto px-[5vw] pb-2 [scrollbar-width:none] lg:mx-0 lg:flex-wrap lg:overflow-visible lg:px-0" role="group" aria-label="Filter questions by service">
          {tags.map((t) => {
            const on = tag === t
            const c = t === 'all' ? null : CREW[t]
            return (
              <button
                key={String(t)}
                type="button"
                aria-pressed={on}
                onClick={() => setTag(t)}
                className={`shrink-0 rounded-full border-2 border-ink px-4 py-2 text-[13.5px] font-semibold whitespace-nowrap transition-[transform,box-shadow,background-color] duration-300 ${
                  on ? '-translate-y-0.5 shadow-[3px_3px_0_#0b0b10]' : 'bg-white hover:-translate-y-0.5'
                }`}
                style={on ? { background: c ? c.bg : '#0b0b10', color: c ? c.fg : '#ffffff' } : undefined}
              >
                {c ? c.short : 'All'}
              </button>
            )
          })}
        </div>
      </div>

      <div data-rv className="min-w-0 overflow-hidden rounded-[30px] border-2 border-ink bg-white shadow-[8px_8px_0_#0b0b10]">
        <div className="flex items-center gap-3 border-b-2 border-ink bg-[#c4ff5a] px-5 py-3.5 md:px-7">
          <span className="grid size-10 place-items-center rounded-full border-2 border-ink bg-white"><img src="/icon-192.png" alt="" width={26} height={26} className="size-6 rounded-full" /></span>
          <span className="leading-tight">
            <span className="block text-[15px] font-bold">GiveUp crew</span>
            <span className="flex items-center gap-1.5 font-mono text-[10.5px] tracking-[0.12em] text-ink/60 uppercase">
              <span className="relative flex size-2"><span className="sp-ping absolute inset-0 rounded-full bg-[#16a34a]" /><span className="relative size-full rounded-full bg-[#16a34a]" /></span>
              ask about any service
            </span>
          </span>
          <span className="ml-auto font-mono text-[10.5px] tracking-[0.14em] text-ink/55 uppercase">{items.length} chats</span>
        </div>

        <ul ref={list} className="wd-chat flex flex-col gap-6 px-4 py-6 md:px-7 md:py-8">
          {items.map((f) => {
            const isOpen = open.includes(f.i)
            const c = f.s >= 0 ? CREW[f.s] : null
            return (
              <li key={f.i} data-qi={f.i} className="flex flex-col">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`ans-${f.i}`}
                  onClick={() => toggle(f.i)}
                  className="group ml-auto flex max-w-[94%] items-start gap-3 rounded-[24px] rounded-br-[6px] bg-ink px-4 py-3.5 text-left text-white transition-transform duration-300 hover:-translate-y-0.5 md:max-w-[84%] md:px-6 md:py-4.5"
                >
                  <span className="min-w-0 flex-1">
                    <span className="mb-1.5 flex items-center gap-2 font-mono text-[10px] tracking-[0.16em] text-white/50 uppercase">
                      <span className="size-2 rounded-full" style={{ background: c ? c.bg : '#ffffff' }} />
                      {c ? c.short : 'Any service'}
                    </span>
                    <span className="block text-[15.5px] leading-snug font-semibold tracking-[-0.015em] md:text-[19px]">{f.q}</span>
                  </span>
                  <span className={`mt-0.5 grid size-8 shrink-0 place-items-center rounded-full transition-all duration-500 ${isOpen ? 'rotate-45 bg-[#c4ff5a] text-ink' : 'bg-white/12 group-hover:bg-white/20'}`} aria-hidden="true">
                    <svg viewBox="0 0 16 16" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="2.2"><path d="M8 3v10M3 8h10" strokeLinecap="round" /></svg>
                  </span>
                </button>
                <span data-seen className={`mt-1.5 mr-1 self-end font-mono text-[10px] tracking-[0.14em] uppercase ${isOpen ? 'text-violet-700' : 'text-ink/35'}`}>
                  {isOpen ? 'Seen ✓✓' : 'Tap to ask'}
                </span>
                <div id={`ans-${f.i}`} className="sp-acc" data-open={isOpen} role="region">
                  <div>
                    <div className="flex items-end gap-2.5 pt-2 pr-2 pb-2">
                      <span className="grid size-9 shrink-0 place-items-center rounded-full border-2 border-ink bg-white"><img src="/icon-192.png" alt="" width={22} height={22} className="size-5 rounded-full" /></span>
                      <div className="relative max-w-[90%] md:max-w-[80%]">
                        <span data-typing aria-hidden="true" className="invisible absolute bottom-0 left-0 flex gap-1.5 rounded-[18px] rounded-bl-[6px] border-2 border-ink bg-white px-4 py-3.5">
                          {[0, 1, 2].map((d) => <span key={d} className="sp-bob size-2 rounded-full bg-ink" style={{ ['--t' as string]: '0.8s', ['--d' as string]: `${d * 0.13}s` } as CSSProperties} />)}
                        </span>
                        <p data-ans className="rounded-[24px] rounded-bl-[6px] border-2 border-ink px-4 py-3.5 text-[14.5px] leading-relaxed shadow-[4px_4px_0_#0b0b10] md:px-5 md:py-4 md:text-[16.5px]" style={{ background: c ? c.bg : '#f3f3f6', color: c ? c.fg : '#0b0b10' }}>
                          {f.a}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </li>
            )
          })}
        </ul>

        <a href={WA} target="_blank" rel="noreferrer" className="group flex items-center gap-3 border-t-2 border-ink px-4 py-3.5 md:px-7">
          <span className="flex-1 truncate rounded-full border-2 border-ink/15 px-4 py-2.5 text-[14px] text-ink/45">Got another question? Ask us on WhatsApp…</span>
          <span className="grid size-11 shrink-0 place-items-center rounded-full bg-ink text-[#c4ff5a] transition-transform duration-300 group-hover:rotate-45"><Arrow className="size-4" /></span>
        </a>
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------ page */

export function WhatWeDo({ footer }: { footer: ReactNode }) {
  const root = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const q = gsap.utils.selector(root)
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      const hover = window.matchMedia('(hover: hover)').matches
      const cleanups: (() => void)[] = []
      let theme: NavTheme = 'dark'
      const nav = (t: NavTheme) => { if (t !== theme) { theme = t; setNavTheme(t) } }

      /* nav colour for normal sections */
      q('[data-theme]').forEach((el: Element) => {
        const t = (el as HTMLElement).dataset.theme as NavTheme
        ScrollTrigger.create({ trigger: el, start: 'top 48px', end: 'bottom 48px', onToggle: (s) => s.isActive && nav(t) })
      })
      setNavTheme('dark')

      /* ---------- hero intro: headline lands, HALF decodes and gets struck out, stickers slap on */
      const hero = q('[data-sec=hero]')[0] as HTMLElement
      const shake = q('[data-shake]')[0]
      const half = q('[data-half-txt]')[0]
      const tl = gsap.timeline({ defaults: { ease: 'expo.out' }, delay: 0.15 })
      tl.set(q('[data-hero]'), { visibility: 'visible' })
        .from(q('[data-hero-eye]'), { y: 20, autoAlpha: 0, duration: 0.9 }, 0)
        .from(q('[data-la] [data-ch]'), { yPercent: 120, rotate: 10, autoAlpha: 0, duration: 1.1, stagger: 0.035 }, 0.1)
        .from(q('[data-half]'), { scale: 1.8, autoAlpha: 0, duration: 0.9, ease: 'power4.out' }, 0.45)
      if (half && !reduce) tl.add(scramble(half, 'HALF.', 0.8), 0.5)
      tl.from(q('[data-strike]'), { scaleX: 0, duration: 0.55, ease: 'power4.inOut' }, 1.25)
        .fromTo(shake, { x: -10, rotate: -0.6 }, { x: 0, rotate: 0, duration: 0.7, ease: 'elastic.out(1.2, 0.3)' }, 1.6)
        .from(q('[data-lc] [data-ch]'), { y: 40, rotate: -12, autoAlpha: 0, duration: 0.9, stagger: 0.018, ease: 'back.out(2)' }, 1.55)
      const stk = q('[data-stk-in]') as HTMLElement[]
      stk.forEach((el, i) => {
        const at = 2 + i * 0.13
        tl.fromTo(el, { scale: 2.8, autoAlpha: 0, rotate: i % 2 ? 40 : -40 }, { scale: 1, autoAlpha: 1, rotate: 0, duration: 0.5, ease: 'back.out(2.6)' }, at)
        if (!reduce) tl.fromTo(shake, { x: i % 2 ? 6 : -6, y: 3 }, { x: 0, y: 0, duration: 0.45, ease: 'elastic.out(1, 0.3)' }, at + 0.22)
      })
      tl.from(q('[data-hero-foot] > *'), { y: 30, autoAlpha: 0, duration: 1, stagger: 0.1 }, 2.6)

      /* stickers drift with the pointer at different depths; HALF re-decodes on hover */
      if (hover && !reduce) {
        const pars = (q('[data-stk-par]') as HTMLElement[]).map((el, i) => ({
          x: gsap.quickTo(el, 'x', { duration: 1.1, ease: 'power3.out' }),
          y: gsap.quickTo(el, 'y', { duration: 1.1, ease: 'power3.out' }),
          d: 14 + (i % 3) * 14,
        }))
        const move = (e: PointerEvent) => {
          const nx = e.clientX / window.innerWidth - 0.5, ny = e.clientY / window.innerHeight - 0.5
          pars.forEach((p) => { p.x(-nx * p.d * 2); p.y(-ny * p.d * 2) })
        }
        hero.addEventListener('pointermove', move)
        cleanups.push(() => hero.removeEventListener('pointermove', move))
        const hw = q('[data-half]')[0] as HTMLElement
        let busy = false
        const redo = () => { if (busy || tl.isActive()) return; busy = true; scramble(half, 'HALF.', 0.6).eventCallback('onComplete', () => { half.textContent = 'HALF.'; busy = false }) }
        hw?.addEventListener('pointerenter', redo)
        cleanups.push(() => hw?.removeEventListener('pointerenter', redo))
      }

      /* ---------- scene loops (sequenced bits) */
      const loops: gsap.core.Timeline[] = []
      const scene = (k: string) => q(`[data-scene=${k}]`)[0] as HTMLElement
      if (!reduce) {
        // web: typing URL + cursor clicks "buy"
        const web = scene('web')
        if (web) {
          const typed = web.querySelector('[data-type]') as HTMLElement
          const paths = ['launch', 'dashboard', 'checkout', 'pricing']
          const proxy = { n: 0 }
          const t = gsap.timeline({ repeat: -1 })
          paths.forEach((p) => {
            t.fromTo(proxy, { n: 0 }, { n: p.length, duration: p.length * 0.07, ease: 'none', onUpdate: () => { typed.textContent = p.slice(0, Math.round(proxy.n)) } })
              .to({}, { duration: 1.6 })
          })
          loops.push(t)
          const cur = web.querySelector('[data-cur]') as HTMLElement
          const rip = web.querySelector('[data-ripple]') as HTMLElement
          const buy = web.querySelector('[data-buy]') as HTMLElement
          const c = gsap.timeline({ repeat: -1, defaults: { ease: 'power3.inOut' } })
          c.set(cur, { xPercent: 30, yPercent: 40 })
            .to(cur, { xPercent: 74, yPercent: 72, duration: 1.4 }, '+=0.4')
            .fromTo(rip, { scale: 0.3, autoAlpha: 1 }, { scale: 1.8, autoAlpha: 0, duration: 0.6, ease: 'power2.out' })
            .fromTo(buy, { scale: 1 }, { scale: 0.92, duration: 0.12, yoyo: true, repeat: 1 }, '<')
            .to(cur, { xPercent: 50, yPercent: 30, duration: 1.3 }, '+=0.5')
            .to(cur, { xPercent: 20, yPercent: 60, duration: 1.2 }, '+=0.3')
            .to(cur, { xPercent: 30, yPercent: 40, duration: 1 })
          loops.push(c)
        }
        // mobile: swipe screens + toast
        const mob = scene('mobile')
        if (mob) {
          const strip = mob.querySelector('[data-swipe]')
          const toast = mob.querySelector('[data-toast]')
          const t = gsap.timeline({ repeat: -1, defaults: { ease: 'expo.inOut' } })
          t.to(strip, { xPercent: -25, duration: 0.9 }, '+=1.4')
            .fromTo(toast, { yPercent: -160, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1, duration: 0.7, ease: 'back.out(1.8)' }, '+=0.3')
            .to(toast, { yPercent: -160, autoAlpha: 0, duration: 0.5, ease: 'power2.in' }, '+=1.6')
            .to(strip, { xPercent: -50, duration: 0.9 }, '+=0.2')
            .to(strip, { xPercent: -75, duration: 0.9 }, '+=1.4')
            .set(strip, { xPercent: 0 }, '+=1.2')
          loops.push(t)
        }
        // ai: chat plays out with typing dots between replies
        const ai = scene('ai')
        if (ai) {
          const msgs = ai.querySelectorAll('[data-msg]')
          const typing = ai.querySelector('[data-typing]')
          const nodes = ai.querySelectorAll('[data-node]')
          gsap.set(msgs, { autoAlpha: 0, display: 'none' })
          const t = gsap.timeline({ repeat: -1 })
          msgs.forEach((m, i) => {
            const bot = i % 2 === 1
            if (bot) {
              t.set(typing, { display: 'flex' }).fromTo(typing, { autoAlpha: 0, scale: 0.6 }, { autoAlpha: 1, scale: 1, duration: 0.3 })
                .to({}, { duration: 0.9 })
                .set(typing, { display: 'none', autoAlpha: 0 })
                .to(nodes[Math.min(i, 2)], { backgroundColor: LIME, color: '#0b0b10', duration: 0.25 }, '<')
            }
            t.set(m, { display: 'block' }).fromTo(m, { autoAlpha: 0, y: 14, scale: 0.85 }, { autoAlpha: 1, y: 0, scale: 1, duration: 0.45, ease: 'back.out(2)' })
              .to({}, { duration: bot ? 1.2 : 0.7 })
          })
          t.to(nodes[0], { backgroundColor: LIME, color: '#0b0b10', duration: 0.25 }, 0.2)
            .to({}, { duration: 1.4 })
            .to(msgs, { autoAlpha: 0, duration: 0.4 })
            .to(nodes, { backgroundColor: 'rgb(255 255 255 / 0.1)', color: '#ffffff', duration: 0.4 }, '<')
            .set(msgs, { display: 'none' })
          loops.push(t)
        }
        // growth: KPI counters roll up
        const gr = scene('growth')
        if (gr) {
          const targets = [12.8, 486, 94]
          const fmt = [(n: number) => `${n.toFixed(1)}k`, (n: number) => `${Math.round(n)}`, (n: number) => `${Math.round(n)}`]
          const t = gsap.timeline({ repeat: -1, repeatDelay: 2.4 })
          gr.querySelectorAll('[data-count]').forEach((el, i) => {
            const p = { v: 0 }
            t.fromTo(p, { v: 0 }, { v: targets[i], duration: 2, ease: 'power2.out', onUpdate: () => { el.textContent = fmt[i](p.v) } }, i * 0.2)
          })
          loops.push(t)
        }
        // design: two cursors, swatch picks, frame resize
        const de = scene('design')
        if (de) {
          const a = de.querySelector('[data-cur]'), b = de.querySelector('[data-cur2]')
          const btn = de.querySelector('[data-btn]') as HTMLElement
          const frame = de.querySelector('[data-frame]') as HTMLElement
          const w = de.querySelector('[data-w]') as HTMLElement
          const sw = de.querySelectorAll('[data-swatch]')
          const colors = [LIME, '#ff4fa3', '#fbbf24']
          const t = gsap.timeline({ repeat: -1, defaults: { ease: 'power3.inOut' } })
          t.set(a, { xPercent: 20, yPercent: 30 }).set(b, { xPercent: 70, yPercent: 75 })
          colors.forEach((c, i) => {
            t.to(a, { xPercent: 87, yPercent: 12 + i * 8, duration: 1 })
              .to(sw[i], { scale: 1.25, duration: 0.15, yoyo: true, repeat: 1 })
              .to(a, { xPercent: 28, yPercent: 46, duration: 1 })
              .to(btn, { backgroundColor: c, color: '#0b0b10', duration: 0.3 })
              .to(b, { xPercent: 50 - i * 8, yPercent: 60 + (i % 2) * 14, duration: 1.2 }, '<-1.2')
          })
          t.to(frame, { scale: 1.06, duration: 0.6, onUpdate() { w.textContent = String(Math.round(320 + this.progress() * 20)) } })
            .to(frame, { scale: 1, duration: 0.6, onUpdate() { w.textContent = String(Math.round(340 - this.progress() * 20)) } }, '+=0.4')
            .to(btn, { backgroundColor: '#1d4ed8', color: '#ffffff', duration: 0.3 })
          loops.push(t)
        }
        // cloud: deploy log + pipeline stages
        const cl = scene('cloud')
        if (cl) {
          const logs = cl.querySelectorAll('[data-log]')
          const stages = cl.querySelectorAll('[data-stage]')
          gsap.set(logs, { autoAlpha: 0 })
          const t = gsap.timeline({ repeat: -1 })
          logs.forEach((l, i) => {
            t.fromTo(l, { autoAlpha: 0, x: -10 }, { autoAlpha: 1, x: 0, duration: 0.3 }, i * 0.65)
            if (i >= 1 && i <= 4) t.to(stages[i - 1], { backgroundColor: LIME, borderColor: LIME, scale: 1.15, duration: 0.25, yoyo: false }, i * 0.65).to(stages[i - 1], { scale: 1, duration: 0.25 })
          })
          t.to({}, { duration: 2 })
            .to(logs, { autoAlpha: 0, duration: 0.3 })
            .to(stages, { backgroundColor: 'transparent', borderColor: 'rgb(255 255 255 / 0.4)', duration: 0.3 }, '<')
          loops.push(t)
        }
      }

      /* ---------- generic reveals */
      ScrollTrigger.batch(q('[data-rv]'), {
        start: 'top 88%', once: true,
        onEnter: (els) => gsap.from(els, { y: 40, autoAlpha: 0, duration: 1.1, ease: 'expo.out', stagger: 0.06, overwrite: true }),
      })
      q('[data-title]').forEach((t: Element) => {
        gsap.from(t.querySelectorAll('[data-line]'), { yPercent: 110, duration: 1.2, ease: 'expo.out', stagger: 0.1, scrollTrigger: { trigger: t, start: 'top 85%', once: true } })
      })

      /* ---------- pinned hero + reel (motion allowed only) */
      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const W = () => window.innerWidth
        gsap.timeline({
          scrollTrigger: { trigger: hero, start: 'top top', end: '+=110%', pin: true, scrub: 0.7, invalidateOnRefresh: true, onUpdate: (s) => nav(s.progress > 0.78 ? CREW[0].theme : 'dark') },
        })
          .to(q('[data-la]'), { x: () => -W() * 0.6, rotate: -12, ease: 'power2.in' }, 0)
          .to(q('[data-lb]'), { x: () => W() * 0.6, rotate: 12, ease: 'power2.in' }, 0)
          .to(q('[data-lc-out]'), { scale: 2.6, autoAlpha: 0, ease: 'power2.in' }, 0)
          .to(q('[data-eye-out], [data-hero-foot]'), { autoAlpha: 0, y: -40, ease: 'power1.in', duration: 0.5 }, 0)
          .to(q('[data-stk]'), {
            x: (_i: number, el: HTMLElement) => { const r = el.getBoundingClientRect(); return (r.left + r.width / 2 - W() / 2) * 1.4 },
            y: (_i: number, el: HTMLElement) => { const r = el.getBoundingClientRect(); return (r.top + r.height / 2 - window.innerHeight / 2) * 1.4 },
            rotate: (i: number) => (i % 2 ? 50 : -50), scale: 1.6, ease: 'power2.in',
          }, 0)
          .fromTo(q('[data-burst]'), { scale: 0 }, { scale: 9, ease: 'power2.in', duration: 0.78 }, 0.22)

        const reelEl = q('[data-reel]')[0] as HTMLElement
        const panels = q('[data-panel]') as HTMLElement[]
        reelEl.classList.add('is-stacked')
        const n = panels.length
        const HOLD = 0.3, SEG = 1.3
        const origins = ['86% 86%', '14% 80%', '86% 18%', '18% 22%', '50% 100%']
        const idxAt = (t: number) => { let k = 0; for (let i = 1; i < n; i++) if (t >= HOLD + (i - 1) * SEG + 0.5) k = i; return k }

        let r: gsap.core.Timeline | null = null
        r = gsap.timeline({
          scrollTrigger: {
            id: 'reel', trigger: reelEl, start: 'top top', end: () => '+=' + (n - 1) * window.innerHeight * 1.15,
            pin: true, scrub: 0.8, invalidateOnRefresh: true,
            onUpdate: (self) => { if (r) nav(CREW[idxAt(self.progress * r.duration())].theme) },
          },
        })
        r.addLabel(CREW[0].slug, 0).to({}, { duration: HOLD })
        for (let i = 1; i < n; i++) {
          const at = HOLD + (i - 1) * SEG
          const o = origins[(i - 1) % origins.length]
          const p = panels[i]
          r.fromTo(p, { clipPath: `circle(0% at ${o})` }, { clipPath: `circle(150% at ${o})`, duration: 1, ease: 'power2.inOut' }, at)
            .to(panels[i - 1].querySelector('[data-pin-in]'), { scale: 0.84, yPercent: -5, rotate: i % 2 ? -4 : 4, duration: 1, ease: 'power2.in' }, at)
            .from(p.querySelector('[data-bignum]'), { xPercent: 45, rotate: 10, duration: 1, ease: 'power3.out' }, at + 0.1)
            .from(p.querySelectorAll('[data-ttl] [data-ch]'), { yPercent: 120, rotate: 14, duration: 0.45, stagger: 0.012, ease: 'power3.out' }, at + 0.35)
            .from(p.querySelector('[data-hook]'), { y: 30, autoAlpha: 0, duration: 0.4, ease: 'power3.out' }, at + 0.55)
            .from(p.querySelector('[data-art]'), { scale: 0.55, rotate: i % 2 ? 10 : -10, autoAlpha: 0, duration: 0.6, ease: 'back.out(1.5)' }, at + 0.4)
            .from(p.querySelectorAll('[data-rest] > *'), { y: 36, autoAlpha: 0, duration: 0.4, stagger: 0.06, ease: 'power3.out' }, at + 0.6)
            .addLabel(CREW[i].slug, at + 1.05)
        }
        r.to({}, { duration: HOLD })
        reel.tl = r

        return () => { reelEl.classList.remove('is-stacked'); reel.tl = null }
      })

      /* ---------- velocity marquee */
      const rows = q('[data-vrow]') as HTMLElement[]
      if (rows.length && !reduce) {
        const t1 = gsap.fromTo(rows[0], { xPercent: 0 }, { xPercent: -50, duration: 30, ease: 'none', repeat: -1 })
        const t2 = gsap.fromTo(rows[1], { xPercent: -50 }, { xPercent: 0, duration: 34, ease: 'none', repeat: -1 })
        const skew = gsap.quickSetter(rows, 'skewX', 'deg')
        const proxy = { s: 0 }
        let dir = 1
        ScrollTrigger.create({
          trigger: q('[data-sec=vel]')[0], start: 'top bottom', end: 'bottom top',
          onUpdate: (self) => {
            const v = self.getVelocity()
            dir = self.direction
            const boost = 1 + Math.min(Math.abs(v) / 260, 7)
            ;[t1, t2].forEach((tw) => { tw.timeScale(dir * boost); gsap.to(tw, { timeScale: dir, duration: 1.4, ease: 'power3.out', overwrite: true }) })
            const s = gsap.utils.clamp(-14, 14, v / -260)
            if (Math.abs(s) > Math.abs(proxy.s)) {
              proxy.s = s
              gsap.to(proxy, { s: 0, duration: 0.9, ease: 'power3.out', overwrite: true, onUpdate: () => skew(proxy.s) })
            }
          },
        })
      }

      /* promises drop in like stickers */
      const stickers = q('[data-sticker]') as HTMLElement[]
      if (stickers.length) {
        gsap.from(stickers, {
          y: -260, rotate: (i) => (i % 2 ? 40 : -40), autoAlpha: 0, duration: 1.4, ease: 'bounce.out', stagger: 0.14,
          scrollTrigger: { trigger: q('[data-stickers]')[0], start: 'top 80%', once: true },
        })
      }

      /* CTA: the big button is magnetic */
      const cta = q('[data-sec=cta]')[0] as HTMLElement
      const mag = q('[data-mag]')[0] as HTMLElement
      if (cta && mag && hover && !reduce) {
        const mx = gsap.quickTo(mag, 'x', { duration: 0.9, ease: 'elastic.out(1, 0.5)' })
        const my = gsap.quickTo(mag, 'y', { duration: 0.9, ease: 'elastic.out(1, 0.5)' })
        const move = (e: PointerEvent) => {
          const r = mag.getBoundingClientRect()
          const dx = e.clientX - (r.left + r.width / 2 - Number(gsap.getProperty(mag, 'x')))
          const dy = e.clientY - (r.top + r.height / 2 - Number(gsap.getProperty(mag, 'y')))
          const d = Math.hypot(dx, dy)
          const pull = d < 320 ? 0.35 : 0
          mx(dx * pull); my(dy * pull)
        }
        const leave = () => { mx(0); my(0) }
        cta.addEventListener('pointermove', move)
        cta.addEventListener('pointerleave', leave)
        cleanups.push(() => { cta.removeEventListener('pointermove', move); cta.removeEventListener('pointerleave', leave) })
      }
      gsap.from(q('[data-cta-big] [data-line]'), { yPercent: 110, duration: 1.3, ease: 'expo.out', stagger: 0.12, scrollTrigger: { trigger: cta, start: 'top 70%', once: true } })

      ScrollTrigger.sort()
      ScrollTrigger.refresh()

      /* deep links like /services/#ai-agents-automation land on that panel */
      const slug = window.location.hash.slice(1)
      const deep = CREW.findIndex((c) => c.slug === slug)
      let deepTimer = 0
      if (deep >= 0) {
        deepTimer = window.setTimeout(() => goToPanel(slug, true), 120)
      }

      return () => {
        cleanups.forEach((f) => f())
        loops.forEach((l) => l.kill())
        clearTimeout(deepTimer)
      }
    },
    { scope: root },
  )

  return (
    <div ref={root}>
      <main>
        {/* ============================== HERO */}
        <section data-sec="hero" className="relative h-svh min-h-[580px] overflow-hidden bg-[#08070c] text-white">
          <div className="sp-grid-bg pointer-events-none absolute inset-0" />
          <div className="pointer-events-none absolute top-1/2 left-1/2 size-[70vmax] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(109_40_217/0.45),transparent)]" />

          {/* stickers */}
          {CREW.map((c, i) => {
            const k = STICKERS[i]
            const shape = k.shape === 'circle'
              ? 'size-[84px] flex-col justify-center rounded-full text-center md:size-[clamp(110px,9vw,150px)]'
              : k.shape === 'card'
                ? 'flex-col items-start rounded-[16px] px-3.5 py-3 md:rounded-[20px] md:px-5 md:py-4'
                : 'items-center gap-2 rounded-full px-3.5 py-2 md:gap-3 md:px-5 md:py-3'
            return (
              <div
                key={c.slug}
                data-stk
                className="absolute z-10 left-[var(--mx)] top-[var(--my)] md:left-[var(--x)] md:top-[var(--y)]"
                style={{ ['--x' as string]: `${k.x}%`, ['--y' as string]: `${k.y}%`, ['--mx' as string]: `${k.mx}%`, ['--my' as string]: `${k.my}%` } as CSSProperties}
              >
                <div data-stk-par>
                  <div data-stk-in data-hero>
                    <div className="sp-bob" style={{ ['--t' as string]: `${3.6 + i * 0.4}s`, ['--d' as string]: `${-i * 0.7}s` } as CSSProperties}>
                      <a
                        href={`#${c.slug}`}
                        onClick={(e) => { e.preventDefault(); goToPanel(c.slug) }}
                        className={`flex border-2 border-ink shadow-[4px_4px_0_rgb(0_0_0/0.55)] transition-[rotate,scale] duration-300 [rotate:var(--r)] hover:[rotate:0deg] hover:[scale:1.08] md:shadow-[6px_6px_0_rgb(0_0_0/0.55)] ${shape}`}
                        style={{ background: c.bg, color: c.fg, ['--r' as string]: `${k.r}deg` } as CSSProperties}
                      >
                        <svg viewBox="0 0 24 24" className={`shrink-0 ${k.shape === 'pill' ? 'size-4 md:size-5' : 'mb-1 size-5 md:mb-2 md:size-6'} ${k.shape === 'circle' ? 'mx-auto' : ''}`} fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          {ICONS[i]}
                        </svg>
                        <span className={`${anton} text-[13px] leading-[0.95] whitespace-nowrap md:text-[clamp(15px,1.35vw,22px)]`}>
                          {k.shape === 'pill' ? c.title.join(' ') : <>{c.title[0]}<br />{c.title[1]}</>}
                        </span>
                        <span className="sr-only"> — jump to this service</span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            )
          })}

          {/* headline */}
          <div className="absolute inset-0 flex flex-col items-center justify-center px-4 text-center">
            <div data-eye-out>
              <p data-hero data-hero-eye className="mb-4 flex items-center gap-2 font-mono text-[11px] tracking-[0.22em] text-white/60 uppercase md:mb-6">
                <Sparkle className="size-3 text-[#c4ff5a]" /> (Services) What we do
              </p>
            </div>
            <div data-shake>
              <h1 className={`${anton} leading-[0.9]`}>
                <span data-hero data-la className="block text-[clamp(2.8rem,13.5vw,6rem)] md:text-[clamp(4rem,8.2vw,9.6rem)]">
                  <Chars text="We don’t do" />
                </span>
                <span data-hero data-lb className="block text-[clamp(4.6rem,25vw,9.5rem)] leading-[0.84] md:text-[clamp(6rem,13.6vw,15.5rem)]">
                  <span data-half className="relative inline-block">
                    <span data-half-txt className="wd-outline inline-block" style={{ ['--stroke' as string]: '#ffffff' } as CSSProperties}>HALF.</span>
                    <span data-strike aria-hidden="true" className="absolute top-[47%] -right-[6%] -left-[6%] block h-[0.13em] origin-left -rotate-[5deg] rounded-full bg-[#ff4fa3] shadow-[0_0_40px_rgb(255_79_163/0.6)]" />
                  </span>
                </span>
                <span data-lc-out className="block">
                  <span data-hero data-lc className={`${serif} mt-1 block text-[clamp(1.9rem,9.2vw,3.4rem)] leading-[1.05] text-[#c4ff5a] md:mt-2 md:text-[clamp(2.8rem,5.2vw,6.2rem)]`}>
                    <Chars text="we do the whole thing." />
                  </span>
                </span>
              </h1>
            </div>
          </div>

          <div data-hero-foot className="absolute inset-x-0 bottom-0 z-10 flex items-end justify-between gap-6 px-[5%] pb-6 md:pb-9">
            <p data-hero className="max-w-[330px] text-[13.5px] leading-relaxed text-white/65 md:text-[15px]">
              Six crews in one: web, mobile, AI, growth, design and cloud. One team from first sketch to scale.
            </p>
            <p data-hero className="flex shrink-0 items-center gap-3 font-mono text-[11px] tracking-[0.2em] text-white/60 uppercase">
              <span className="hidden sm:inline">Scroll to meet them</span>
              <span className="grid h-10 w-6 justify-center overflow-hidden rounded-full border border-white/30 pt-2">
                <span className="wd-cue block h-2 w-1 rounded-full bg-[#c4ff5a]" />
              </span>
            </p>
          </div>

          <div data-burst aria-hidden="true" className="pointer-events-none absolute top-1/2 left-1/2 z-20 -mt-[10vmax] -ml-[10vmax] size-[20vmax] rounded-full" style={{ background: CREW[0].bg, transform: 'scale(0)' }} />
        </section>

        {/* ============================== THE REEL */}
        <section data-reel aria-label="Our services" className="wd-reel relative">
          {CREW.map((c, i) => <Panel key={c.slug} c={c} i={i} />)}
        </section>

        {/* ============================== COMBO */}
        <section data-theme="light" className="relative overflow-hidden bg-paper px-[5%] py-24 md:py-32">
          <div className="mx-auto max-w-[1400px]">
            <Eyebrow tone="light">Combo builder</Eyebrow>
            <h2 data-title className={`${anton} mt-4 text-[clamp(3rem,9vw,8rem)] leading-[0.9]`}>
              <Line>Mix your</Line>
              <Line><span className={`${serif} text-violet-700`}>combo.</span></Line>
            </h2>
            <p data-rv className="mt-5 max-w-[520px] text-[16px] leading-relaxed text-ink/60 md:text-[18px]">
              Most products need more than one crew. Tap what you need and see what it turns into.
            </p>
            <Combo />
          </div>
        </section>

        {/* ============================== VELOCITY + PROMISES */}
        <section data-sec="vel" data-theme="dark" className="relative overflow-hidden bg-[#08070c] py-20 text-white md:py-28">
          <div className="flex flex-col gap-2 md:gap-4">
            <VelRow words={['No fluff', 'No hand-offs', 'No giving up']} />
            <VelRow words={['Build', 'Ship', 'Grow', 'Repeat']} outline />
          </div>

          <div data-stickers className="mx-auto mt-20 grid max-w-[1400px] gap-5 px-[5%] sm:grid-cols-2 md:mt-28 lg:grid-cols-4 lg:gap-6">
            {PROMISES.map((p) => (
              <div
                key={p.t}
                data-sticker
                className="flex min-h-[220px] flex-col justify-between rounded-[26px] border-2 border-ink p-6 shadow-[8px_8px_0_rgb(255_255_255/0.14)] transition-[rotate] duration-500 [rotate:var(--r)] hover:[rotate:0deg] md:p-7"
                style={{ background: p.bg, color: p.fg, ['--r' as string]: `${p.r}deg` } as CSSProperties}
              >
                <Sparkle className="size-6" />
                <div>
                  <h3 className={`${anton} mt-8 text-[clamp(1.8rem,2.6vw,2.4rem)] leading-[0.95]`}>{p.t}</h3>
                  <p className="mt-3 text-[14.5px] leading-relaxed opacity-75">{p.d}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ============================== FAQ */}
        <section data-theme="light" className="wd-wall relative overflow-hidden bg-frame px-[5%] py-24 md:py-32">
          <div className="mx-auto max-w-[1400px]">
            <ChatFaq />
          </div>
        </section>

        {/* ============================== CTA */}
        <section data-sec="cta" data-theme="dark" className="relative overflow-hidden bg-[#150834] px-[5%] py-28 text-white md:py-36">
          <div className="sp-weave pointer-events-none absolute inset-0" />
          <div className="relative mx-auto grid max-w-[1400px] items-center gap-14 lg:grid-cols-[1.3fr_0.7fr]">
            <div>
              <Eyebrow>Your move</Eyebrow>
              <h2 data-cta-big className={`${anton} mt-5 text-[clamp(3.6rem,12vw,11rem)] leading-[0.86]`}>
                <Line>Pick one.</Line>
                <Line>Or all six.</Line>
                <Line><span className={`${serif} text-[#c4ff5a]`}>Let’s cook.</span></Line>
              </h2>
              <a data-rv href={WA} target="_blank" rel="noreferrer" className="mt-10 inline-flex items-center rounded-full border border-white/25 px-7 py-3.5 text-[16px] font-medium transition-colors hover:bg-white/10">
                WhatsApp +91 99620 60337
              </a>
            </div>
            <div className="relative mx-auto grid size-[min(78vw,340px)] place-items-center">
              <svg viewBox="0 0 120 120" className="sp-spin absolute inset-0 h-full w-full" style={{ ['--t' as string]: '20s' } as CSSProperties} aria-hidden="true">
                <defs><path id="wd-badge" d="M60 60m-52 0a52 52 0 1 1 104 0a52 52 0 1 1-104 0" /></defs>
                <text fill="#ffffff" fillOpacity="0.7" fontSize="7.4" fontFamily="var(--font-mono)" letterSpacing="2.2" fontWeight="700">
                  <textPath href="#wd-badge">NEVER GIVE UP • BUILD IT • SHIP IT • GROW IT •</textPath>
                </text>
              </svg>
              <a data-mag href="/lets-cook/" className="relative grid size-[62%] place-items-center rounded-full bg-[#c4ff5a] text-center text-ink shadow-[0_20px_80px_rgb(196_255_90/0.35)] transition-[box-shadow] hover:shadow-[0_20px_110px_rgb(196_255_90/0.6)]">
                <span>
                  <span className={`${anton} block text-[clamp(1.6rem,6vw,2.4rem)] leading-[0.9]`}>Start a<br />project</span>
                  <Arrow className="mx-auto mt-2 size-5" />
                </span>
              </a>
            </div>
          </div>
        </section>
      </main>
      {footer}
    </div>
  )
}
