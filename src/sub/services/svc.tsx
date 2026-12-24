/* Shared pieces for the service deep-dive pages: motion setup, FAQ, proof cards,
   tech tiles, the closing CTA and a hook that pauses loops while off screen. */
import '@fontsource/anton/latin-400.css'
import { useEffect, useRef, useState, type ReactNode, type RefObject } from 'react'
import type { SimpleIcon } from 'simple-icons'
import { gsap, ScrollTrigger } from '../../lib/gsap'
import { setNavTheme, type NavTheme } from '../../lib/navTheme'
import { Arrow, Line } from '../kit'
import { SERVICES, hrefOf } from '../pages'

export const anton = "font-['Anton'] uppercase"
export const WA = 'https://wa.me/919962060337'

type Q = (s: string) => Element[]

/** Motion every service page shares: nav colour per section, reveals, masked titles. */
export function baseMotion(q: Q, start: NavTheme) {
  q('[data-theme]').forEach((el) => {
    const theme = (el as HTMLElement).dataset.theme as NavTheme
    ScrollTrigger.create({ trigger: el, start: 'top 48px', end: 'bottom 48px', onToggle: (s) => s.isActive && setNavTheme(theme) })
  })
  setNavTheme(start)

  ScrollTrigger.batch(q('[data-rv]'), {
    start: 'top 88%',
    once: true,
    onEnter: (els) => gsap.from(els, { y: 36, autoAlpha: 0, duration: 1, ease: 'expo.out', stagger: 0.07, overwrite: true }),
  })
  q('[data-title]').forEach((t) => {
    gsap.from(t.querySelectorAll('[data-line]'), {
      yPercent: 110, duration: 1.15, ease: 'expo.out', stagger: 0.1,
      scrollTrigger: { trigger: t, start: 'top 86%', once: true },
    })
  })
}

/** True while the element is on screen (and motion is allowed) — gate JS loops with it. */
export function useLive<T extends Element>(ref: RefObject<T | null>, threshold = 0.15) {
  const [live, setLive] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const io = new IntersectionObserver(([e]) => setLive(e.isIntersecting), { threshold })
    io.observe(el)
    return () => io.disconnect()
  }, [ref, threshold])
  return live
}

/** Small mono section label with a coloured tick. */
export function Tag({ n, children, color, className = '' }: { n?: string; children: ReactNode; color: string; className?: string }) {
  return (
    <p data-rv className={`flex items-center gap-2.5 font-mono text-[11px] tracking-[0.2em] uppercase opacity-70 ${className}`}>
      <span className="size-2 rotate-45" style={{ background: color }} />
      {n && <span>({n})</span>}
      {children}
    </p>
  )
}

export function Crumb({ label, color }: { label: string; color: string }) {
  return (
    <nav aria-label="Breadcrumb" className="font-mono text-[11px] tracking-[0.2em] uppercase opacity-60">
      <a href="/" className="hover:opacity-100">Home</a> <span className="mx-1.5">/</span>
      <a href="/services/" className="hover:opacity-100">Services</a> <span className="mx-1.5">/</span>
      <span style={{ color }} className="opacity-100">{label}</span>
    </nav>
  )
}

/* ------------------------------------------------------------------ tech tiles */

export type Tech = { icon?: SimpleIcon; text?: string; name: string; color?: string }

export function TechTile({ t, dark = true }: { t: Tech; dark?: boolean }) {
  const fill = t.color === '#ffffff' && !dark ? '#0b0b10' : t.color
  return (
    <span className={`mx-2 flex items-center gap-3 rounded-2xl border px-5 py-4 md:mx-2.5 md:px-6 md:py-5 ${dark ? 'border-white/10 bg-white/[0.04]' : 'border-ink/10 bg-white'}`}>
      {t.icon ? (
        <svg viewBox="0 0 24 24" className="size-6 md:size-7" fill={fill} aria-hidden="true"><path d={t.icon.path} /></svg>
      ) : (
        <span className="text-[15px] font-bold md:text-[17px]" style={{ color: fill }}>{t.text}</span>
      )}
      <span className={`text-[15px] font-medium whitespace-nowrap md:text-[17px] ${dark ? 'text-white/85' : 'text-ink/85'}`}>{t.name}</span>
    </span>
  )
}

/* ------------------------------------------------------------------ proof */

export type Proof = { name: string; kind: string; angle: string; stack: string; color: string; link?: string }

export const PROJECTS = {
  hive: { name: 'Hive', kind: 'Academic department OS', stack: 'React · Flask · PostgreSQL · Redis · Socket.IO · Docker', color: '#a78bfa', link: 'https://hive.ddns.net' },
  notes: { name: 'Notes Dock', kind: 'Student notes PWA', stack: 'Flask · Python · AWS S3 · OCR · PWA', color: '#fbbf24', link: 'https://notesdock.ddns.net' },
  rani: { name: 'Rani Thirumana Sevai Maiyam', kind: 'Matrimony platform', stack: 'React · Firebase · Cloudinary · PWA', color: '#ffd56b', link: 'https://raanimatrimony.netlify.app/' },
  dv: { name: 'DV Dream Homes', kind: 'Real estate website', stack: 'HTML · CSS · JavaScript · Netlify', color: '#f5c400', link: 'https://dvdreamshomes.netlify.app/' },
  lock: { name: 'LockBox', kind: 'Offline password manager', stack: 'Python · CustomTkinter · Argon2 · Windows', color: '#60a5fa' },
} as const

export function ProofGrid({ items, dark = false }: { items: Proof[]; dark?: boolean }) {
  return (
    <div className="mt-12 grid gap-4 md:mt-16 md:grid-cols-3 md:gap-5">
      {items.map((p, i) => {
        const Tagn = p.link ? 'a' : 'div'
        return (
          <Tagn
            key={p.name}
            data-rv
            {...(p.link ? { href: p.link, target: '_blank', rel: 'noreferrer' } : {})}
            className={`group relative flex min-h-[300px] flex-col overflow-hidden rounded-[26px] p-7 transition-transform duration-500 md:p-8 ${p.link ? 'hover:-translate-y-1.5' : ''} ${dark ? 'border border-white/10 bg-white/[0.04] text-white' : 'bg-ink text-white'}`}
          >
            <span className="absolute -top-20 -right-20 size-60 rounded-full opacity-25 transition-opacity duration-500 group-hover:opacity-50" style={{ background: `radial-gradient(closest-side, ${p.color}, transparent)` }} />
            <div className="relative flex items-start justify-between gap-3 font-mono text-[10.5px] tracking-[0.16em] uppercase">
              <span style={{ color: p.color }}>{String(i + 1).padStart(2, '0')} · {p.kind}</span>
              {p.link && <span className="flex shrink-0 items-center gap-1.5 text-white/55 transition-colors group-hover:text-white">Live <Arrow className="size-3" /></span>}
            </div>
            <h3 className={`${anton} relative mt-7 text-[clamp(2rem,3.4vw,3rem)] leading-[0.92]`}>{p.name}</h3>
            <p className="relative mt-4 text-[15px] leading-relaxed text-white/70">{p.angle}</p>
            <p className="relative mt-auto pt-7 font-mono text-[10.5px] tracking-[0.1em] text-white/40">{p.stack}</p>
          </Tagn>
        )
      })}
    </div>
  )
}

/* ------------------------------------------------------------------ FAQ */

export type QA = { q: string; a: string }

function FaqItem({ q, a, i, accent, dark }: QA & { i: number; accent: string; dark: boolean }) {
  const [open, setOpen] = useState(i === 0)
  return (
    <div data-rv className={`border-b ${dark ? 'border-white/12' : 'border-ink/12'}`}>
      <h3>
        <button type="button" aria-expanded={open} onClick={() => setOpen((o) => !o)} className="group flex w-full items-center gap-4 py-6 text-left md:py-7">
          <span className="font-mono text-[11px] opacity-40">{String(i + 1).padStart(2, '0')}</span>
          <span className="flex-1 text-[clamp(1.1rem,2.1vw,1.6rem)] leading-tight font-semibold tracking-[-0.03em]">{q}</span>
          <span
            className={`grid size-10 shrink-0 place-items-center rounded-full border transition-all duration-500 ${dark ? 'border-white/20' : 'border-ink/15'} ${open ? 'rotate-45' : ''}`}
            style={open ? { background: accent, borderColor: accent, color: '#0b0b10' } : undefined}
          >
            <svg viewBox="0 0 16 16" className="size-4" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M8 3v10M3 8h10" strokeLinecap="round" /></svg>
          </span>
        </button>
      </h3>
      <div className="sp-acc" data-open={open}>
        <div><p className="max-w-[68ch] pb-7 pl-9 text-[15px] leading-relaxed opacity-70 md:text-[17px]">{a}</p></div>
      </div>
    </div>
  )
}

export function FaqSection({ faq, n, accent, dark = false, bg, title }: { faq: QA[]; n: string; accent: string; dark?: boolean; bg: string; title: [string, string] }) {
  return (
    <section data-theme={dark ? 'dark' : 'light'} className={`px-[5%] py-24 md:py-32 ${dark ? 'text-white' : 'text-ink'}`} style={{ background: bg }}>
      <div className="mx-auto grid max-w-[1400px] gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <Tag n={n} color={accent}>Questions</Tag>
          <h2 data-title className={`${anton} mt-4 text-[clamp(2.8rem,6.5vw,5.6rem)] leading-[0.9]`}>
            <Line>{title[0]}</Line>
            <Line><span style={{ color: dark ? accent : undefined }} className={dark ? '' : 'opacity-40'}>{title[1]}</span></Line>
          </h2>
          <p data-rv className="mt-6 max-w-[380px] text-[16px] leading-relaxed opacity-65">
            Still curious? Message us on{' '}
            <a href={WA} target="_blank" rel="noreferrer" className="font-semibold underline underline-offset-4" style={{ textDecorationColor: accent }}>WhatsApp</a>. A real person replies.
          </p>
        </div>
        <div className={`border-t ${dark ? 'border-white/12' : 'border-ink/12'}`}>
          {faq.map((f, i) => <FaqItem key={f.q} {...f} i={i} accent={accent} dark={dark} />)}
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ CTA */

export function CtaSection({ slug, lines, accent, bg, ink = '#0b0b10', children }: { slug: string; lines: [string, string, string]; accent: string; bg: string; ink?: string; children?: ReactNode }) {
  const others = SERVICES.filter((s) => s.slug !== slug)
  const ref = useRef<HTMLElement>(null)
  return (
    <section ref={ref} data-sec="cta" data-theme="dark" className="relative overflow-hidden px-[5%] py-28 text-white md:py-40" style={{ background: bg }}>
      {children}
      <div className="relative mx-auto max-w-[1400px]">
        <Tag color={accent}>Your move</Tag>
        <h2 data-title className={`${anton} mt-5 text-[clamp(3.4rem,12vw,11rem)] leading-[0.86]`}>
          <Line>{lines[0]}</Line>
          <Line>{lines[1]}</Line>
          <Line><span style={{ color: accent }}>{lines[2]}</span></Line>
        </h2>
        <div data-rv className="mt-10 flex flex-wrap items-center gap-3">
          <a href="/lets-cook/" className="group inline-flex items-center gap-3 rounded-full py-2 pr-2 pl-7 text-[16px] font-semibold transition-transform hover:scale-[1.03]" style={{ background: accent, color: ink }}>
            Send the brief
            <span className="grid size-10 place-items-center rounded-full transition-transform duration-300 group-hover:rotate-45" style={{ background: ink, color: accent }}><Arrow /></span>
          </a>
          <a href={WA} target="_blank" rel="noreferrer" className="inline-flex items-center rounded-full border border-white/25 px-7 py-3.5 text-[16px] font-medium transition-colors hover:bg-white/10">
            WhatsApp +91 99620 60337
          </a>
        </div>
        <div data-rv className="mt-20 border-t border-white/10 pt-8">
          <p className="font-mono text-[11px] tracking-[0.2em] text-white/45 uppercase">More from the crew</p>
          <ul className="mt-5 flex flex-wrap gap-2.5">
            {others.map((s) => (
              <li key={s.slug}>
                <a href={hrefOf(s)} className="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-2.5 text-[14px] text-white/85 transition-colors hover:text-white" style={{ ['--a' as string]: accent }}>
                  {s.label} <Arrow className="size-3" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

/** Primary + secondary hero buttons. */
export function HeroButtons({ label, accent, ink, secondary, onDark = false }: { label: string; accent: string; ink: string; secondary: { label: string; href: string }; onDark?: boolean }) {
  return (
    <div className="mt-8 flex flex-wrap gap-3">
      <a href="/lets-cook/" className="group inline-flex items-center gap-3 rounded-full py-2 pr-2 pl-6 text-[15px] font-semibold transition-transform hover:scale-[1.03]" style={{ background: accent, color: ink }}>
        {label}
        <span className="grid size-9 place-items-center rounded-full transition-transform duration-300 group-hover:rotate-45" style={{ background: ink, color: accent }}><Arrow /></span>
      </a>
      <a href={secondary.href} className={`inline-flex items-center rounded-full border px-6 py-3 text-[15px] font-medium transition-colors ${onDark ? 'border-white/25 hover:bg-white/10' : 'border-current/25 hover:bg-black/5'}`}>
        {secondary.label}
      </a>
    </div>
  )
}

/** Run once ScrollTrigger is set up on a page with pins: re-measure in page order. */
export function settle() {
  ScrollTrigger.sort()
  ScrollTrigger.refresh()
}
