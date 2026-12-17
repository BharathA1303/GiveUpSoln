import { useRef, useState } from 'react'
import { gsap, useGSAP } from '../lib/gsap'
import { HeroBackground } from '../three/HeroBackground'
import { Sparkle } from '../components/Sparkle'
import { serviceCards } from '../components/ServiceCards'

const CARD_COUNT = serviceCards.length
const STEP = 360 / CARD_COUNT

const rotatingWords = ['ships first', 'scales hard', 'just works', 'hits different']

/** Big kinetic marquee — mixed type styles for a louder, editorial feel */
const marqueeWords: { t: string; s: 'solid' | 'outline' | 'grad' }[] = [
  { t: 'Built different', s: 'solid' },
  { t: 'Ship it', s: 'outline' },
  { t: 'Vibes × Velocity', s: 'grad' },
  { t: 'No cap, just code', s: 'solid' },
  { t: 'Zero → Launch', s: 'outline' },
  { t: 'Design that slaps', s: 'grad' },
]

const stack = ['React', 'Next.js', 'TypeScript', 'Node', 'Python', 'Flutter', 'AWS', 'GCP', 'Kubernetes', 'OpenAI', 'Postgres', 'Figma']

const avatarGradients = [
  'linear-gradient(135deg,#a78bfa,#6d28d9)',
  'linear-gradient(135deg,#f0abfc,#be185d)',
  'linear-gradient(135deg,#67e8f9,#1d4ed8)',
  'linear-gradient(135deg,#bef264,#15803d)',
  'linear-gradient(135deg,#fdba74,#9a3412)',
]

/**
 * Hero + "What we do" carousel as ONE pinned scroll scene, so the
 * Live Build card in the hero is the very same element that becomes
 * the front card of the 3D service ring.
 *
 * Intro animations target `[data-in]` children; scroll animations target
 * their parent containers — they never fight over the same element.
 *
 * Scroll timeline (0 → 10):
 *   0.0–1.6  hero copy recedes, card drifts to centre-bottom
 *   1.4–3.2  violet panel slides away, ring rises, other cards + marquee appear
 *   3.2–10   ring spins through every service, marquee runs behind it
 */
export function HeroShowcase() {
  const root = useRef<HTMLElement>(null)
  const [bgActive, setBgActive] = useState(true)
  const bgActiveRef = useRef(true)

  useGSAP(
    () => {
      const q = gsap.utils.selector(root)
      const one = (sel: string) => q(sel)[0] as HTMLElement

      const panel = one('[data-panel]')
      const heading = one('[data-heading]')
      const lower = one('[data-lower]')
      const caption = one('[data-caption]')
      const status = one('[data-status]')
      const tickerWrap = one('[data-ticker]')
      const anchor = one('[data-anchor]')
      const intro = one('[data-intro]')
      const ring = one('[data-ring]')
      const cards = q('[data-card]') as HTMLElement[]
      const marquee = one('[data-marquee]')
      const marqueeTrack = one('[data-marquee-track]')
      const explore = one('[data-explore]')
      const words = q('[data-word]') as HTMLElement[]
      const html = document.documentElement

      /* ---------------- ring geometry ---------------- */
      let R = 0
      const state = { rot: 0, reveal: 0 }

      const layout = () => {
        const w = cards[0].offsetWidth
        R = (w / 2 / Math.tan(Math.PI / CARD_COUNT)) * 1.38
        ring.style.setProperty('--R', `${R}px`)
      }

      const apply = () => {
        gsap.set(ring, { z: -R, rotationY: state.rot, force3D: true })
        cards.forEach((card, i) => {
          const a = ((((i * STEP + state.rot) % 360) + 540) % 360) - 180
          let o = gsap.utils.clamp(0, 1, 1 - (Math.abs(a) - 22) / 70)
          if (i !== 0) o *= state.reveal
          card.style.opacity = String(o)
          card.style.visibility = o < 0.01 ? 'hidden' : 'visible'
        })
      }

      layout()
      apply()

      const mm = gsap.matchMedia()

      mm.add(
        {
          desktop: '(min-width: 768px)',
          mobile: '(max-width: 767px)',
          reduce: '(prefers-reduced-motion: reduce)',
        },
        (ctx) => {
          const { desktop, reduce } = ctx.conditions as { desktop: boolean; reduce: boolean }

          /* Where the card sits inside the hero */
          const heroCard = desktop
            ? {
                x: () => window.innerWidth * 0.255,
                y: () => window.innerHeight * 0.005,
                scale: 0.84,
                rotationY: -10,
                rotationZ: 0,
              }
            : {
                x: 0,
                y: () => window.innerHeight * 0.38,
                scale: 0.78,
                rotationY: 0,
                rotationZ: 0,
              }

          gsap.set(anchor, heroCard)

          /* ---------------- intro (on load) ---------------- */
          if (!reduce) {
            gsap
              .timeline({ defaults: { ease: 'expo.out' } })
              .from(panel, { scale: 0.965, autoAlpha: 0, duration: 1.4 })
              .from(q('[data-status] [data-in]'), { y: 14, autoAlpha: 0, duration: 1 }, 0.2)
              .from(q('[data-line]'), { yPercent: 115, duration: 1.4, stagger: 0.12 }, 0.3)
              .from(intro, { y: 90, rotationX: 22, autoAlpha: 0, duration: 1.6 }, 0.45)
              .from(q('[data-lower] [data-in]'), { y: 24, autoAlpha: 0, duration: 1.1, stagger: 0.08 }, 0.65)
              .from(q('[data-caption] [data-in], [data-ticker] [data-in]'), { y: 16, autoAlpha: 0, duration: 1.1 }, 1)

            /* Rotating word in the headline.
               Every word starts hidden except the first; incoming tweens use
               immediateRender:false so building the loop never hides word 0. */
            if (words.length > 1) {
              const hidden = { yPercent: 110, autoAlpha: 0, filter: 'blur(8px)' }
              gsap.set(words, hidden)
              gsap.set(words[0], { yPercent: 0, autoAlpha: 1, filter: 'blur(0px)' })
              const wt = gsap.timeline({ repeat: -1, delay: 2.4 })
              words.forEach((w, i) => {
                const next = words[(i + 1) % words.length]
                wt.to(w, { yPercent: -110, autoAlpha: 0, filter: 'blur(8px)', duration: 0.6, ease: 'power3.in' }, '+=2.4')
                  .fromTo(
                    next,
                    hidden,
                    { yPercent: 0, autoAlpha: 1, filter: 'blur(0px)', duration: 0.9, ease: 'expo.out', immediateRender: false },
                    '-=0.3',
                  )
              })
            }
          } else {
            gsap.set(words.slice(1), { autoAlpha: 0 })
          }
        },
      )

      /* ---------------- scroll scene ---------------- */
      mm.add(
        { desktop: '(min-width: 768px)', mobile: '(max-width: 767px)' },
        (ctx) => {
          const { desktop } = ctx.conditions as { desktop: boolean }

          // Skew the big marquee with scroll speed, settle back when idle
          const skewTo = gsap.quickTo(marqueeTrack, 'skewX', { duration: 0.5, ease: 'power3.out' })
          const settle = gsap.delayedCall(0.12, () => skewTo(0)).pause()

          const tl = gsap.timeline({
            defaults: { ease: 'none' },
            scrollTrigger: {
              id: 'hero',
              trigger: root.current,
              start: 'top top',
              end: () => `+=${window.innerHeight * 4.6}`,
              pin: true,
              scrub: 1,
              anticipatePin: 1,
              invalidateOnRefresh: true,
              onRefreshInit: layout,
              onRefresh: apply,
              onUpdate: (self) => {
                html.dataset.nav = self.progress > 0.29 ? 'light' : 'dark'
                skewTo(gsap.utils.clamp(-14, 14, self.getVelocity() / -260))
                settle.restart(true)
                const active = self.progress < 0.34
                if (active !== bgActiveRef.current) {
                  bgActiveRef.current = active
                  setBgActive(active)
                }
              },
            },
          })

          // Phase 1 — hero recedes
          tl.to(heading, { scale: 0.84, yPercent: 18, autoAlpha: 0, filter: 'blur(6px)', duration: 1.4, ease: 'power2.in' }, 0)
            .to(lower, { y: -40, autoAlpha: 0, duration: 1.1, ease: 'power2.in' }, 0.05)
            .to([caption, tickerWrap], { autoAlpha: 0, duration: 0.8 }, 0)
            .to(status, { y: -20, autoAlpha: 0, duration: 0.8, ease: 'power2.in' }, 0)
            .to(
              anchor,
              {
                x: 0,
                y: () => window.innerHeight * (desktop ? 0.3 : 0.34),
                scale: 0.92,
                rotationY: 0,
                rotationZ: 0,
                duration: 1.6,
                ease: 'power2.inOut',
              },
              0,
            )

          // Phase 2 — panel slides away, ring arrives
          tl.to(panel, { yPercent: -104, duration: 1.8, ease: 'power2.inOut' }, 1.4)
            .to(anchor, { y: 0, scale: 1, duration: 1.8, ease: 'power3.out' }, 1.6)
            .to(state, { reveal: 1, duration: 1.4, ease: 'power1.inOut', onUpdate: apply }, 1.9)
            .fromTo(marquee, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.8 }, 1.9)
            .fromTo(explore, { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: 0.8, ease: 'power2.out' }, 2.6)

          // Phase 3 — spin through every service
          tl.to(state, { rot: -(360 - STEP), duration: 6.8, ease: 'power1.inOut', onUpdate: apply }, 3.2)
            .fromTo(
              marqueeTrack,
              { x: () => window.innerWidth * 0.35 },
              { x: () => -(marqueeTrack.scrollWidth - window.innerWidth * 0.65), duration: 8.6 },
              1.4,
            )

            .to({}, { duration: 0.4 })
        },
      )

      return () => {
        delete html.dataset.nav
      }
    },
    { scope: root },
  )

  return (
    <section
      ref={root}
      id="top"
      aria-label="GiveUp Solutions"
      className="relative h-svh w-full overflow-hidden bg-paper"
    >
      {/* ---------- Kinetic marquee behind the ring ---------- */}
      <div data-marquee aria-hidden="true" className="invisible absolute inset-x-0 top-1/2 z-[1] -translate-y-1/2">
        <div
          data-marquee-track
          className="display flex w-max items-center gap-[0.3em] text-[clamp(5rem,15vw,15rem)] whitespace-nowrap text-ink will-change-transform"
        >
          {marqueeWords.map((w) => (
            <span key={w.t} className="flex items-center gap-[0.3em]">
              <span className={w.s === 'outline' ? 'txt-outline' : w.s === 'grad' ? 'txt-grad' : ''}>{w.t}</span>
              <Sparkle className="spin-slow size-[0.32em] shrink-0 text-violet-700" />
            </span>
          ))}
        </div>
      </div>

      {/* ---------- Violet hero panel ---------- */}
      <div
        data-panel
        className="absolute inset-2.5 z-[2] overflow-hidden rounded-[22px] bg-violet-900 will-change-transform md:inset-3 md:rounded-[30px]"
      >
        <HeroBackground active={bgActive} />

        <div className="pointer-events-none relative z-10 h-full text-white [&_a]:pointer-events-auto">
          <div data-status className="absolute top-[11%] left-[6%] md:top-[12%] md:left-[8.5%]">
            <span
              data-in
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 py-1.5 pr-3.5 pl-2.5 text-[12px] font-medium text-white/90 backdrop-blur-md"
            >
              <span className="animate-pulse-dot size-2 rounded-full bg-[#c4ff5a]" />
              Now booking builds for 2027
            </span>
          </div>

          <h1
            data-heading
            className="display absolute top-[16%] left-[6%] origin-top-left text-[clamp(3.2rem,12vw,8.8rem)] md:top-[17%] md:left-[8.5%] md:text-[clamp(3.6rem,7.4vw,9rem)]"
          >
            <span className="sr-only">Software that {rotatingWords[0]}</span>
            <span aria-hidden="true" className="block overflow-hidden pb-[0.08em]">
              <span data-line className="block">
                Software that
              </span>
            </span>
            <span aria-hidden="true" className="-mt-[0.08em] block overflow-hidden pb-[0.12em]">
              <span data-line className="block">
                <span className="inline-grid text-[rgb(206_186_255/0.66)]">
                  {rotatingWords.map((w) => (
                    <span key={w} data-word className="col-start-1 row-start-1 whitespace-nowrap will-change-transform">
                      {w}
                    </span>
                  ))}
                </span>
              </span>
            </span>
          </h1>

          <div
            data-lower
            className="absolute top-[47%] left-[6%] max-w-[88%] md:top-auto md:bottom-[13%] md:left-[8.5%] md:max-w-[400px]"
          >
            <p data-in className="text-[14px] leading-[1.55] text-white/85 md:text-[15px]">
              Turn ideas into products and roadmaps into releases. One senior crew that designs, engineers and
              ships across every platform you already run on.
            </p>
            <div data-in className="mt-6 flex flex-wrap gap-2.5">
              <a
                href="#our-work"
                className="rounded-xl border border-white/15 bg-[rgb(60_24_130/0.65)] px-4 py-3 text-sm font-medium backdrop-blur-md transition-colors hover:bg-[rgb(80_36_160/0.8)]"
              >
                See our work
              </a>
              <a
                href="#lets-cook"
                className="group flex items-center gap-2 rounded-xl bg-white px-4 py-3 text-sm font-medium text-ink transition-transform hover:scale-[1.02]"
              >
                Start a project
                <span className="transition-transform group-hover:translate-x-0.5">→</span>
              </a>
            </div>
            <div
              data-in
              className="mt-6 inline-flex items-center gap-2.5 rounded-full border border-white/12 bg-white/10 py-1.5 pr-4 pl-1.5 backdrop-blur-md"
            >
              <div className="flex -space-x-2">
                {avatarGradients.map((g) => (
                  <span key={g} className="size-6 rounded-full border-2 border-[#3b1590]" style={{ background: g }} />
                ))}
              </div>
              <span className="text-[13px] text-white/85">Trusted by 120+ product teams</span>
            </div>
          </div>

          <div data-caption className="absolute right-[8%] bottom-[12%] hidden max-w-[270px] md:block">
            <p data-in className="text-right text-[13px] leading-[1.5] text-white/60">
              From discovery to deployment — GiveUp keeps the whole build loop under one roof.
            </p>
          </div>

          {/* tech stack ticker */}
          <div data-ticker aria-hidden="true" className="absolute inset-x-0 bottom-[3.5%] hidden md:block">
            <div data-in className="mask-fade-x overflow-hidden">
              <div className="animate-ticker flex w-max gap-8 font-mono text-[11px] tracking-[0.22em] text-white/40 uppercase">
                {[...stack, ...stack].map((t, i) => (
                  <span key={i} className="flex items-center gap-8">
                    {t}
                    <span className="text-white/25">✦</span>
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ---------- 3D service ring (card 0 lives in the hero) ---------- */}
      <div
        className="pointer-events-none absolute inset-0 z-[3] grid place-items-center"
        style={{ perspective: '1500px' }}
      >
        <div data-anchor className="relative will-change-transform" style={{ transformStyle: 'preserve-3d' }}>
          <div data-intro style={{ transformStyle: 'preserve-3d' }}>
            <ul
              data-ring
              aria-label="What we do"
              className="relative h-[calc(var(--card-w)*1.36)] w-[var(--card-w)] [--card-w:clamp(230px,23vw,340px)]"
              style={{ transformStyle: 'preserve-3d' }}
            >
              {serviceCards.map((c, i) => (
                <li
                  key={c.id}
                  data-card
                  className="svc-card pointer-events-auto absolute inset-0 rounded-[22px]"
                  style={{ transform: `rotateY(${i * STEP}deg) translateZ(var(--R, 0px))` }}
                >
                  {c.node}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* ---------- CTA under the ring ---------- */}
      <div className="absolute inset-x-0 bottom-[6vh] z-[4] flex justify-center">
        <a
          data-explore
          href="#our-work"
          className="invisible rounded-full bg-ink px-5 py-3 text-[13px] font-medium text-white shadow-[0_10px_30px_-10px_rgba(0,0,0,0.5)] transition-transform hover:scale-[1.03]"
        >
          Explore what we build
        </a>
      </div>
    </section>
  )
}
