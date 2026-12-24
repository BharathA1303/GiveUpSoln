import { useRef, useState } from 'react'
import { gsap, useGSAP } from '../lib/gsap'
import { HeroBackground } from '../three/HeroBackground'
import { Sparkle } from '../components/Sparkle'
import { serviceCards } from '../components/ServiceCards'
import { scroller } from '../lib/useSmoothScroll'

const CARD_COUNT = serviceCards.length
const STEP = 360 / CARD_COUNT

/** Capabilities row under the headline — a highlight steps through them */
const capabilities = ['Web Apps', 'Mobile', 'AI & Agents', 'Cloud', 'Product Design']

const rotatingWords = ['ships first', 'never quits', 'scales hard', 'hits different']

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
  /** Brings a side card to the front by scrolling to its spot on the ring timeline. Returns false if it's already in front. */
  const focusCard = useRef<((i: number) => boolean) | null>(null)

  useGSAP(
    () => {
      const q = gsap.utils.selector(root)
      const one = (sel: string) => q(sel)[0] as HTMLElement

      const panel = one('[data-panel]')
      const heading = one('[data-heading]')
      const lower = one('[data-lower]')
      const chips = one('[data-chips]')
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
          // Space-aware placement for small screens (desktop values untouched)
          const mobileFit = () => {
            const vh = window.innerHeight // what's visible right now
            const stageH = anchor.parentElement?.offsetHeight || vh // the ring box clears the browser bar
            const top = lower.offsetTop + lower.offsetHeight + 20 // under the buttons
            const room = Math.max(120, vh - top - 16)
            const cardH = cards[0].offsetHeight || 300
            const scale = Math.min(0.66, room / cardH)
            return { scale, y: top + room / 2 - stageH / 2 }
          }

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
                // phones: fit the card into the space left under the CTA buttons
                y: () => mobileFit().y,
                scale: () => mobileFit().scale,
                rotationY: 0,
                rotationZ: 0,
              }

          gsap.set(anchor, heroCard)

          /* ---------------- intro (on load) ---------------- */
          if (!reduce) {
            gsap
              .timeline({ defaults: { ease: 'expo.out' } })
              .from(panel, { scale: 0.965, autoAlpha: 0, duration: 1.4 })
              .from(q('[data-line]'), { yPercent: 115, duration: 1.4, stagger: 0.12 }, 0.3)
              .from(intro, { y: 90, rotationX: 22, autoAlpha: 0, duration: 1.6 }, 0.45)
              .from(q('[data-lower] [data-in]'), { y: 24, autoAlpha: 0, duration: 1.1, stagger: 0.08 }, 0.65)
              .from(q('[data-ticker] [data-in]'), { y: 16, autoAlpha: 0, duration: 1.1 }, 1)
              .from(q('[data-chip-in]'), { y: 18, autoAlpha: 0, duration: 1, stagger: 0.07 }, 0.85)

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
            .to(tickerWrap, { autoAlpha: 0, duration: 0.8 }, 0)
            .to(chips, { y: -30, autoAlpha: 0, duration: 1, ease: 'power2.in' }, 0.02)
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

          // Click a side card -> scroll to where the ring has it in front (inverse of the phase-3 power1.inOut)
          focusCard.current = (i) => {
            const a = ((((i * STEP + state.rot) % 360) + 540) % 360) - 180
            if (Math.abs(a) < STEP / 2) return false
            const st = tl.scrollTrigger
            if (!st) return false
            const f = i / (CARD_COUNT - 1)
            const p = f < 0.5 ? Math.sqrt(f / 2) : 1 - Math.sqrt((1 - f) / 2)
            const y = st.start + (st.end - st.start) * ((3.2 + 6.8 * p) / tl.duration())
            if (scroller.lenis) scroller.lenis.scrollTo(y, { duration: 1.4 })
            else window.scrollTo({ top: y, behavior: 'smooth' })
            return true
          }
          return () => {
            focusCard.current = null
          }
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
      className="relative h-stage w-full overflow-hidden bg-paper"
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
              <Sparkle className="zap size-[0.32em] shrink-0 text-violet-700" />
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
          <h1
            data-heading
            className="display absolute top-[16%] left-[6%] origin-top-left text-[clamp(3.2rem,12vw,8.8rem)] md:top-[15%] md:left-[8.5%] md:text-[clamp(3.6rem,7.4vw,9rem)]"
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

          {/* capabilities row (desktop) */}
          <div data-chips className="absolute top-[50%] left-[8.5%] hidden md:block">
            <ul aria-label="What we build" className="flex flex-wrap gap-2.5">
              {capabilities.map((c, i) => (
                <li
                  key={c}
                  data-chip-in
                  className="hero-chip flex items-center gap-2.5 rounded-full border px-4 py-2 text-[14px] font-medium backdrop-blur-md"
                  style={{ animationDelay: `${i * 1.6}s` }}
                >
                  <span className="font-mono text-[11px] opacity-60">0{i + 1}</span>
                  {c}
                </li>
              ))}
            </ul>
          </div>

          <div
            data-lower
            className="absolute top-[36%] left-[6%] max-w-[88%] max-[380px]:top-[38%] md:top-auto md:bottom-[13%] md:left-[8.5%] md:max-w-[400px]"
          >
            <p data-in className="text-[14px] leading-[1.55] text-white/85 max-[380px]:text-[13px] md:text-[15px]">
              You bring the wild idea. We turn it into a real product — designed, engineered and shipped across
              web, mobile, cloud and AI. <span className="text-white">No fluff. No hand-offs. No giving up.</span>
            </p>
            <div data-in className="mt-6 flex flex-wrap gap-2.5 max-[380px]:mt-4 max-[380px]:gap-2 max-[380px]:[&_a]:px-3 max-[380px]:[&_a]:py-2.5 max-[380px]:[&_a]:text-[13px]">
              <a
                href="#our-work"
                className="rounded-xl border border-white/15 bg-[rgb(60_24_130/0.65)] px-4 py-3 text-sm font-medium backdrop-blur-md transition-colors hover:bg-[rgb(80_36_160/0.8)]"
              >
                See the receipts
              </a>
              <a
                href="#lets-cook"
                className="group flex items-center gap-2 rounded-xl bg-white px-4 py-3 text-sm font-medium text-ink transition-transform hover:scale-[1.02]"
              >
                Start building
                <span className="transition-transform group-hover:translate-x-0.5">→</span>
              </a>
            </div>
          </div>

          {/* tech stack ticker */}
          <div data-ticker aria-hidden="true" className="absolute inset-x-0 bottom-[3.5%] hidden md:block">
            <div data-in className="mask-fade-x overflow-hidden">
              <div className="animate-ticker flex w-max gap-8 font-mono text-[11px] tracking-[0.22em] text-white/40 uppercase">
                {[...stack, ...stack].map((t, i) => (
                  <span key={i} className="flex items-center gap-8">
                    {t}
                    <Sparkle className="size-[0.6em] text-white/25" />
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ---------- 3D service ring (card 0 lives in the hero) ---------- */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 bottom-[var(--ui-gap)] z-[3] grid place-items-center"
        style={{ perspective: '1500px' }}
      >
        <div data-anchor className="relative will-change-transform" style={{ transformStyle: 'preserve-3d' }}>
          <div data-intro style={{ transformStyle: 'preserve-3d' }}>
            <ul
              data-ring
              aria-label="What we do"
              className="relative h-[calc(var(--card-w)*1.36)] w-[var(--card-w)] [--card-w:clamp(230px,23vw,340px)] max-md:[--card-w:clamp(230px,64vw,280px)]"
              style={{ transformStyle: 'preserve-3d' }}
              onClickCapture={(e) => {
                const li = (e.target as HTMLElement).closest('[data-card]')
                if (!li?.parentElement) return
                const i = Array.prototype.indexOf.call(li.parentElement.children, li)
                if (focusCard.current?.(i)) {
                  e.preventDefault()
                  e.stopPropagation()
                }
              }}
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
      <div className="absolute inset-x-0 bottom-[calc(var(--ui-gap)+6svh)] z-[4] flex justify-center">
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
