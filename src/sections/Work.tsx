import { useRef, useState, type CSSProperties } from 'react'
import { gsap, useGSAP } from '../lib/gsap'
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

      const M = cards.length
      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: el,
          start: 'top top',
          end: () => `+=${window.innerHeight * (M - 1) * 0.95}`,
          pin: true,
          scrub: 0.8,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const i = Math.min(M - 1, Math.round(self.progress * (M - 1) - 0.15))
            if (i !== activeRef.current) {
              activeRef.current = i
              setActive(i)
            }
          },
        },
      })

      // start clean (dev StrictMode runs this twice — never inherit a stale px offset)
      gsap.set(cards, { clearProps: 'transform,opacity,visibility' })
      gsap.set(shades, { opacity: 0 })
      gsap.set(cards.slice(1), { y: 0, yPercent: 135 }) // fully below, even with the tilt
      for (let i = 1; i < M; i++) {
        const t = i - 1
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
    },
    { scope: root },
  )

  return (
    <section ref={root} id="our-work" aria-labelledby="work-title" className="relative -mt-[100svh] h-svh overflow-hidden bg-[#08070c] text-white">
      {/* deck */}
      <div className="absolute inset-x-3 top-[11svh] bottom-[9svh] md:inset-x-[3vw] md:top-[13svh] md:bottom-[9svh]">
        {/* ---------- intro ---------- */}
        <div data-card className="wk-card absolute inset-0 overflow-hidden rounded-[22px] bg-[#100c1a] will-change-transform md:rounded-[30px]">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(50%_60%_at_20%_80%,rgb(124_58_237/0.35),transparent_70%),radial-gradient(40%_50%_at_90%_10%,rgb(255_90_54/0.25),transparent_70%)]" />
          <div className="relative flex h-full flex-col justify-between p-6 md:p-12">
            <p className="font-mono text-[10px] tracking-[0.25em] text-white/50 uppercase md:text-[11px]">
              Selected work · {pad(N)} drops
            </p>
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
          const isTop = active === i + 1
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
                  <span className="inline-flex items-center gap-2 rounded-full border px-3 py-1 font-mono text-[10px] tracking-[0.18em] uppercase md:text-[11px]" style={{ borderColor: `${sk.fg}40` }}>
                    Drop {pad(i + 1)} · {p.kind}
                  </span>
                  <h3 id={`proj-${i}`} className="display mt-3 text-[clamp(2.6rem,9vw,8.5rem)] leading-[0.9] md:mt-5">
                    <span className="block overflow-hidden pb-[0.06em]">
                      <span data-name className="block">{p.name.split(' ')[0]}</span>
                    </span>
                    {(long || p.name.split(' ').length === 2) && (
                      <span className="block overflow-hidden pb-[0.08em]">
                        <span data-name className={`block ${long ? 'text-[0.36em] leading-tight tracking-[-0.015em]' : ''}`}>
                          {p.name.split(' ').slice(1).join(' ')}
                        </span>
                      </span>
                    )}
                  </h3>
                  <p className="mt-4 text-[clamp(1rem,1.9vw,1.85rem)] leading-[1.25]" style={{ fontFamily: '"Unbounded Variable", var(--font-sans)', fontWeight: 650, letterSpacing: '-0.035em' }}>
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
                        <span className="grid size-8 place-items-center rounded-full transition-transform duration-300 group-hover:rotate-45" style={{ background: sk.accent, color: sk.onAccent }}>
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

        {/* ---------- outro ---------- */}
        <div data-card className="wk-card absolute inset-0 overflow-hidden rounded-[22px] will-change-transform md:rounded-[30px]" style={{ background: 'linear-gradient(130deg,#ff5a36,#db2777 50%,#6d28d9)' }}>
          <div className="flex h-full flex-col items-start justify-center p-6 md:p-12">
            <p className="font-mono text-[11px] tracking-[0.25em] text-white/75 uppercase">Drop {pad(N + 1)} · loading…</p>
            <p className="display mt-4 text-[clamp(3rem,10vw,10rem)] text-white">
              Your idea
              <br />
              goes here.
            </p>
            <a href="#lets-cook" className="group mt-8 inline-flex items-center gap-3 rounded-full bg-white py-2 pr-2 pl-5 text-[15px] font-semibold text-ink">
              Let&apos;s cook
              <span className="grid size-9 place-items-center rounded-full bg-ink text-white transition-transform group-hover:translate-x-1">→</span>
            </a>
          </div>
          <div data-shade className="pointer-events-none absolute inset-0 bg-black opacity-0" />
        </div>
      </div>

    </section>
  )
}
