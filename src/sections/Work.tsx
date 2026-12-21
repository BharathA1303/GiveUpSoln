import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { gsap, ScrollTrigger, useGSAP } from '../lib/gsap'
import { ZIP_VH } from '../lib/zip'
import { bindNavTheme } from '../lib/navTheme'
import { Sparkle } from '../components/Sparkle'

type Project = {
  name: string
  kind: string
  hook: string
  desc: string
  wins: string[]
  stack: string
  color: string
  link?: string
}

/* Real projects — facts from each codebase / live site. */
const projects: Project[] = [
  {
    name: 'Notes Dock',
    kind: 'Student notes platform',
    hook: 'Notes that quiz you back.',
    desc: 'Every subject, unit and semester’s notes in one place — and one tap turns any PDF, slide deck or even a scanned page into a practice quiz. Exam prep, but on easy mode.',
    wins: ['AI-made quizzes', 'Reads scanned notes', 'Works like an app'],
    stack: 'Flask · Python · AWS S3 · OCR · PWA',
    color: '#fbbf24',
    link: 'https://notesdock.ddns.net',
  },
  {
    name: 'Hive',
    kind: 'Academic department OS',
    hook: 'Your whole department, finally in one place.',
    desc: 'Hive swaps the chaos of WhatsApp groups, spreadsheets and email threads for one live portal for HODs, faculty and students. Projects, classes, notes and announcements update in real time — and an AI coach tells students how placement-ready their resume actually is.',
    wins: ['3 roles, zero chaos', 'Real-time everything', 'AI that rates your resume (nicely)'],
    stack: 'React · Flask · PostgreSQL · Redis · Socket.IO · Docker',
    color: '#a78bfa',
    link: 'https://hive.ddns.net',
  },
  {
    name: 'Rani Thirumana Sevai Maiyam',
    kind: 'Matrimony platform',
    hook: 'Matchmaking, but make it digital.',
    desc: 'A trusted Tamil marriage centre, now online. Families register through a guided flow, horoscopes and birth stars do the matching, and the team reviews every profile before an introduction — on a site that installs like an app.',
    wins: ['Horoscope-first matching', 'Every profile human-reviewed', 'Installs like an app'],
    stack: 'React · Firebase · Cloudinary · PWA',
    color: '#ffd56b',
    link: 'https://raanimatrimony.netlify.app/',
  },
  {
    name: 'LockBox',
    kind: 'Offline password manager',
    hook: 'Your passwords. Your machine. Nobody else’s.',
    desc: 'An offline-first vault for Windows: passwords, API keys, SSH keys, 2FA codes and private files in one encrypted file that never touches the internet. No cloud to breach, no account to leak, no tracking — ever.',
    wins: ['AES-256 + Argon2id', '0 servers, 0 tracking', 'Flags breached passwords'],
    stack: 'Python · CustomTkinter · Argon2 · Windows',
    color: '#60a5fa',
  },
  {
    name: 'DV Dream Homes',
    kind: 'Real estate & construction',
    hook: 'Dream homes, now with a dream website.',
    desc: 'A Chennai home builder’s story, told the way it deserves — a cinematic scroll through their journey, completed and ongoing projects, and one-tap calls, visit bookings and a built-in chat assistant that turn browsers into buyers.',
    wins: ['Story-led scrolling', 'Book a site visit in a tap', 'Chat assistant built in'],
    stack: 'HTML · CSS · JavaScript · Netlify',
    color: '#f5c400',
    link: 'https://dvdreamshomes.netlify.app/',
  },
]

const pad = (n: number) => String(n).padStart(2, '0')

/** Each drop gets its own loud colourway: card / text / accent / highlight text */
const SKIN: Record<string, { bg: string; fg: string; accent: string; onAccent: string }> = {
  'Notes Dock': { bg: '#fbbf24', fg: '#1a1204', accent: '#1d4ed8', onAccent: '#ffffff' },
  Hive: { bg: '#6d28d9', fg: '#ffffff', accent: '#c4ff5a', onAccent: '#0b0b10' },
  'Rani Thirumana Sevai Maiyam': { bg: '#5a0715', fg: '#fff3d6', accent: '#ffd56b', onAccent: '#3b0a12' },
  LockBox: { bg: '#1d4ed8', fg: '#ffffff', accent: '#22c55e', onAccent: '#04210f' },
  'DV Dream Homes': { bg: '#f5c400', fg: '#0b0b10', accent: '#c8102e', onAccent: '#ffffff' },
}
const TILT = [-6, 4, -3]

/**
 * Selected Work — "Drop Deck". A pinned deck: each project card slams up over
 * the previous one (which shrinks back and dims), its wins pop on as
 * stickers, and a strip ticks along its top. Transform/opacity only; covered
 * cards stop rendering and only the top card's strip animates.
 */
export function Work() {
  const root = useRef<HTMLElement>(null)
  const [active, setActive] = useState(0) // deck index: 0 = intro, 1..N = projects, N+1 = outro
  const activeRef = useRef(0)
  const N = projects.length

  useGSAP(
    () => {
      const q = gsap.utils.selector(root)
      const el = root.current!
      const cards = q('[data-card]') as HTMLElement[]
      const shades = q('[data-shade]') as HTMLElement[]
      bindNavTheme(el, 'dark', 'dark')

      // Park under the manifesto early: the shifter (not pinned) is pulled up by
      // this section's height + the zip distance, so the zipper reveals the real deck.
      const shifter = el.parentElement!
      const fit = () => {
        shifter.style.marginTop = `${-(el.offsetHeight + window.innerHeight * ZIP_VH)}px`
      }
      fit()
      ScrollTrigger.addEventListener('refreshInit', fit)

      const M = cards.length
      const HOLD = 0.8 // the intro stays put for a beat before the first deal
      // hold still while the zipper opens over us (same scroll distance, in timeline units)
      const PRE = (ZIP_VH * (HOLD + M - 1 + 0.35)) / ((M - 1 + HOLD) * 0.95)
      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        // which card is "up" — read from the (scrub-smoothed) timeline itself
        onUpdate: () => {
          const i = gsap.utils.clamp(0, M - 1, Math.round(tl.time() - PRE - HOLD))
          if (i !== activeRef.current) {
            activeRef.current = i
            setActive(i)
          }
        },
        scrollTrigger: {
          trigger: el,
          start: 'top top',
          end: () => `+=${window.innerHeight * ((M - 1 + HOLD) * 0.95 + ZIP_VH)}`,
          pin: true,
          scrub: 0.8,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      })
      tl.to({}, { duration: PRE + HOLD }, 0)

      // start clean (dev StrictMode runs this twice — never inherit a stale px offset)
      gsap.set(cards, { clearProps: 'transform,opacity,visibility' })
      gsap.set(shades, { opacity: 0 })
      gsap.set(cards.slice(1), { y: 0, yPercent: 135 }) // fully below, even with the tilt
      for (let i = 1; i < M; i++) {
        const t = PRE + HOLD + i - 1
        const card = cards[i]
        const dir = i % 2 ? 1 : -1
        tl.fromTo(card, { y: 0, yPercent: 135, rotation: 6 * dir }, { y: 0, yPercent: 0, rotation: 0, duration: 1, ease: 'power2.out' }, t)
          .to(cards[i - 1], { scale: 0.9, y: 0, yPercent: -3, rotation: -2.5 * dir, duration: 1, ease: 'power1.inOut' }, t)
          .to(shades[i - 1], { opacity: 0.6, duration: 1 }, t)
        // cards two layers down are fully covered — stop rendering them
        if (i >= 2) tl.set(cards[i - 2], { autoAlpha: 0 }, t + 1)

        const name = card.querySelectorAll('[data-name]')
        if (name.length) tl.from(name, { yPercent: 105, duration: 0.45, ease: 'power3.out', stagger: 0.06 }, t + 0.4)
        const stickers = card.querySelectorAll<HTMLElement>('[data-sticker]')
        if (stickers.length)
          tl.fromTo(
            stickers,
            { scale: 0, rotation: (k: number) => TILT[k % 3] - 25 },
            { scale: 1, rotation: (k: number) => TILT[k % 3], duration: 0.4, ease: 'back.out(2.6)', stagger: 0.07 },
            t + 0.55,
          )
      }
      tl.to({}, { duration: 0.35 })
      return () => ScrollTrigger.removeEventListener('refreshInit', fit)
    },
    { scope: root },
  )

  return (
    <div className="relative">
      <section ref={root} id="our-work" aria-labelledby="work-title" className="relative h-svh overflow-hidden bg-[#08070c] text-white">
        {/* deck */}
        <div className="absolute inset-x-3 top-[11svh] bottom-[9svh] md:inset-x-[3vw] md:top-[13svh] md:bottom-[9svh]">
          {/* ---------- intro ---------- */}
          <div
            data-card
            className={`wk-card wk-intro absolute inset-0 overflow-hidden rounded-[22px] bg-[#100c1a] will-change-transform md:rounded-[30px] ${active <= 1 ? 'is-top' : ''}`}
          >
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(50%_60%_at_20%_80%,rgb(124_58_237/0.35),transparent_70%),radial-gradient(40%_50%_at_90%_10%,rgb(255_90_54/0.25),transparent_70%)]" />
            {/* live shuffling mini-deck */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-[9%] right-[6%] aspect-[3/4] w-[34%] max-w-[150px] md:top-1/2 md:right-[9%] md:w-[22%] md:max-w-[300px] md:-translate-y-1/2"
            >
              {projects.map((p, k) => {
                const sk = SKIN[p.name]
                return (
                  <div
                    key={p.name}
                    className="shuffle-card absolute inset-0 flex flex-col justify-between rounded-[14%_14%_14%_14%/10%_10%_10%_10%] p-[9%] shadow-[0_18px_40px_-18px_rgb(0_0_0/0.9)]"
                    style={{ background: sk.bg, color: sk.fg, animationDelay: `${-k * 2}s` }}
                  >
                    <div className="flex items-center justify-between font-mono text-[clamp(7px,0.75vw,11px)] font-bold tracking-[0.12em] opacity-75">
                      <span>DROP {pad(k + 1)}</span>
                      <Sparkle className="size-[1.2em]" />
                    </div>
                    <div>
                      <p className="display text-[clamp(1rem,2.3vw,2.3rem)] leading-[0.9]">{p.name.split(' ')[0]}</p>
                      <p
                        className="mt-[6%] rounded-[0.3em] px-[0.35em] py-[0.15em] text-[clamp(7px,0.8vw,12px)] leading-tight font-semibold"
                        style={{ background: sk.accent, color: sk.onAccent }}
                      >
                        {p.hook}
                      </p>
                    </div>
                  </div>
                )
              })}
              <span className="absolute -bottom-[14%] left-1/2 -translate-x-1/2 font-mono text-[9px] tracking-[0.25em] whitespace-nowrap text-white/45 uppercase md:text-[10px]">
                shuffling
                <span className="dots-loop" />
              </span>
            </div>

            <div className="relative flex h-full flex-col justify-between p-6 md:p-12">
              <p className="font-mono text-[10px] tracking-[0.25em] text-white/50 uppercase md:text-[11px]">Selected work · {pad(N)} drops</p>
              <div>
                <h2 id="work-title" className="display text-[clamp(3rem,10vw,10rem)]">
                  Shipped,
                  <br />
                  <span className="txt-grad">not shelved.</span>
                </h2>
                <p className="mt-5 max-w-[40ch] text-[14px] leading-[1.6] text-white/60 md:text-[16px]">
                  Real products, real users, zero dusty side projects. Keep scrolling — the deck deals itself.
                </p>
              </div>
              {/* the deck preview */}
              <div className="flex flex-wrap gap-2">
                {projects.map((p, i) => (
                  <span
                    key={p.name}
                    className="flex items-center gap-2 rounded-full px-3 py-1.5 text-[11px] font-semibold md:text-[12px]"
                    style={{ background: SKIN[p.name].bg, color: SKIN[p.name].fg, rotate: `${TILT[i % 3] / 2}deg` }}
                  >
                    <span className="font-mono opacity-60">{pad(i + 1)}</span>
                    {p.name.split(' ').slice(0, 2).join(' ')}
                  </span>
                ))}
              </div>
            </div>
            <div data-shade className="pointer-events-none absolute inset-0 bg-black opacity-0" />
          </div>

          {/* ---------- project cards ---------- */}
          {projects.map((p, i) => {
            const sk = SKIN[p.name]
            const long = p.name.split(' ').length > 2
            const isTop = active >= i && active <= i + 1 // incoming or on top
            return (
              <article
                key={p.name}
                data-card
                aria-labelledby={`proj-${i}`}
                className={`wk-card absolute inset-0 overflow-hidden rounded-[22px] will-change-transform md:rounded-[30px] ${isTop ? 'is-top' : ''}`}
                style={{ background: sk.bg, color: sk.fg, boxShadow: '0 -30px 60px -40px rgb(0 0 0 / 0.8)' } as CSSProperties}
              >
                {/* top strip */}
                <div className="border-b py-2 md:py-2.5" style={{ borderColor: `${sk.fg}26` }}>
                  <div className="mask-fade-x overflow-hidden">
                    <div className="animate-ticker wk-strip flex w-max gap-6 font-mono text-[10px] font-semibold tracking-[0.22em] whitespace-nowrap uppercase opacity-70 [animation-duration:28s] md:text-[11px]">
                      {Array.from({ length: 4 }).flatMap((_, r) =>
                        [p.kind, ...p.stack.split(' · ')].map((w, k) => (
                          <span key={`${r}-${k}`} className="flex items-center gap-6">
                            {w}
                            <Sparkle className="size-2.5" />
                          </span>
                        )),
                      )}
                    </div>
                  </div>
                </div>

                {/* giant outlined drop number */}
                <span
                  aria-hidden="true"
                  className="display pointer-events-none absolute -right-[2%] -bottom-[6%] text-[clamp(9rem,30vw,26rem)] leading-none text-transparent"
                  style={{ WebkitTextStroke: `2px ${sk.fg}33` }}
                >
                  {pad(i + 1)}
                </span>
                <span className="pointer-events-none absolute top-[14%] right-[5%]" style={{ color: sk.accent }}>
                  <Sparkle className="spin-slow size-8 md:size-12" />
                </span>

                <div className="relative grid h-[calc(100%-2.5rem)] content-center gap-5 p-5 md:grid-cols-[1.15fr_1fr] md:gap-12 md:p-12">
                  {/* left: identity */}
                  <div className="min-w-0">
                    <span
                      className="inline-flex items-center gap-2 rounded-full border px-3 py-1 font-mono text-[10px] tracking-[0.18em] uppercase md:text-[11px]"
                      style={{ borderColor: `${sk.fg}40` }}
                    >
                      Drop {pad(i + 1)} · {p.kind}
                    </span>
                    <h3 id={`proj-${i}`} className="display mt-3 text-[clamp(2.6rem,9vw,8.5rem)] leading-[0.9] md:mt-5">
                      <span className="block overflow-hidden pb-[0.06em]">
                        <span data-name className="block">
                          {p.name.split(' ')[0]}
                        </span>
                      </span>
                      {(long || p.name.split(' ').length === 2) && (
                        <span className="block overflow-hidden pb-[0.08em]">
                          <span data-name className={`block ${long ? 'text-[0.36em] leading-tight tracking-[-0.015em]' : ''}`}>
                            {p.name.split(' ').slice(1).join(' ')}
                          </span>
                        </span>
                      )}
                    </h3>
                    <p
                      className="mt-4 text-[clamp(1rem,1.9vw,1.85rem)] leading-[1.25]"
                      style={{ fontFamily: '"Unbounded Variable", var(--font-sans)', fontWeight: 650, letterSpacing: '-0.035em' }}
                    >
                      <span className="box-decoration-clone rounded-[0.2em] px-[0.35em] py-[0.05em]" style={{ background: sk.accent, color: sk.onAccent }}>
                        {p.hook}
                      </span>
                    </p>
                  </div>

                  {/* right: story + stickers */}
                  <div className="flex min-w-0 flex-col justify-center">
                    <p className="max-w-[46ch] text-[13px] leading-[1.6] opacity-85 md:text-[16px]">{p.desc}</p>

                    <div className="mt-5 flex flex-wrap gap-2.5 md:mt-7 md:gap-3">
                      {p.wins.map((w, k) => (
                        <span
                          key={w}
                          data-sticker
                          className="rounded-xl px-3.5 py-2 text-[13px] font-semibold shadow-[0_8px_18px_-10px_rgb(0_0_0/0.6)] md:text-[15px]"
                          style={
                            k === 0
                              ? { background: sk.accent, color: sk.onAccent }
                              : k === 1
                                ? { background: sk.fg, color: sk.bg }
                                : { border: `2px solid ${sk.fg}`, color: sk.fg }
                          }
                        >
                          {w}
                        </span>
                      ))}
                    </div>

                    <div className="mt-6 flex flex-wrap items-center gap-3 md:mt-9">
                      {p.link ? (
                        <a
                          href={p.link}
                          target="_blank"
                          rel="noreferrer"
                          className="group flex items-center gap-3 rounded-full py-2 pr-2 pl-5 text-[14px] font-semibold transition-transform hover:-translate-y-0.5"
                          style={{ background: sk.fg, color: sk.bg }}
                        >
                          See it live
                          <span
                            className="grid size-8 place-items-center rounded-full transition-transform duration-300 group-hover:rotate-45"
                            style={{ background: sk.accent, color: sk.onAccent }}
                          >
                            ↗
                          </span>
                        </a>
                      ) : (
                        <span className="rounded-full border-2 px-4 py-2 text-[13px] font-semibold" style={{ borderColor: sk.fg }}>
                          Runs 100% offline
                        </span>
                      )}
                      <span className="font-mono text-[10px] tracking-wider opacity-60 md:text-[11px]">{p.stack}</span>
                    </div>
                  </div>
                </div>
                <div data-shade className="pointer-events-none absolute inset-0 bg-black opacity-0" />
              </article>
            )
          })}

          {/* ---------- outro: your slot ---------- */}
          <div
            data-card
            className={`wk-card wk-outro absolute inset-0 overflow-hidden rounded-[22px] will-change-transform md:rounded-[30px] ${active >= N ? 'is-top' : ''}`}
            style={{ background: 'linear-gradient(130deg,#ff5a36,#db2777 50%,#6d28d9)' }}
          >
            <OutroSlot live={active >= N} />
            <div data-shade className="pointer-events-none absolute inset-0 bg-black opacity-0" />
          </div>
        </div>
      </section>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* Outro — "Drop 06 is yours"                                          */
/* ------------------------------------------------------------------ */

const IDEAS = ['a SaaS for gyms', 'an AI tutor that never sleeps', 'a 3D sneaker store', 'a fintech app for Gen Z', 'your wildest side quest']

function Tape({ text, className, reverse = false }: { text: string; className: string; reverse?: boolean }) {
  return (
    <div className={`pointer-events-none absolute left-[-10%] w-[120%] overflow-hidden py-2 md:py-2.5 ${className}`}>
      <div
        className="wk-tape flex w-max gap-6 font-mono text-[11px] font-bold tracking-[0.3em] whitespace-nowrap uppercase md:text-[13px]"
        style={{ animationDirection: reverse ? 'reverse' : 'normal' }}
      >
        {Array.from({ length: 12 }).map((_, k) => (
          <span key={k} className="flex items-center gap-6">
            {text}
            <Sparkle className="size-3" />
          </span>
        ))}
      </div>
    </div>
  )
}

/** Typewriter that only runs while the card is on top of the deck. */
function useTypedIdeas(live: boolean) {
  const [st, setSt] = useState({ idx: 0, len: 0, del: false })
  useEffect(() => {
    if (!live) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setSt({ idx: 0, len: IDEAS[0].length, del: false })
      return
    }
    const word = IDEAS[st.idx]
    const full = !st.del && st.len === word.length
    const id = window.setTimeout(
      () =>
        setSt((s) => {
          if (!s.del && s.len < IDEAS[s.idx].length) return { ...s, len: s.len + 1 }
          if (!s.del) return { ...s, del: true }
          if (s.len > 0) return { ...s, len: s.len - 1 }
          return { idx: (s.idx + 1) % IDEAS.length, len: 0, del: false }
        }),
      full ? 1600 : st.del ? 28 : 55,
    )
    return () => window.clearTimeout(id)
  }, [live, st])
  return IDEAS[st.idx].slice(0, st.len)
}

function OutroSlot({ live }: { live: boolean }) {
  const typed = useTypedIdeas(live)
  return (
    <div className="relative h-full">
      {/* crossing caution tapes */}
      <Tape text="Your idea ✦ goes here" className="top-[2.5%] -rotate-[3deg] bg-[#0b0b10] text-[#c4ff5a]" />
      <Tape text="Drop 06 ✦ now casting" reverse className="bottom-[2.5%] rotate-[2.5deg] bg-white text-[#0b0b10]" />

      <div className="relative grid h-full content-center gap-6 px-6 py-16 md:grid-cols-[1.1fr_1fr] md:items-center md:gap-10 md:px-12 md:py-20">
        {/* left: the pitch */}
        <div className="relative z-10">
          <p className="font-mono text-[11px] tracking-[0.25em] text-white/80 uppercase">Drop 06 · loading…</p>
          <p className="display mt-3 text-[clamp(2.6rem,7.5vw,7.5rem)] text-white max-md:[@media(max-height:760px)]:text-[2.3rem]">
            Your idea
            <br />
            goes here.
          </p>
          <svg
            viewBox="0 0 160 60"
            className="wk-arrow absolute top-[30%] right-[-8%] hidden h-14 w-40 overflow-visible text-white lg:block"
            fill="none"
            aria-hidden="true"
          >
            <path d="M4 40C40 6 96 4 140 26" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
            <path d="M126 14l16 12-18 6" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <p className="mt-4 max-w-[34ch] text-[14px] leading-[1.55] text-white/85 md:text-[16px] max-md:[@media(max-height:760px)]:hidden">
            Five drops shipped. The sixth one has your name on it — bring the idea, we&apos;ll cook the rest.
          </p>
          <a
            href="#lets-cook"
            className="group mt-6 inline-flex items-center gap-3 rounded-full bg-white py-2 pr-2 pl-5 text-[15px] font-semibold text-ink max-md:[@media(max-height:760px)]:mt-4"
          >
            Claim drop 06
            <span className="grid size-9 place-items-center rounded-full bg-ink text-white transition-transform group-hover:translate-x-1">→</span>
          </a>
        </div>

        {/* right: the empty slot, filling itself */}
        <div className="relative z-10 w-full max-w-[440px] md:justify-self-end">
          <div className="wk-slot relative rounded-[22px] border-2 border-dashed border-white/70 bg-white/10 p-5 md:p-7 max-md:[@media(max-height:760px)]:p-4">
            <div className="flex items-center justify-between">
              <span className="rounded-full border border-white/50 px-3 py-1 font-mono text-[10px] tracking-[0.18em] text-white uppercase">
                Drop 06 · your startup
              </span>
              <span className="wk-plus grid size-9 place-items-center rounded-full bg-white text-[20px] leading-none font-bold text-[#db2777]">+</span>
            </div>
            <p className="mt-5 font-mono text-[10px] tracking-[0.2em] text-white/70 uppercase md:mt-6 max-md:[@media(max-height:760px)]:mt-3">
              We could build…
            </p>
            <p
              className="mt-2 min-h-[2.4em] text-[clamp(1.25rem,2.3vw,2.1rem)] leading-[1.15] text-white"
              style={{ fontFamily: '"Unbounded Variable", var(--font-sans)', fontWeight: 650, letterSpacing: '-0.035em' }}
            >
              {typed}
              <span className="idea-caret" />
            </p>
            <div className="mt-5 flex flex-wrap gap-2 md:mt-6 max-md:[@media(max-height:760px)]:mt-3">
              {['Shipped in weeks', '0 hand-offs', 'Built to scale'].map((t, k) => (
                <span
                  key={t}
                  className="wk-pop rounded-xl px-3 py-1.5 text-[12px] font-semibold shadow-[0_8px_18px_-10px_rgb(0_0_0/0.6)] md:text-[13px]"
                  style={{
                    background: ['#c4ff5a', '#0b0b10', '#ffffff'][k],
                    color: ['#0b0b10', '#ffffff', '#db2777'][k],
                    rotate: `${TILT[k]}deg`,
                    animationDelay: `${k * 0.6}s`,
                  }}
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
