import { useRef, useState } from 'react'
import { gsap, useGSAP } from '../lib/gsap'
import { bindNavTheme } from '../lib/navTheme'
import { Sparkle } from '../components/Sparkle'

type Project = {
  name: string
  kind: string
  year: string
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
    name: 'Hive',
    kind: 'Academic department OS',
    year: '2026',
    hook: 'Your whole department, finally in one place.',
    desc: 'Hive swaps the chaos of WhatsApp groups, spreadsheets and email threads for one live portal for HODs, faculty and students. Projects, classes, notes and announcements update in real time — and an AI coach tells students how placement-ready their resume actually is.',
    wins: ['3 roles, zero chaos', 'Real-time everything', 'AI that rates your resume (nicely)'],
    stack: 'React · Flask · PostgreSQL · Redis · Socket.IO · Docker',
    color: '#a78bfa',
    link: 'https://hive.ddns.net',
  },
  {
    name: 'CredX',
    kind: 'Credential trust platform',
    year: '2026',
    hook: 'Fake certificates? Not on our watch.',
    desc: 'CredX lets verified institutions issue credentials that simply can’t be faked — every one is fingerprinted, tamper-evident and checkable in seconds. Built as three separate services, so identity, registry and platform never share a single point of failure.',
    wins: ['Zero plaintext, ever', '3 locked-down services', 'MFA on every door'],
    stack: 'FastAPI · React · PostgreSQL · AES-256-GCM',
    color: '#b56bff',
  },
  {
    name: 'Rani Thirumana Sevai Maiyam',
    kind: 'Matrimony platform',
    year: 'Live',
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
    year: '2026',
    hook: 'Your passwords. Your machine. Nobody else’s.',
    desc: 'An offline-first vault for Windows: passwords, API keys, SSH keys, 2FA codes and private files in one encrypted file that never touches the internet. No cloud to breach, no account to leak, no tracking — ever.',
    wins: ['AES-256 + Argon2id', '0 servers, 0 tracking', 'Flags breached passwords'],
    stack: 'Python · CustomTkinter · Argon2 · Windows',
    color: '#60a5fa',
  },
  {
    name: 'Notes Dock',
    kind: 'Student notes platform',
    year: '2025',
    hook: 'Notes that quiz you back.',
    desc: 'Every subject, unit and semester’s notes in one place — and one tap turns any PDF, slide deck or even a scanned page into a practice quiz. Exam prep, but on easy mode.',
    wins: ['AI-made quizzes', 'Reads scanned notes', 'Works like an app'],
    stack: 'Flask · Python · AWS S3 · OCR · PWA',
    color: '#fbbf24',
    link: 'https://notesdock.ddns.net',
  },
]

const pad = (n: number) => String(n).padStart(2, '0')

/**
 * Selected Work — pinned horizontal editorial reel. Each project slides in
 * with its own type reveal (name rises, hook wipes in, wins stagger), a
 * giant watermark drifts behind it, and the HUD tracks where you are.
 */
export function Work() {
  const root = useRef<HTMLElement>(null)
  const [active, setActive] = useState(-1)
  const activeRef = useRef(-1)

  useGSAP(
    () => {
      const q = gsap.utils.selector(root)
      const el = root.current!
      const track = q('[data-track]')[0] as HTMLElement
      const panels = q('[data-panel]') as HTMLElement[]
      const bar = q('[data-bar]')[0] as HTMLElement
      bindNavTheme(el, 'dark', 'dark')

      const distance = () => Math.max(0, track.scrollWidth - window.innerWidth)

      const syncActive = () => {
        const mid = window.innerWidth / 2 - Number(gsap.getProperty(track, 'x'))
        let i = -1
        panels.forEach((pn, k) => {
          if (mid >= pn.offsetLeft && mid < pn.offsetLeft + pn.offsetWidth) i = k - 1
        })
        const idx = i >= 0 && i < projects.length ? i : -1
        if (idx !== activeRef.current) {
          activeRef.current = idx
          setActive(idx)
        }
      }

      const reel = gsap.to(track, {
        x: () => -distance(),
        ease: 'none',
        onUpdate: syncActive,
        scrollTrigger: {
          trigger: el,
          start: 'top top',
          end: () => `+=${distance()}`,
          pin: true,
          scrub: 1,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => gsap.set(bar, { scaleX: self.progress }),
        },
      })

      // per-panel entrances, driven by the horizontal reel
      panels.forEach((p) => {
        const st = { trigger: p, containerAnimation: reel, start: 'left 72%', toggleActions: 'play none none reverse' }
        gsap
          .timeline({ scrollTrigger: st, defaults: { ease: 'expo.out' } })
          .from(p.querySelectorAll('[data-rise]'), { yPercent: 110, duration: 1.1, stagger: 0.08 })
          .fromTo(p.querySelectorAll('[data-wipe]'), { clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0% 0 0)', duration: 1.1, ease: 'power3.inOut' }, 0.2)
          .from(p.querySelectorAll('[data-fade]'), { y: 24, autoAlpha: 0, duration: 0.9, stagger: 0.07 }, 0.35)
          .from(p.querySelectorAll('[data-win]'), { x: 40, autoAlpha: 0, duration: 0.8, stagger: 0.08 }, 0.5)

        // watermark drifts against the reel
        const mark = p.querySelector('[data-mark]')
        if (mark)
          gsap.fromTo(mark, { xPercent: 12 }, { xPercent: -12, ease: 'none', scrollTrigger: { trigger: p, containerAnimation: reel, start: 'left right', end: 'right left', scrub: true } })
        // divider sparkle spins as it passes
        const spark = p.querySelector('[data-spark]')
        if (spark)
          gsap.fromTo(spark, { rotation: -180 }, { rotation: 180, ease: 'none', scrollTrigger: { trigger: p, containerAnimation: reel, start: 'left right', end: 'right left', scrub: true } })
      })
    },
    { scope: root },
  )

  return (
    <section ref={root} id="our-work" aria-labelledby="work-title" className="relative -mt-[100svh] h-svh overflow-hidden bg-[#08070c] text-white">
      <div data-track className="flex h-full w-max will-change-transform">
        {/* ---------- intro ---------- */}
        <div data-panel className="relative flex h-full w-screen shrink-0 items-center px-[6vw] md:w-[70vw] md:px-[5vw]">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(45%_50%_at_30%_55%,rgb(124_58_237/0.28),transparent_70%)]" />
          <div className="relative">
            <p data-fade className="font-mono text-[11px] tracking-[0.25em] text-white/45 uppercase">
              Selected work · {pad(projects.length)} drops
            </p>
            <h2 id="work-title" className="display mt-5 text-[clamp(3.2rem,9vw,9.5rem)]">
              <span className="block overflow-hidden pb-[0.06em]">
                <span data-rise className="block">Shipped,</span>
              </span>
              <span className="block overflow-hidden pb-[0.1em]">
                <span data-rise className="txt-grad block w-fit">not shelved.</span>
              </span>
            </h2>
            <p data-fade className="mt-6 max-w-[38ch] text-[15px] leading-[1.6] text-white/60">
              Real products, real users, zero dusty side projects. Scroll — each one has a story.
            </p>
            <p data-fade className="mt-8 flex items-center gap-3 font-mono text-[11px] tracking-[0.2em] text-white/40 uppercase">
              keep scrolling <span className="inline-block h-px w-16 bg-white/30" /> →
            </p>
          </div>
        </div>

        {/* ---------- projects ---------- */}
        {projects.map((p, i) => (
          <article
            key={p.name}
            data-panel
            aria-labelledby={`proj-${i}`}
            className="relative flex h-full w-screen shrink-0 items-center overflow-hidden px-[6vw] pt-[18svh] pb-[12svh] md:px-[6vw] md:pt-[14svh] md:pb-[10svh]"
          >
            {/* glow + watermark */}
            <div className="pointer-events-none absolute inset-0" style={{ background: `radial-gradient(50% 55% at 28% 55%, ${p.color}2e, transparent 70%)` }} />
            <span
              data-mark
              aria-hidden="true"
              className="display pointer-events-none absolute top-1/2 left-0 -translate-y-1/2 text-[24vw] leading-none whitespace-nowrap text-transparent [-webkit-text-stroke:1px_rgb(255_255_255/0.06)]"
            >
              {p.name.split(' ')[0]}
            </span>

            {/* divider into this panel */}
            <div className="pointer-events-none absolute inset-y-[12%] left-0 hidden w-px bg-gradient-to-b from-transparent via-white/15 to-transparent md:block">
              <span data-spark className="absolute top-1/2 left-1/2 -translate-1/2" style={{ color: p.color }}>
                <Sparkle className="size-5" />
              </span>
            </div>

            <div className="relative grid w-full gap-8 md:grid-cols-[1.1fr_1fr] md:gap-16">
              {/* left: identity */}
              <div className="flex flex-col justify-center">
                <div data-fade className="flex items-center gap-3 font-mono text-[11px] tracking-[0.2em] uppercase">
                  <span style={{ color: p.color }}>{pad(i + 1)}</span>
                  <span className="h-px w-10 bg-white/25" />
                  <span className="text-white/50">{p.kind}</span>
                  <span className="text-white/30">· {p.year}</span>
                </div>
                <h3 id={`proj-${i}`} className="display mt-4 text-[clamp(2.8rem,7vw,7.5rem)] leading-[0.92]">
                  {p.name.split(' ').length > 2 ? (
                    <>
                      <span className="block overflow-hidden pb-[0.06em]">
                        <span data-rise className="block">{p.name.split(' ')[0]}</span>
                      </span>
                      <span className="block overflow-hidden pb-[0.08em]">
                        <span data-rise className="block text-[0.42em] leading-tight tracking-[-0.02em] text-white/75">
                          {p.name.split(' ').slice(1).join(' ')}
                        </span>
                      </span>
                    </>
                  ) : (
                    <span className="block overflow-hidden pb-[0.08em]">
                      <span data-rise className="block">{p.name}</span>
                    </span>
                  )}
                </h3>
                <p
                  data-wipe
                  className="mt-5 max-w-[18ch] text-[clamp(1.6rem,2.8vw,2.9rem)] leading-[1.05] tracking-[-0.01em]"
                  style={{ color: p.color, fontFamily: '"Instrument Serif", Georgia, serif', fontStyle: 'italic' }}
                >
                  “{p.hook}”
                </p>
              </div>

              {/* right: story */}
              <div className="flex flex-col justify-center">
                <p data-fade className="max-w-[48ch] text-[14px] leading-[1.7] text-white/70 md:text-[16px]">
                  {p.desc}
                </p>

                <ul className="mt-7 border-t border-white/10">
                  {p.wins.map((w, k) => (
                    <li key={w} data-win className="flex items-center gap-4 border-b border-white/10 py-3.5">
                      <span className="font-mono text-[11px] text-white/35">{pad(k + 1)}</span>
                      <span className="text-[clamp(1rem,1.5vw,1.35rem)] font-medium tracking-[-0.01em]">{w}</span>
                      <span className="ml-auto size-1.5 rounded-full" style={{ background: p.color }} />
                    </li>
                  ))}
                </ul>

                <div data-fade className="mt-7 flex flex-wrap items-center justify-between gap-4">
                  <p className="font-mono text-[11px] tracking-wider text-white/45">{p.stack}</p>
                  {p.link ? (
                    <a
                      href={p.link}
                      target="_blank"
                      rel="noreferrer"
                      className="group flex items-center gap-2.5 rounded-full bg-white py-2 pr-2 pl-5 text-[13px] font-semibold text-ink transition-transform hover:-translate-y-0.5"
                    >
                      See it live
                      <span className="grid size-7 place-items-center rounded-full text-ink transition-transform duration-300 group-hover:rotate-45" style={{ background: p.color }}>
                        ↗
                      </span>
                    </a>
                  ) : (
                    <span className="rounded-full border border-white/15 px-4 py-2 font-mono text-[10px] tracking-[0.18em] text-white/55 uppercase">
                      Private build · demo on request
                    </span>
                  )}
                </div>
              </div>
            </div>
          </article>
        ))}

        {/* ---------- outro ---------- */}
        <div data-panel className="relative flex h-full w-screen shrink-0 items-center px-[6vw] md:w-[70vw]">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(45%_50%_at_40%_55%,rgb(255_90_54/0.22),transparent_70%)]" />
          <div className="relative">
            <p data-fade className="font-mono text-[11px] tracking-[0.25em] text-white/45 uppercase">
              {pad(projects.length + 1)} · loading…
            </p>
            <p className="display mt-5 text-[clamp(3rem,8vw,8.5rem)]">
              <span className="block overflow-hidden pb-[0.06em]">
                <span data-rise className="block">Your idea</span>
              </span>
              <span className="block overflow-hidden pb-[0.1em]">
                <span data-rise className="txt-grad block w-fit">goes here.</span>
              </span>
            </p>
            <a
              data-fade
              href="#lets-cook"
              className="group mt-8 inline-flex items-center gap-2.5 rounded-full bg-white py-2 pr-2 pl-5 text-[14px] font-semibold text-ink"
            >
              Let&apos;s cook
              <span className="grid size-8 place-items-center rounded-full bg-[#ff5a36] text-white transition-transform group-hover:translate-x-1">→</span>
            </a>
          </div>
        </div>
      </div>

      {/* ---------- HUD ---------- */}
      <div className="pointer-events-none absolute inset-x-[5%] bottom-[4%] z-10 md:inset-x-[3.5%]">
        <div className="hidden justify-between gap-4 md:flex">
          {projects.map((p, i) => (
            <span
              key={p.name}
              className="flex items-center gap-2 font-mono text-[11px] tracking-wider whitespace-nowrap transition-colors duration-500"
              style={{ color: i === active ? '#fff' : 'rgb(255 255 255 / 0.28)' }}
            >
              <span className="size-1.5 rounded-full transition-colors duration-500" style={{ background: i === active ? p.color : 'transparent' }} />
              {pad(i + 1)} {p.name.split(' ')[0]}
            </span>
          ))}
        </div>
        <div className="mt-2.5 h-px overflow-hidden bg-white/10">
          <div data-bar className="h-full origin-left scale-x-0 bg-[linear-gradient(90deg,#a78bfa,#f472b6,#fbbf24)]" />
        </div>
      </div>
    </section>
  )
}
