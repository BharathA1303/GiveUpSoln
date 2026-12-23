import { useRef } from 'react'
import { gsap, useGSAP } from '../lib/gsap'
import { bindNavTheme } from '../lib/navTheme'
import { scroller } from '../lib/useSmoothScroll'
import { Sparkle } from '../components/Sparkle'
import { go } from '../components/Navbar'
import { SERVICES, hrefOf } from '../sub/pages'

type FootLink = { label: string; href: string; external?: boolean }

/** Real profile links only — add LinkedIn, X, GitHub here as they go live. */
const SOCIAL: FootLink[] = [{ label: 'Instagram', href: 'https://www.instagram.com/giveupsolutions/', external: true }]

const columns: { title: string; links: FootLink[] }[] = [
  {
    title: 'Services',
    links: [
      ...SERVICES.map((p) => ({ label: p.label, href: hrefOf(p) })),
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'What we do', href: '/services/' },
      { label: 'Our work', href: '/work/' },
      { label: "Who's behind", href: '/team/' },
      { label: 'Start a project', href: '#lets-cook' },
      { label: 'Careers', href: 'mailto:devbharath2513@gmail.com?subject=Careers%20at%20GiveUp%20Solutions', external: true },
    ],
  },
  { title: 'Connect', links: SOCIAL },
]

const WORD = ['G', 'i', 'v', 'e', 'U', 'p']

/**
 * Footer — a giant, living "GiveUp" wordmark. Letters rise in on reveal,
 * then thicken and lift toward the cursor (variable-font weight axis).
 * "Up" is set in the brand gradient and floats like it means it.
 */
export function Footer({ onHome = true }: { onHome?: boolean }) {
  const root = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const q = gsap.utils.selector(root)
      const el = root.current!
      bindNavTheme(el, 'light', 'dark')

      const letters = q('[data-letter]') as HTMLElement[]

      gsap.from(letters, {
        yPercent: 110,
        duration: 1.4,
        ease: 'expo.out',
        stagger: 0.06,
        scrollTrigger: { trigger: q('[data-mark]')[0], start: 'top 92%', toggleActions: 'play none none reverse' },
      })
      gsap.from(q('[data-foot-in]'), {
        y: 24,
        autoAlpha: 0,
        duration: 1.1,
        ease: 'expo.out',
        stagger: 0.08,
        scrollTrigger: { trigger: el, start: 'top 75%', toggleActions: 'play none none reverse' },
      })

      // Cursor-reactive weight + lift (desktop pointers only)
      if (window.matchMedia('(hover: hover) and (prefers-reduced-motion: no-preference)').matches) {
        const mark = q('[data-mark]')[0] as HTMLElement
        const setters = letters.map((l) => {
          const s = { w: 560, y: 0 }
          const apply = () => {
            l.style.fontVariationSettings = `'wght' ${s.w.toFixed(0)}`
            gsap.set(l, { y: s.y }) // px; composes with the reveal's yPercent
          }
          return {
            el: l,
            w: gsap.quickTo(s, 'w', { duration: 0.6, ease: 'power3.out', onUpdate: apply }),
            y: gsap.quickTo(s, 'y', { duration: 0.6, ease: 'power3.out', onUpdate: apply }),
          }
        })
        const move = (e: PointerEvent) => {
          setters.forEach((s) => {
            const r = s.el.getBoundingClientRect()
            const d = Math.hypot(e.clientX - (r.left + r.width / 2), e.clientY - (r.top + r.height / 2))
            const f = Math.max(0, 1 - d / (window.innerWidth * 0.22))
            s.w(560 + f * 340)
            s.y(-f * 18)
          })
        }
        const leave = () => setters.forEach((s) => (s.w(560), s.y(0)))
        mark.addEventListener('pointermove', move)
        mark.addEventListener('pointerleave', leave)
        return () => {
          mark.removeEventListener('pointermove', move)
          mark.removeEventListener('pointerleave', leave)
        }
      }
    },
    { scope: root },
  )

  const toTop = () => {
    if (scroller.lenis) scroller.lenis.scrollTo(0, { duration: 2 })
    else window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer ref={root} className="relative overflow-hidden bg-frame text-ink">
      <div className="px-[5%] pt-20 md:px-[3.5%] md:pt-28">
        {/* top: pun CTA + columns */}
        <div className="grid gap-12 md:grid-cols-[1.1fr_1fr] md:gap-8">
          <div>
            <span data-foot-in className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.2em] text-ink/45 uppercase">
              <Sparkle className="size-3 text-violet-600" /> Got an idea?
            </span>
            <p data-foot-in className="display mt-4 text-[clamp(2.2rem,4.4vw,4.4rem)] leading-[0.98]">
              Don&apos;t give up on it.
              <br />
              <span className="txt-grad">Give it to us.</span>
            </p>
            <a
              data-foot-in
              href="mailto:devbharath2513@gmail.com"
              className="group mt-8 inline-flex items-center gap-3 rounded-full border border-ink/10 bg-white/70 py-2 pr-2 pl-5 text-[15px] font-medium shadow-[0_10px_30px_-18px_rgba(0,0,0,0.4)] transition-colors hover:bg-white"
            >
              devbharath2513@gmail.com
              <span className="grid size-9 place-items-center rounded-full bg-ink text-white transition-transform duration-300 group-hover:rotate-45">
                <svg viewBox="0 0 16 16" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <path d="M4 12 12 4M6 4h6v6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
            </a>
            <p data-foot-in className="mt-8 max-w-[440px] text-[14px] leading-relaxed text-ink/60">
              GiveUp Solutions is a software development and business growth intelligence company in Chennai. We build web
              apps, mobile apps and AI agents, then help businesses grow with analytics, data-driven marketing and
              automation.
            </p>
          </div>

          <nav aria-label="Footer" className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-4">
            {columns.map((c) => (
              <div key={c.title} data-foot-in>
                <h3 className="font-mono text-[10px] tracking-[0.22em] text-ink/40 uppercase">{c.title}</h3>
                <ul className="mt-4 space-y-2.5">
                  {c.links.map((l) => (
                    <li key={l.label}>
                      <a
                        href={!onHome && l.href === '#lets-cook' ? '/lets-cook/' : !onHome && l.href.startsWith('#') ? '/' + l.href : onHome && l.href.startsWith('/#') ? l.href.slice(1) : l.href}
                        {...(l.external
                          ? l.href.startsWith('http')
                            ? { target: '_blank', rel: 'noreferrer' }
                            : {}
                          : onHome
                            ? { onClick: go }
                            : {})}
                        className="group relative text-[14px] text-ink/80 transition-colors hover:text-ink"
                      >
                        {l.label}
                        <span className="absolute -bottom-0.5 left-0 h-px w-full origin-left scale-x-0 bg-ink transition-transform duration-300 group-hover:scale-x-100" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <div data-foot-in>
              <h3 className="font-mono text-[10px] tracking-[0.22em] text-ink/40 uppercase">Contact</h3>
              <ul className="mt-4 space-y-2.5 text-[14px] text-ink/80">
                <li>Chennai, Tamil Nadu, India</li>
                <li>
                  <a href="tel:+919962060337" className="transition-colors hover:text-ink">
                    +91 99620 60337
                  </a>
                </li>
                <li>
                  <a href="mailto:devbharath2513@gmail.com" className="transition-colors hover:text-ink">
                    Email us
                  </a>
                </li>
                <li>
                  <a href="https://wa.me/919962060337" target="_blank" rel="noreferrer" className="transition-colors hover:text-ink">
                    WhatsApp
                  </a>
                </li>
              </ul>
            </div>
          </nav>
        </div>

        {/* giant wordmark */}
        <div data-mark className="relative mt-16 select-none md:mt-24" aria-label="GiveUp Solutions">
          <div
            aria-hidden="true"
            className="display flex justify-between overflow-hidden pt-[0.08em] pb-[0.04em] text-[24.5vw] leading-[0.8] tracking-[-0.06em]"
          >
            {WORD.map((ch, i) => (
              <span
                key={i}
                data-letter
                className={`inline-block will-change-transform ${i >= 4 ? 'txt-grad' : ''}`}
                style={{ fontVariationSettings: "'wght' 560" }}
              >
                {ch}
              </span>
            ))}
          </div>

          {/* "Solutions" tag */}
          <span className="absolute top-[4%] right-[1%] rotate-[-6deg] rounded-full bg-ink px-3 py-1.5 font-mono text-[9px] tracking-[0.25em] text-white uppercase shadow-[0_12px_30px_-12px_rgba(0,0,0,0.6)] md:px-4 md:py-2 md:text-[12px]">
            Solutions
          </span>

          {/* spinning badge */}
          <div className="pointer-events-none absolute top-[-14%] left-[36%] hidden size-[clamp(84px,9vw,140px)] md:block">
            <svg viewBox="0 0 120 120" className="spin-slow h-full w-full [animation-duration:16s]" aria-hidden="true">
              <defs>
                <path id="badge-circle" d="M60 60m-46 0a46 46 0 1 1 92 0a46 46 0 1 1-92 0" />
              </defs>
              <circle cx="60" cy="60" r="58" fill="#0b0b10" />
              <text fill="#fff" fontSize="9" fontFamily="var(--font-mono)" letterSpacing="1.6">
                <textPath href="#badge-circle">NEVER GIVE UP • ON YOUR IDEA • SHIP IT •</textPath>
              </text>
            </svg>
            <Sparkle className="absolute top-1/2 left-1/2 size-[26%] -translate-x-1/2 -translate-y-1/2 text-[#a78bfa]" />
          </div>
        </div>
      </div>

      {/* bottom bar */}
      <div className="mt-6 flex flex-col gap-3 border-t border-ink/10 px-[5%] py-5 font-mono text-[10px] tracking-[0.15em] text-ink/45 uppercase sm:flex-row sm:items-center sm:justify-between md:px-[3.5%] md:text-[11px]">
        <span>
          © {new Date().getFullYear()} GiveUp Solutions · Software development &amp; growth intelligence · Chennai ·{' '}
          <a href="/privacy/" className="underline-offset-4 transition-colors hover:text-ink hover:underline">Privacy</a>
        </span>
        <button onClick={toTop} className="text-left uppercase transition-colors hover:text-ink sm:text-right">
          Back to top ↑
        </button>
      </div>
    </footer>
  )
}
