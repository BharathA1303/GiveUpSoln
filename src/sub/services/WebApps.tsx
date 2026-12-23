import '@fontsource/anton/latin-400.css'
import '@fontsource/instrument-serif/latin-400-italic.css'
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import type { SimpleIcon } from 'simple-icons'
import {
  siReact, siNextdotjs, siTypescript, siTailwindcss, siThreedotjs, siNodedotjs, siPython, siFlask,
  siPostgresql, siRedis, siSocketdotio, siFirebase, siDocker, siNetlify, siVercel, siRazorpay, siStripe, siFigma, siMongodb,
} from 'simple-icons'
import { gsap, ScrollTrigger, useGSAP } from '../../lib/gsap'
import { setNavTheme } from '../../lib/navTheme'
import { Sparkle } from '../../components/Sparkle'
import { Arrow, Chars, Eyebrow, Line, Marquee } from '../kit'
import { SERVICES, hrefOf } from '../pages'

const LIME = '#c4ff5a'
const anton = "font-['Anton'] uppercase"
const serif = "font-['Instrument_Serif'] italic normal-case"

/* ------------------------------------------------------------------ content */

const BUILDS = [
  {
    n: '01', kind: 'Marketing websites', hook: 'Sites that sell while you sleep.',
    body: 'Fast, good-looking websites that load in a blink, rank on Google and turn visitors into WhatsApp messages, calls and enquiries. Editable by your team — no developer needed for every small change.',
    tags: ['Landing pages', 'Easy-edit CMS', 'SEO from day one', 'Analytics'],
    bg: '#fbbf24', fg: '#1a1204', art: 'site',
  },
  {
    n: '02', kind: 'SaaS products', hook: 'Your idea, as a subscription.',
    body: 'Multi-user products with sign-up, roles, plans and billing — the boring-but-critical plumbing done right, so you can focus on the feature people pay for.',
    tags: ['Auth & roles', 'Plans & billing', 'Admin panel', 'Usage tracking'],
    bg: '#6d28d9', fg: '#ffffff', art: 'saas',
  },
  {
    n: '03', kind: 'Dashboards & internal tools', hook: 'Kill the spreadsheet chaos.',
    body: 'One live screen for the numbers your team chases every day — sales, stock, attendance, leads. Pulls data from the tools you already use and updates in real time.',
    tags: ['Live data', 'Charts & reports', 'Excel / PDF export', 'Role-based access'],
    bg: LIME, fg: '#0b0b10', art: 'dash',
  },
  {
    n: '04', kind: 'Customer & partner portals', hook: 'Self-serve, 24/7.',
    body: 'Let customers log in, book, upload, pay and track — without calling you. Portals that cut support calls and make a small team feel like a big one.',
    tags: ['Secure logins', 'Bookings', 'Documents', 'Notifications'],
    bg: '#1d4ed8', fg: '#ffffff', art: 'portal',
  },
  {
    n: '05', kind: 'E-commerce & payments', hook: 'Checkout without the drop-off.',
    body: 'Online stores and payment flows built for Indian buyers — UPI, cards and wallets through Razorpay or Stripe, order tracking and invoices that just work.',
    tags: ['UPI & cards', 'Razorpay / Stripe', 'Inventory', 'Order tracking'],
    bg: '#ff4fa3', fg: '#0b0b10', art: 'shop',
  },
  {
    n: '06', kind: 'PWAs & real-time apps', hook: 'Installs like an app. Updates live.',
    body: 'Web apps people add to their home screen, that keep working on patchy networks and push updates instantly — live chat, live status, live everything.',
    tags: ['Install to home screen', 'Works offline', 'Push alerts', 'Live sync'],
    bg: '#0f0b1e', fg: '#ffffff', art: 'pwa',
  },
] as const

const STEPS = [
  { n: '01', t: 'Talk', d: 'A quick call about your goals, your users and the must-haves. No jargon, no pressure.', get: 'A clear scope and an itemised quote' },
  { n: '02', t: 'Design', d: 'Wireframes first, then a clickable prototype you can tap through on your own phone.', get: 'See it before we build it' },
  { n: '03', t: 'Build', d: 'Short weekly sprints with a live preview link from week one. You watch it grow.', get: 'A working demo every week' },
  { n: '04', t: 'Launch', d: 'Tested on real phones and browsers, tuned for speed and SEO, then shipped to your domain.', get: 'A live product, not a promise' },
  { n: '05', t: 'Grow', d: 'Analytics, dashboards and growth intelligence so every next feature is a data-backed decision.', get: 'Numbers that say what to do next' },
]

type Tech = { icon?: SimpleIcon; text?: string; name: string; color?: string }
const ROW_A: Tech[] = [
  { icon: siReact, name: 'React', color: '#61DAFB' },
  { icon: siNextdotjs, name: 'Next.js', color: '#ffffff' },
  { icon: siTypescript, name: 'TypeScript', color: '#3178C6' },
  { icon: siTailwindcss, name: 'Tailwind', color: '#06B6D4' },
  { icon: siThreedotjs, name: 'Three.js', color: '#ffffff' },
  { icon: siFigma, name: 'Figma', color: '#F24E1E' },
  { icon: siStripe, name: 'Stripe', color: '#635BFF' },
  { icon: siRazorpay, name: 'Razorpay', color: '#3395FF' },
]
const ROW_B: Tech[] = [
  { icon: siNodedotjs, name: 'Node.js', color: '#5FA04E' },
  { icon: siPython, name: 'Python', color: '#FFD43B' },
  { icon: siFlask, name: 'Flask', color: '#3BABC3' },
  { icon: siPostgresql, name: 'PostgreSQL', color: '#4169E1' },
  { icon: siMongodb, name: 'MongoDB', color: '#47A248' },
  { icon: siRedis, name: 'Redis', color: '#FF4438' },
  { icon: siSocketdotio, name: 'Socket.IO', color: '#ffffff' },
  { icon: siFirebase, name: 'Firebase', color: '#FFCA28' },
  { text: 'aws', name: 'AWS', color: '#FF9900' },
  { icon: siDocker, name: 'Docker', color: '#2496ED' },
  { icon: siNetlify, name: 'Netlify', color: '#32E6E2' },
  { icon: siVercel, name: 'Vercel', color: '#ffffff' },
]

const PROOF = [
  { name: 'Hive', kind: 'Academic department OS', hook: 'Your whole department, finally in one place.', what: 'Real-time portal for HODs, faculty and students — projects, classes, notes, announcements and an AI resume coach.', stack: 'React · Flask · PostgreSQL · Redis · Socket.IO', color: '#a78bfa', link: 'https://hive.ddns.net' },
  { name: 'Notes Dock', kind: 'Student notes PWA', hook: 'Notes that quiz you back.', what: 'Every subject’s notes in one place; one tap turns any PDF or scanned page into a practice quiz. Installs like an app.', stack: 'Flask · Python · AWS S3 · OCR · PWA', color: '#fbbf24', link: 'https://notesdock.ddns.net' },
  { name: 'Rani Thirumana Sevai Maiyam', kind: 'Matrimony platform', hook: 'Matchmaking, but make it digital.', what: 'Guided family registration, horoscope-first matching and human-reviewed profiles — on a site that installs like an app.', stack: 'React · Firebase · Cloudinary · PWA', color: '#ffd56b', link: 'https://raanimatrimony.netlify.app/' },
  { name: 'DV Dream Homes', kind: 'Real estate website', hook: 'Dream homes, now with a dream website.', what: 'A Chennai builder’s story told as a cinematic scroll, with one-tap calls, site-visit booking and a chat assistant.', stack: 'HTML · CSS · JavaScript · Netlify', color: '#f5c400', link: 'https://dvdreamshomes.netlify.app/' },
]

export const FAQ = [
  { q: 'How much does a web app cost?', a: 'It depends on what it needs to do. A marketing website is a much smaller job than a SaaS product with logins, payments and an admin panel. Tell us your idea and we send a clear, itemised quote — no surprise add-ons later.' },
  { q: 'How long does it take to build?', a: 'A marketing website usually takes one to three weeks. A first version of a web app or SaaS (an MVP) typically takes four to ten weeks, depending on features. You get a live preview link from the first week.' },
  { q: 'Do I own the code and the data?', a: 'Yes. The code, the designs, the domain and all your data belong to you. We hand over the repository and access when the project is done.' },
  { q: 'Will it work properly on phones?', a: 'Always. Everything we build is designed mobile-first and tested on real Android and iPhone devices, because most of your users will open it on a phone.' },
  { q: 'Can you redesign or fix my existing website?', a: 'Yes. We can rebuild an old site, speed it up, fix bugs, or add new features to an existing app — whichever makes more sense for your budget.' },
  { q: 'Will my website show up on Google?', a: 'We build every site with SEO basics baked in: fast loading, clean structure, proper titles and descriptions, structured data and a sitemap — and we can help you set up Google Search Console and your Business Profile.' },
  { q: 'Do you work with clients outside Chennai?', a: 'Yes. We are based in Chennai, Tamil Nadu and work with startups and businesses across India and worldwide over calls, WhatsApp and shared preview links.' },
]

/* ------------------------------------------------------------------ small parts */

function TechTile({ t }: { t: Tech }) {
  return (
    <span className="mx-2 flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.04] px-5 py-4 md:mx-3 md:px-6 md:py-5">
      {t.icon ? (
        <svg viewBox="0 0 24 24" className="size-6 md:size-7" fill={t.color} aria-hidden="true">
          <path d={t.icon.path} />
        </svg>
      ) : (
        <span className="text-[15px] font-bold md:text-[17px]" style={{ color: t.color }}>{t.text}</span>
      )}
      <span className="text-[15px] font-medium whitespace-nowrap text-white/85 md:text-[17px]">{t.name}</span>
    </span>
  )
}

/** Hero visual: a browser that keeps assembling a product inside itself. */
const URLS = ['yourproduct.app', 'dashboard.yourbrand.in', 'shop.yourstore.com', 'portal.yourclinic.in']
function BrowserMock() {
  const [txt, setTxt] = useState(URLS[0])
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let i = 0, n = URLS[0].length, del = false
    const id = window.setInterval(() => {
      const w = URLS[i]
      if (!del) { n++; if (n > w.length + 14) del = true }
      else { n--; if (n <= 0) { del = false; i = (i + 1) % URLS.length } }
      setTxt(URLS[i].slice(0, Math.max(0, Math.min(n, URLS[i].length))))
    }, 70)
    return () => window.clearInterval(id)
  }, [])

  const blk = (c: string, d: number, cls: string) => (
    <div className={`sp-blk rounded-md ${cls}`} style={{ ['--c' as string]: c, ['--d' as string]: `${d}s` } as CSSProperties} />
  )

  return (
    <div className="relative mx-auto w-full max-w-[620px]" style={{ perspective: '1400px' }}>
      <div data-bm className="relative will-change-transform" style={{ transformStyle: 'preserve-3d' }}>
        <div className="overflow-hidden rounded-[18px] border border-white/12 bg-[#121019] shadow-[0_50px_120px_-30px_rgb(124_58_237/0.55),0_30px_60px_-30px_rgb(0_0_0/0.8)]">
          {/* chrome */}
          <div className="flex items-center gap-3 border-b border-white/8 bg-white/[0.03] px-4 py-3">
            <span className="flex gap-1.5">
              <i className="size-2.5 rounded-full bg-[#ff5f57]" /><i className="size-2.5 rounded-full bg-[#febc2e]" /><i className="size-2.5 rounded-full bg-[#28c840]" />
            </span>
            <span className="flex min-w-0 flex-1 items-center gap-2 rounded-full bg-white/[0.06] px-3 py-1.5 font-mono text-[11px] text-white/70 md:text-[12px]">
              <svg viewBox="0 0 16 16" className="size-3 shrink-0 text-[#c4ff5a]" fill="currentColor" aria-hidden="true"><path d="M5 7V5a3 3 0 1 1 6 0v2h1v7H4V7h1Zm1.5 0h3V5a1.5 1.5 0 1 0-3 0v2Z" /></svg>
              <span className="truncate">https://{txt}</span>
              <span className="sp-caret -ml-1 h-3.5 w-px bg-white/80" />
            </span>
          </div>
          {/* page being built */}
          <div className="grid grid-cols-[22%_1fr] gap-3 p-3 md:gap-4 md:p-4">
            <div className="space-y-2.5">
              {blk('#c4ff5a', 0, 'h-6')}
              {[0.2, 0.3, 0.4, 0.5, 0.6].map((d) => (
                <div key={d} className="sp-blk h-3 rounded" style={{ ['--c' as string]: 'rgb(255 255 255 / 0.12)', ['--d' as string]: `${d}s` } as CSSProperties} />
              ))}
            </div>
            <div className="space-y-3">
              <div className="grid grid-cols-3 gap-2.5">
                {[['#7c3aed', 0.7, '₹4.2L'], ['#1d4ed8', 0.85, '1,284'], ['#ff4fa3', 1, '98%']].map(([c, d, v]) => (
                  <div key={String(v)} className="sp-blk relative h-14 rounded-lg md:h-16" style={{ ['--c' as string]: c, ['--d' as string]: `${d}s` } as CSSProperties}>
                    <span className="absolute bottom-1.5 left-2 text-[11px] font-bold text-white md:text-[13px]">{v}</span>
                  </div>
                ))}
              </div>
              <div className="sp-blk relative h-24 rounded-lg md:h-32" style={{ ['--c' as string]: 'rgb(255 255 255 / 0.05)', ['--d' as string]: '1.2s' } as CSSProperties}>
                <svg viewBox="0 0 300 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full" aria-hidden="true">
                  <path pathLength="1" className="sp-draw" d="M0 80 C40 70 60 40 100 50 S160 20 200 30 S260 10 300 5" fill="none" stroke="#c4ff5a" strokeWidth="2.5" vectorEffect="non-scaling-stroke" />
                </svg>
              </div>
              <div className="space-y-2">
                {[1.4, 1.5, 1.6].map((d) => (
                  <div key={d} className="flex gap-2">
                    <div className="sp-blk size-5 rounded-full" style={{ ['--c' as string]: 'rgb(255 255 255 / 0.2)', ['--d' as string]: `${d}s` } as CSSProperties} />
                    <div className="sp-blk h-5 flex-1 rounded" style={{ ['--c' as string]: 'rgb(255 255 255 / 0.08)', ['--d' as string]: `${d + 0.05}s` } as CSSProperties} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* floating stickers */}
        <span data-sticker className="sp-bob absolute -top-5 -left-3 rounded-2xl bg-[#c4ff5a] px-3.5 py-2 text-[12px] font-extrabold text-ink shadow-xl md:-left-8 md:text-[14px]" style={{ ['--r' as string]: '-8deg' } as CSSProperties}>
          Lighthouse 98
        </span>
        <span data-sticker className="sp-bob absolute top-[38%] -right-3 rounded-2xl bg-white px-3.5 py-2 font-mono text-[11px] font-bold text-ink shadow-xl md:-right-10 md:text-[13px]" style={{ ['--r' as string]: '6deg', ['--d' as string]: '-1.4s' } as CSSProperties}>
          API · 42ms
        </span>
        <span data-sticker className="sp-bob absolute -bottom-5 left-[12%] flex items-center gap-2 rounded-2xl border border-white/15 bg-[#1a1626] px-3.5 py-2 text-[12px] font-semibold text-white shadow-xl md:text-[14px]" style={{ ['--r' as string]: '-3deg', ['--d' as string]: '-2.6s' } as CSSProperties}>
          <span className="relative flex size-2.5"><span className="sp-ping absolute inset-0 rounded-full bg-[#4ade80]" /><span className="relative size-2.5 rounded-full bg-[#4ade80]" /></span>
          Live · zero-downtime deploy
        </span>
      </div>
    </div>
  )
}

/** Mini illustrations for the build cards (pure CSS/SVG, animate on loop). */
function BuildArt({ kind, fg }: { kind: string; fg: string }) {
  const line = { background: fg, opacity: 0.18 }
  const solid = { background: fg }
  switch (kind) {
    case 'site':
      return (
        <div className="relative flex h-full w-full flex-col rounded-2xl border-2 p-4" style={{ borderColor: fg }}>
          <div className="mb-3 flex items-center gap-2"><i className="h-2.5 w-12 rounded-full" style={solid} /><i className="ml-auto h-2 w-8 rounded-full" style={line} /><i className="h-2 w-8 rounded-full" style={line} /><i className="h-2 w-8 rounded-full" style={line} /></div>
          <div className="grid flex-1 grid-cols-[1.1fr_1fr] gap-3">
            <div className="flex flex-col justify-center">
              <div className="mb-2 h-5 w-[90%] rounded-md md:h-6" style={solid} />
              <div className="mb-3 h-5 w-[60%] rounded-md md:h-6" style={solid} />
              <div className="mb-1.5 h-2 w-full rounded" style={line} /><div className="mb-4 h-2 w-3/4 rounded" style={line} />
              <div className="w-fit rounded-full px-4 py-2 text-[11px] font-bold" style={{ background: fg, color: '#fbbf24' }}>Get a quote</div>
            </div>
            <div className="sp-blk min-h-[90px] rounded-xl" style={{ ['--c' as string]: 'rgb(26 18 4 / 0.85)' } as CSSProperties} />
          </div>
          <div className="mt-3 grid grid-cols-3 gap-2">
            {[0, 1, 2].map((k) => (
              <div key={k} className="rounded-lg border-[1.5px] p-2" style={{ borderColor: fg + '44' }}>
                <i className="mb-1.5 block size-3 rounded-full" style={solid} /><i className="block h-1.5 w-full rounded" style={line} />
              </div>
            ))}
          </div>
          <svg viewBox="0 0 24 24" className="sp-bob absolute right-[30%] bottom-[30%] size-8" fill={fg} aria-hidden="true"><path d="M5 2l14 9-6 1.5L16 20l-3 1.5-3-7.5L5 18z" /></svg>
        </div>
      )
    case 'saas':
      return (
        <div className="grid h-full w-full grid-cols-3 items-end gap-2.5">
          {['Free', 'Pro', 'Team'].map((p, i) => (
            <div key={p} className={`sp-bob rounded-2xl border-2 p-3 ${i === 1 ? 'pb-8' : ''}`} style={{ borderColor: fg, background: i === 1 ? fg : 'transparent', color: i === 1 ? '#6d28d9' : fg, ['--d' as string]: `${-i * 0.6}s` } as CSSProperties}>
              <p className="text-[11px] font-bold uppercase opacity-80">{p}</p>
              <p className="mt-1 font-['Anton'] text-[clamp(1.3rem,2.4vw,2rem)]">₹{[0, 499, 999][i]}</p>
              <div className="mt-2 space-y-1">{[0, 1, 2].map((k) => <i key={k} className="block h-1.5 rounded" style={{ background: i === 1 ? '#6d28d9' : fg, opacity: 0.35 }} />)}</div>
            </div>
          ))}
        </div>
      )
    case 'dash':
      return (
        <div className="flex h-full w-full items-end gap-2 rounded-2xl border-2 p-4" style={{ borderColor: fg }}>
          {[0.6, 0.9, 0.45, 1, 0.7, 0.85, 0.5].map((h, i) => (
            <i key={i} className="sp-bar block flex-1 rounded-t-md" style={{ background: fg, height: `${h * 100}%`, ['--d' as string]: `${-i * 0.3}s` } as CSSProperties} />
          ))}
        </div>
      )
    case 'portal':
      return (
        <div className="flex h-full w-full flex-col justify-center gap-3">
          {[['Slot booked', 'Tue · 11:30 AM'], ['Invoice paid', '₹12,400'], ['Report ready', 'Download PDF']].map(([a, b], i) => (
            <div key={a} className="sp-bob flex items-center gap-3 rounded-2xl bg-white/12 px-4 py-3 backdrop-blur" style={{ ['--d' as string]: `${-i * 0.8}s`, ['--r' as string]: `${[-2, 1.5, -1][i]}deg` } as CSSProperties}>
              <span className="grid size-8 shrink-0 place-items-center rounded-full bg-[#c4ff5a] text-ink"><svg viewBox="0 0 16 16" className="size-4" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true"><path d="M3 8.5l3 3L13 4.5" strokeLinecap="round" strokeLinejoin="round" /></svg></span>
              <span className="min-w-0"><b className="block text-[14px]">{a}</b><span className="text-[12px] opacity-75">{b}</span></span>
            </div>
          ))}
        </div>
      )
    case 'shop':
      return (
        <div className="relative h-full w-full rounded-2xl border-2 p-4" style={{ borderColor: fg }}>
          <div className="grid grid-cols-2 gap-2.5">
            {[0, 1, 2, 3].map((k) => <div key={k} className="aspect-[4/3] rounded-xl" style={{ background: fg, opacity: k === 1 ? 1 : 0.16 }} />)}
          </div>
          <div className="sp-bob absolute -right-3 -bottom-4 rounded-2xl bg-ink px-4 py-3 text-white shadow-xl" style={{ ['--r' as string]: '5deg' } as CSSProperties}>
            <p className="text-[10px] tracking-[0.15em] uppercase opacity-60">Pay with UPI</p>
            <p className="font-['Anton'] text-[22px]">₹2,499</p>
          </div>
        </div>
      )
    default:
      return (
        <div className="relative grid h-full w-full place-items-center">
          <div className="relative h-[92%] w-[46%] min-w-[120px] rounded-[26px] border-[3px] border-white/80 p-2.5">
            <div className="h-full w-full rounded-[18px] bg-[linear-gradient(160deg,#7c3aed,#1d4ed8)] p-3">
              <div className="mb-2 grid grid-cols-3 gap-1.5">{[0, 1, 2, 3, 4, 5].map((k) => <i key={k} className="aspect-square rounded-lg bg-white/25" />)}</div>
              <div className="rounded-xl bg-[#c4ff5a] p-2 text-[10px] font-bold text-ink">New order · just now</div>
            </div>
          </div>
          {[0, 1, 2].map((k) => (
            <span key={k} className="sp-ping absolute top-[18%] right-[16%] size-10 rounded-full border-2 border-[#c4ff5a]" style={{ animationDelay: `${k * 0.6}s` }} />
          ))}
        </div>
      )
  }
}

export function Faq({ q, a, i }: { q: string; a: string; i: number }) {
  const [open, setOpen] = useState(i === 0)
  return (
    <div data-rv className="border-b border-ink/12">
      <h3>
        <button
          type="button"
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
          className="group flex w-full items-center gap-4 py-6 text-left md:py-7"
        >
          <span className="font-mono text-[11px] text-ink/40">{String(i + 1).padStart(2, '0')}</span>
          <span className="flex-1 text-[clamp(1.15rem,2.2vw,1.7rem)] leading-tight font-semibold tracking-[-0.03em]">{q}</span>
          <span className={`grid size-10 shrink-0 place-items-center rounded-full border border-ink/15 transition-all duration-500 ${open ? 'rotate-45 bg-ink text-[#c4ff5a]' : 'group-hover:bg-ink/5'}`}>
            <svg viewBox="0 0 16 16" className="size-4" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M8 3v10M3 8h10" strokeLinecap="round" /></svg>
          </span>
        </button>
      </h3>
      <div className="sp-acc" data-open={open}>
        <div>
          <p className="max-w-[68ch] pb-7 pl-9 text-[15px] leading-relaxed text-ink/70 md:text-[17px]">{a}</p>
        </div>
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------ page */

export function WebApps({ footer }: { footer: ReactNode }) {
  const root = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const q = gsap.utils.selector(root)
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      const cleanups: (() => void)[] = []

      /* nav colour follows the section under it */
      q('[data-theme]').forEach((el: Element) => {
        const theme = (el as HTMLElement).dataset.theme as 'light' | 'dark'
        ScrollTrigger.create({ trigger: el, start: 'top 48px', end: 'bottom 48px', onToggle: (s) => s.isActive && setNavTheme(theme) })
      })
      setNavTheme('dark')

      /* hero intro */
      const tl = gsap.timeline({ defaults: { ease: 'expo.out' }, delay: 0.15 })
      tl.from(q('[data-hero-crumb]'), { y: 16, autoAlpha: 0, duration: 0.9 })
        .from(q('[data-hero-h1] [data-ch]'), { yPercent: 115, rotate: 8, autoAlpha: 0, duration: 1.1, stagger: 0.022 }, 0.15)
        .from(q('[data-hero-script]'), { scale: 0.4, rotate: -18, autoAlpha: 0, duration: 1.2, ease: 'back.out(2)' }, 0.75)
        .from(q('[data-hero-copy] > *'), { y: 26, autoAlpha: 0, duration: 1, stagger: 0.08 }, 0.9)
        .from(q('[data-hero-mock]'), { y: 90, rotateX: 28, scale: 0.9, autoAlpha: 0, duration: 1.6, transformPerspective: 1400 }, 0.45)
        .from(q('[data-sticker]'), { scale: 0, autoAlpha: 0, duration: 0.9, stagger: 0.12, ease: 'back.out(2.4)' }, 1.3)
        .from(q('[data-hero-band]'), { yPercent: 120, autoAlpha: 0, duration: 1.2 }, 1.1)
      tl.set(q('[data-hero]'), { visibility: 'visible' }, 0)

      if (!reduce) {
        /* hero drifts apart on scroll */
        gsap.to(q('[data-hero-h1]'), { yPercent: -18, ease: 'none', scrollTrigger: { trigger: q('[data-sec=hero]')[0], start: 'top top', end: 'bottom top', scrub: true } })
        gsap.to(q('[data-hero-mock]'), { yPercent: -12, rotate: -3, ease: 'none', scrollTrigger: { trigger: q('[data-sec=hero]')[0], start: 'top top', end: 'bottom top', scrub: true } })

        /* browser tilts toward the pointer (desktop) */
        if (window.matchMedia('(hover: hover)').matches) {
          const bm = q('[data-bm]')[0] as HTMLElement
          const rx = gsap.quickTo(bm, 'rotationX', { duration: 0.8, ease: 'power3.out' })
          const ry = gsap.quickTo(bm, 'rotationY', { duration: 0.8, ease: 'power3.out' })
          const hero = q('[data-sec=hero]')[0] as HTMLElement
          const move = (e: PointerEvent) => {
            const x = e.clientX / window.innerWidth - 0.5, y = e.clientY / window.innerHeight - 0.5
            ry(x * 14); rx(-y * 10)
          }
          hero.addEventListener('pointermove', move)
          cleanups.push(() => hero.removeEventListener('pointermove', move))
        }
      }

      /* generic reveal */
      ScrollTrigger.batch(q('[data-rv]'), {
        start: 'top 88%',
        once: true,
        onEnter: (els) => gsap.from(els, { y: 40, autoAlpha: 0, duration: 1.1, ease: 'expo.out', stagger: 0.07, overwrite: true }),
      })

      /* big section titles: letters rise */
      q('[data-title]').forEach((t: Element) => {
        gsap.from(t.querySelectorAll('[data-line]'), {
          yPercent: 110, duration: 1.2, ease: 'expo.out', stagger: 0.1,
          scrollTrigger: { trigger: t, start: 'top 85%', once: true },
        })
      })

      /* build cards: each one shrinks back as the next slides over it */
      const cards = q('[data-card]') as HTMLElement[]
      cards.forEach((c, i) => {
        const next = cards[i + 1]
        if (next && !reduce) {
          gsap.to(c.querySelector('[data-card-in]'), {
            scale: 0.9, yPercent: -4, ease: 'none',
            scrollTrigger: { trigger: next, start: 'top bottom', end: 'top 20%', scrub: true },
          })
          gsap.to(c.querySelector('[data-card-dim]'), {
            opacity: 0.55, ease: 'none',
            scrollTrigger: { trigger: next, start: 'top bottom', end: 'top 20%', scrub: true },
          })
        }
        gsap.from(c.querySelectorAll('[data-card-txt] > *'), {
          y: 30, autoAlpha: 0, duration: 1, ease: 'expo.out', stagger: 0.06,
          scrollTrigger: { trigger: c, start: 'top 75%', once: true },
        })
      })

      /* process: horizontal on desktop, drawn line on phones */
      const mm = gsap.matchMedia()
      mm.add('(min-width: 900px) and (prefers-reduced-motion: no-preference)', () => {
        const sec = q('[data-sec=process]')[0] as HTMLElement
        const track = q('[data-track]')[0] as HTMLElement
        const dist = () => track.scrollWidth - window.innerWidth + window.innerWidth * 0.08
        gsap.to(track, {
          x: () => -dist(), ease: 'none',
          scrollTrigger: { trigger: sec, start: 'top top', end: () => '+=' + dist(), pin: true, scrub: 0.6, invalidateOnRefresh: true },
        })
        gsap.fromTo(q('[data-prog]'), { scaleX: 0 }, {
          scaleX: 1, ease: 'none',
          scrollTrigger: { trigger: sec, start: 'top top', end: () => '+=' + dist(), scrub: true, invalidateOnRefresh: true },
        })
      })
      mm.add('(max-width: 899px)', () => {
        gsap.fromTo(q('[data-vline]'), { scaleY: 0 }, {
          scaleY: 1, ease: 'none',
          scrollTrigger: { trigger: q('[data-steps]')[0], start: 'top 70%', end: 'bottom 70%', scrub: true },
        })
      })

      /* CTA blob follows the pointer */
      const cta = q('[data-sec=cta]')[0] as HTMLElement
      const blob = q('[data-blob]')[0] as HTMLElement
      if (cta && blob && window.matchMedia('(hover: hover)').matches) {
        const bx = gsap.quickTo(blob, 'x', { duration: 1.2, ease: 'power3.out' })
        const by = gsap.quickTo(blob, 'y', { duration: 1.2, ease: 'power3.out' })
        const follow = (e: PointerEvent) => {
          const r = cta.getBoundingClientRect()
          bx(e.clientX - r.left - r.width / 2); by(e.clientY - r.top - r.height / 2)
        }
        cta.addEventListener('pointermove', follow)
        cleanups.push(() => cta.removeEventListener('pointermove', follow))
      }
      gsap.from(q('[data-cta-big] [data-line]'), {
        yPercent: 110, duration: 1.3, ease: 'expo.out', stagger: 0.12,
        scrollTrigger: { trigger: cta, start: 'top 70%', once: true },
      })

      // The footer's triggers were made before the pin above existed; re-measure everything in page order.
      ScrollTrigger.sort()
      ScrollTrigger.refresh()

      return () => {
        mm.revert()
        cleanups.forEach((f) => f())
      }
    },
    { scope: root },
  )

  const others = SERVICES.filter((s) => s.slug !== 'web-app-development')

  return (
    <div ref={root}>
      <main>
        {/* ============================== HERO */}
        <section data-sec="hero" data-theme="dark" className="relative overflow-hidden bg-[#08070c] text-white">
          <div className="pointer-events-none absolute inset-0">
            <div className="sp-grid-bg absolute inset-0" />
            <div className="blob animate-drift top-[-10%] left-[-10%] h-[60%] w-[60%] bg-[#7c3aed]/40" />
            <div className="blob animate-drift-rev right-[-15%] bottom-[5%] h-[55%] w-[55%] bg-[#1d4ed8]/30" />
          </div>

          <div className="relative grid min-h-svh items-center gap-14 px-[5%] pt-28 pb-24 md:pt-32 lg:pt-28 lg:grid-cols-[1.08fr_1fr] lg:gap-10 lg:pb-28">
            <div>
              <nav data-hero data-hero-crumb aria-label="Breadcrumb" className="font-mono text-[11px] tracking-[0.2em] text-white/50 uppercase">
                <a href="/" className="hover:text-white">Home</a> <span className="mx-1.5">/</span>
                <a href="/services/" className="hover:text-white">Services</a> <span className="mx-1.5">/</span>
                <span className="text-[#c4ff5a]">Web app development</span>
              </nav>

              <h1 data-hero data-hero-h1 className={`${anton} mt-6 text-[clamp(3.6rem,15vw,6rem)] leading-[0.9] md:text-[clamp(4.6rem,7.4vw,9.2rem)]`}>
                <span className="block overflow-hidden pt-[0.05em]"><Chars text="Web apps" /></span>
                <span className="block overflow-hidden pt-[0.05em]"><Chars text="that actually" /></span>
                <span className="sr-only"> ship.</span>
              </h1>
              <p data-hero data-hero-script aria-hidden="true" className={`${serif} -mt-[0.05em] ml-[4%] inline-block origin-left -rotate-[4deg] text-[clamp(4.4rem,19vw,7rem)] leading-[0.95] text-[#c4ff5a] md:text-[clamp(5rem,8.4vw,10rem)]`}>
                ship.
              </p>

              <div data-hero data-hero-copy className="mt-6 max-w-[560px]">
                <p className="text-[clamp(1.02rem,1.25vw,1.2rem)] leading-relaxed text-white/75">
                  We design, build and launch fast, secure <strong className="font-semibold text-white">web apps in Chennai</strong> — SaaS products, dashboards, customer portals, e-commerce and marketing sites. One senior crew, from the first wireframe to the day it goes live.
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <a href="/lets-cook/" className="group inline-flex items-center gap-3 rounded-full bg-[#c4ff5a] py-2 pr-2 pl-6 text-[15px] font-semibold text-ink transition-transform hover:scale-[1.03]">
                    Start a web project
                    <span className="grid size-9 place-items-center rounded-full bg-ink text-[#c4ff5a] transition-transform duration-300 group-hover:rotate-45"><Arrow /></span>
                  </a>
                  <a href="#receipts" className="inline-flex items-center rounded-full border border-white/20 px-6 py-3 text-[15px] font-medium text-white/90 transition-colors hover:bg-white/10">
                    See what we built
                  </a>
                </div>
                <ul className="mt-9 flex flex-wrap gap-x-6 gap-y-2 font-mono text-[11px] tracking-[0.14em] text-white/50 uppercase">
                  <li>5 products shipped</li><li>Mobile-first, always</li><li>You own the code</li>
                </ul>
              </div>
            </div>

            <div data-hero data-hero-mock className="relative">
              <BrowserMock />
            </div>
          </div>

          <div data-hero data-hero-band className="relative -mb-2 -rotate-[2deg] scale-[1.04] bg-[#c4ff5a] py-3.5 text-ink md:py-4.5">
            <Marquee dur={28}>
              {['SaaS products', 'Dashboards', 'Customer portals', 'E-commerce', 'Marketing sites', 'PWAs', 'APIs', 'Admin panels'].map((w) => (
                <span key={w} className={`${anton} flex items-center gap-6 px-6 text-[clamp(1.4rem,3vw,2.4rem)]`}>
                  {w} <Sparkle className="size-5 text-ink/80" />
                </span>
              ))}
            </Marquee>
          </div>
        </section>

        {/* ============================== WHAT WE BUILD */}
        <section data-theme="light" className="relative bg-frame px-[4%] pt-28 pb-16 md:pt-36">
          <div className="mx-auto max-w-[1400px]">
            <Eyebrow n="01" tone="light">What we build</Eyebrow>
            <h2 data-title className={`${anton} mt-4 text-[clamp(3rem,10vw,8.5rem)] leading-[0.9]`}>
              <Line>Pick your</Line>
              <Line><span className={`${serif} text-violet-700`}>flavour.</span></Line>
            </h2>
            <p data-rv className="mt-6 max-w-[560px] text-[17px] leading-relaxed text-ink/65">
              Six kinds of web products we build again and again — each one engineered to stay fast, secure and easy to grow long after launch day.
            </p>

            <div className="mt-14 md:mt-20">
              {BUILDS.map((b, i) => (
                <article key={b.n} data-card className="sticky mb-[6vh]" style={{ top: `calc(${84 + i * 14}px)` }}>
                  <div data-card-in className="relative origin-top overflow-hidden rounded-[28px] md:rounded-[36px]" style={{ background: b.bg, color: b.fg }}>
                    <div className="sp-weave pointer-events-none absolute inset-0 opacity-60" />
                    <div data-card-dim className="pointer-events-none absolute inset-0 z-10 bg-black opacity-0" />
                    <div className="relative grid gap-8 p-6 md:min-h-[min(68vh,620px)] md:grid-cols-[1.1fr_1fr] md:gap-12 md:p-12">
                      <div data-card-txt className="flex flex-col">
                        <div className="flex items-center gap-3 font-mono text-[11px] tracking-[0.2em] uppercase opacity-70">
                          <span className="shrink-0 rounded-full border px-3 py-1 whitespace-nowrap" style={{ borderColor: b.fg + '55' }}>{b.n} / 06</span>
                          {b.kind}
                        </div>
                        <h3 className={`${anton} mt-6 text-[clamp(2.4rem,6vw,5.2rem)] leading-[0.92]`}>{b.hook}</h3>
                        <p className="mt-5 max-w-[520px] text-[16px] leading-relaxed opacity-80 md:text-[18px]">{b.body}</p>
                        <ul className="mt-auto flex flex-wrap gap-2 pt-8">
                          {b.tags.map((t) => (
                            <li key={t} className="rounded-full border-[1.5px] px-4 py-1.5 text-[13px] font-semibold" style={{ borderColor: b.fg + '66' }}>{t}</li>
                          ))}
                        </ul>
                      </div>
                      <div className="relative min-h-[220px] md:min-h-0">
                        <BuildArt kind={b.art} fg={b.fg} />
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ============================== PROCESS */}
        <section data-sec="process" data-theme="dark" className="relative overflow-hidden bg-[#0b0817] text-white">
          <div className="pointer-events-none absolute inset-0">
            <div className="blob animate-drift top-[20%] left-[30%] h-[50%] w-[45%] bg-[#7c3aed]/25" />
          </div>
          <div className="relative flex min-h-svh flex-col justify-center py-24 min-[900px]:py-0">
            <div className="px-[5%]">
              <Eyebrow n="02">How we ship</Eyebrow>
              <h2 data-title className={`${anton} mt-4 text-[clamp(3rem,9vw,7.5rem)] leading-[0.9] min-[900px]:text-[clamp(3rem,6.4vw,7rem)]`}>
                <Line>From “hmm” to</Line>
                <Line><span className={`${serif} text-[#c4ff5a]`}>live.</span></Line>
              </h2>
            </div>

            {/* desktop: horizontal track */}
            <div className="relative mt-10 hidden min-[900px]:block">
              <div data-track className="flex w-max gap-6 pr-[8vw] pl-[5%]">
                {STEPS.map((s) => (
                  <div key={s.n} className="relative flex min-h-[min(46vh,440px)] w-[min(30vw,420px)] flex-col rounded-[28px] border border-white/10 bg-white/[0.04] p-8 backdrop-blur-sm">
                    <span className={`${anton} text-[clamp(4rem,7vw,7rem)] leading-none text-transparent [-webkit-text-stroke:1.5px_rgb(196_255_90/0.8)]`}>{s.n}</span>
                    <h3 className="mt-4 text-[clamp(1.6rem,2.4vw,2.2rem)] font-semibold tracking-[-0.03em]">{s.t}</h3>
                    <p className="mt-3 text-[16px] leading-relaxed text-white/65">{s.d}</p>
                    <div className="mt-auto pt-6">
                      <p className="inline-flex w-fit items-center gap-2 rounded-full bg-[#c4ff5a] px-4 py-2 text-[13px] font-semibold text-ink">
                        <Sparkle className="size-3" /> {s.get}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mx-[5%] mt-10 h-[3px] overflow-hidden rounded-full bg-white/10">
                <div data-prog className="h-full origin-left rounded-full bg-[#c4ff5a]" />
              </div>
            </div>

            {/* phones: vertical timeline */}
            <ol data-steps className="relative mt-12 space-y-10 px-[5%] pl-[calc(5%+34px)] min-[900px]:hidden">
              <span className="absolute top-2 bottom-2 left-[calc(5%+9px)] w-[2px] bg-white/10" />
              <span data-vline className="absolute top-2 bottom-2 left-[calc(5%+9px)] w-[2px] origin-top bg-[#c4ff5a]" />
              {STEPS.map((s) => (
                <li key={s.n} data-rv className="relative">
                  <span className="absolute top-1.5 -left-[30px] size-4 rounded-full border-[3px] border-[#0b0817] bg-[#c4ff5a]" />
                  <span className="font-mono text-[11px] tracking-[0.2em] text-[#c4ff5a]">STEP {s.n}</span>
                  <h3 className="mt-1 text-[26px] font-semibold tracking-[-0.03em]">{s.t}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-white/65">{s.d}</p>
                  <p className="mt-3 inline-block rounded-full bg-white/10 px-3.5 py-1.5 text-[12px] font-semibold text-[#c4ff5a]">{s.get}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ============================== STACK */}
        <section data-theme="dark" className="relative overflow-hidden bg-[#08070c] py-24 text-white md:py-32">
          <div className="px-[5%]">
            <Eyebrow n="03">The stack</Eyebrow>
            <h2 data-title className={`${anton} mt-4 text-[clamp(2.8rem,8vw,6.5rem)] leading-[0.92]`}>
              <Line>No hype.</Line>
              <Line><span className="text-white/35">Just tools that</span> <span className={`${serif} text-[#c4ff5a]`}>last.</span></Line>
            </h2>
          </div>
          <div className="mt-14 space-y-4 md:space-y-5" data-rv>
            <Marquee dur={40}>{ROW_A.map((t) => <TechTile key={t.name} t={t} />)}</Marquee>
            <Marquee dur={48} reverse>{ROW_B.map((t) => <TechTile key={t.name} t={t} />)}</Marquee>
          </div>
          <p data-rv className="mx-[5%] mt-12 max-w-[640px] text-[16px] leading-relaxed text-white/60">
            We pick the stack for your product, not the other way round: React or Next.js up front, Node.js or Python behind it, PostgreSQL or Firebase for data, and AWS, Netlify or Vercel to keep it online.
          </p>
        </section>

        {/* ============================== RECEIPTS */}
        <section id="receipts" data-theme="light" className="relative bg-paper px-[4%] py-24 md:py-32">
          <div className="mx-auto max-w-[1400px]">
            <Eyebrow n="04" tone="light">Receipts</Eyebrow>
            <h2 data-title className={`${anton} mt-4 text-[clamp(3rem,9vw,7.5rem)] leading-[0.9]`}>
              <Line>Built. Shipped.</Line>
              <Line><span className={`${serif} text-violet-700`}>Live right now.</span></Line>
            </h2>
            <div className="mt-14 grid gap-5 md:grid-cols-2 md:gap-6">
              {PROOF.map((p, i) => (
                <a
                  key={p.name}
                  data-rv
                  href={p.link}
                  target="_blank"
                  rel="noreferrer"
                  className="group relative flex min-h-[340px] flex-col overflow-hidden rounded-[28px] bg-ink p-7 text-white transition-transform duration-500 hover:-translate-y-1.5 md:p-9"
                >
                  <div className="absolute -top-24 -right-24 size-72 rounded-full opacity-30 blur-3xl transition-opacity duration-500 group-hover:opacity-60" style={{ background: p.color }} />
                  <div className="relative flex items-start justify-between gap-4 font-mono text-[11px] tracking-[0.18em] uppercase">
                    <span style={{ color: p.color }}>{String(i + 1).padStart(2, '0')} · {p.kind}</span>
                    <span className="flex shrink-0 items-center gap-1.5 whitespace-nowrap text-white/60 transition-colors group-hover:text-white">Visit live <Arrow className="size-3" /></span>
                  </div>
                  <h3 className={`${anton} relative mt-8 text-[clamp(2.2rem,4.4vw,3.8rem)] leading-[0.92]`}>{p.name}</h3>
                  <p className="relative mt-3 text-[18px] font-semibold" style={{ color: p.color }}>{p.hook}</p>
                  <p className="relative mt-3 max-w-[520px] text-[15px] leading-relaxed text-white/65">{p.what}</p>
                  <p className="relative mt-auto pt-8 font-mono text-[11px] tracking-[0.12em] text-white/45">{p.stack}</p>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* ============================== FAQ */}
        <section data-theme="light" className="bg-frame px-[4%] py-24 md:py-32">
          <div className="mx-auto grid max-w-[1400px] gap-12 lg:grid-cols-[0.8fr_1.2fr]">
            <div>
              <Eyebrow n="05" tone="light">Questions</Eyebrow>
              <h2 data-title className={`${anton} mt-4 text-[clamp(3rem,7vw,6rem)] leading-[0.9]`}>
                <Line>Asked a lot.</Line>
                <Line><span className={`${serif} text-violet-700`}>Answered here.</span></Line>
              </h2>
              <p data-rv className="mt-6 max-w-[400px] text-[16px] leading-relaxed text-ink/60">
                Still curious? Message us on <a href="https://wa.me/919962060337" target="_blank" rel="noreferrer" className="font-semibold text-ink underline decoration-violet-500 underline-offset-4">WhatsApp</a> — a real human replies.
              </p>
            </div>
            <div className="border-t border-ink/12">
              {FAQ.map((f, i) => <Faq key={f.q} q={f.q} a={f.a} i={i} />)}
            </div>
          </div>
        </section>

        {/* ============================== CTA */}
        <section data-sec="cta" data-theme="dark" className="relative overflow-hidden bg-[#150834] px-[5%] py-28 text-white md:py-40">
          <div data-blob className="pointer-events-none absolute top-1/2 left-1/2 -mt-[22vmax] -ml-[22vmax] size-[44vmax] rounded-full bg-[radial-gradient(closest-side,rgb(196_255_90/0.28),transparent)]" />
          <div className="sp-weave pointer-events-none absolute inset-0" />
          <div className="relative mx-auto max-w-[1400px]">
            <Eyebrow>Your move</Eyebrow>
            <h2 data-cta-big className={`${anton} mt-5 text-[clamp(3.6rem,13vw,12rem)] leading-[0.86]`}>
              <Line>Got a web</Line>
              <Line>idea?</Line>
              <Line><span className={`${serif} text-[#c4ff5a]`}>Let’s cook.</span></Line>
            </h2>
            <div data-rv className="mt-10 flex flex-wrap items-center gap-3">
              <a href="/lets-cook/" className="group inline-flex items-center gap-3 rounded-full bg-[#c4ff5a] py-2 pr-2 pl-7 text-[16px] font-semibold text-ink transition-transform hover:scale-[1.03]">
                Send the brief
                <span className="grid size-10 place-items-center rounded-full bg-ink text-[#c4ff5a] transition-transform duration-300 group-hover:rotate-45"><Arrow /></span>
              </a>
              <a href="https://wa.me/919962060337" target="_blank" rel="noreferrer" className="inline-flex items-center rounded-full border border-white/25 px-7 py-3.5 text-[16px] font-medium transition-colors hover:bg-white/10">
                WhatsApp +91 99620 60337
              </a>
            </div>

            <div className="sp-spin pointer-events-none absolute top-0 right-0 hidden size-[150px] lg:block" style={{ ['--t' as string]: '18s' } as CSSProperties}>
              <svg viewBox="0 0 120 120" className="h-full w-full" aria-hidden="true">
                <defs><path id="wa-badge" d="M60 60m-46 0a46 46 0 1 1 92 0a46 46 0 1 1-92 0" /></defs>
                <circle cx="60" cy="60" r="58" fill="#c4ff5a" />
                <text fill="#0b0b10" fontSize="9.5" fontFamily="var(--font-mono)" letterSpacing="1.5" fontWeight="700"><textPath href="#wa-badge">NEVER GIVE UP • SHIP IT • GROW IT •</textPath></text>
              </svg>
            </div>

            <div data-rv className="mt-20 border-t border-white/10 pt-8">
              <p className="font-mono text-[11px] tracking-[0.2em] text-white/45 uppercase">More from the crew</p>
              <ul className="mt-5 flex flex-wrap gap-2.5">
                {others.map((s) => (
                  <li key={s.slug}>
                    <a href={hrefOf(s)} className="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-2.5 text-[14px] text-white/85 transition-colors hover:border-[#c4ff5a] hover:text-[#c4ff5a]">
                      {s.label} <Arrow className="size-3" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      </main>
      {footer}
    </div>
  )
}
