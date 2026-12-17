import { useRef } from 'react'
import { gsap, useGSAP } from '../lib/gsap'
import { bindNavTheme } from '../lib/navTheme'

/** Concave four-point star (matches the reference's curved sides). */
const STAR_PATH = 'M50 0C53.5 33 67 46.5 100 50C67 53.5 53.5 67 50 100C46.5 67 33 53.5 0 50C33 46.5 46.5 33 50 0Z'

/** Self-drawing infinity, used as a stat value. */
function InfinityMark() {
  return (
    <svg viewBox="0 0 64 32" className="inline-block h-[0.9em] w-auto align-[-0.1em]" fill="none" aria-label="infinite">
      <path d="M32 16C26 6 10 6 10 16s16 10 22 0 22-10 22 0-16 10-22 0Z" stroke="rgb(255 255 255 / 0.18)" strokeWidth="3.5" />
      <path
        d="M32 16C26 6 10 6 10 16s16 10 22 0 22-10 22 0-16 10-22 0Z"
        stroke="#fff"
        strokeWidth="3.5"
        strokeLinecap="round"
        pathLength="1"
        className="inf-draw"
      />
    </svg>
  )
}

/**
 * "Never give up." — the brand motto as a pinned dark scene.
 * star grows in → copy + stats reveal (99 → 0 countdown) →
 * words recede → star zooms until it fills the screen (wipe into Work).
 */
export function Beyond() {
  const root = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const q = gsap.utils.selector(root)
      const el = root.current!
      bindNavTheme(el, 'dark', 'light')

      // Soften the rounded top as the panel reaches the top edge
      gsap.fromTo(
        el,
        { borderTopLeftRadius: 30, borderTopRightRadius: 30 },
        {
          borderTopLeftRadius: 0,
          borderTopRightRadius: 0,
          ease: 'none',
          scrollTrigger: { trigger: el, start: 'top 40%', end: 'top top', scrub: true },
        },
      )

      // Big words rise in as the panel arrives
      gsap.from(q('[data-word]'), {
        yPercent: 105,
        duration: 1.3,
        ease: 'expo.out',
        stagger: 0.12,
        scrollTrigger: { trigger: el, start: 'top 65%', toggleActions: 'play none none reverse' },
      })

      const counter = q('[data-count]')[0] as HTMLElement
      const tally = { n: 99 }

      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: el,
          start: 'top top',
          end: () => `+=${window.innerHeight * 2.6}`,
          pin: true,
          scrub: 1,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      })

      tl.fromTo(q('[data-star]'), { scale: 0.25, autoAlpha: 0 }, { scale: 1, autoAlpha: 1, duration: 1, ease: 'power2.out' }, 0)
        .from(q('[data-copy] > *'), { y: 30, autoAlpha: 0, duration: 0.8, stagger: 0.15, ease: 'power2.out' }, 0.5)
        .from(q('[data-stat]'), { y: 24, autoAlpha: 0, duration: 0.7, stagger: 0.15, ease: 'power2.out' }, 0.8)
        // 99 → 0 ideas ghosted
        .fromTo(
          tally,
          { n: 99 },
          {
            n: 0,
            duration: 1.1,
            ease: 'power2.out',
            onUpdate: () => {
              counter.textContent = String(Math.round(tally.n))
            },
          },
          0.85,
        )
        // hold
        .to({}, { duration: 0.6 })
        // recede
        .to(q('[data-word-wrap]'), { autoAlpha: 0.18, filter: 'blur(4px)', duration: 0.7, stagger: 0.1 }, 2.6)
        .to(q('[data-copy]'), { autoAlpha: 0, y: -20, duration: 0.6 }, 2.7)
        .to(q('[data-word-wrap]'), { autoAlpha: 0, duration: 0.5 }, 3.3)
        .to(q('[data-stat]'), { autoAlpha: 0, duration: 0.5, stagger: 0.05 }, 3.4)
        // the wipe: star swallows the screen…
        .to(q('[data-star]'), { scale: 34, rotation: 45, duration: 1.4, ease: 'power3.in' }, 3.3)
        // …then the whole scene dissolves, revealing Selected Work already
        // parked underneath (it overlaps this pin by one viewport)
        .to(el, { autoAlpha: 0, duration: 0.6, ease: 'power1.inOut' }, 4.75)

      // star leans toward the cursor (desktop)
      if (window.matchMedia('(hover: hover) and (prefers-reduced-motion: no-preference)').matches) {
        const lean = q('[data-lean]')[0] as HTMLElement
        const lx = gsap.quickTo(lean, 'x', { duration: 1, ease: 'power3.out' })
        const ly = gsap.quickTo(lean, 'y', { duration: 1, ease: 'power3.out' })
        const lr = gsap.quickTo(lean, 'rotation', { duration: 1, ease: 'power3.out' })
        const move = (e: PointerEvent) => {
          const nx = e.clientX / window.innerWidth - 0.5
          const ny = e.clientY / window.innerHeight - 0.5
          lx(nx * 30)
          ly(ny * 24)
          lr(nx * 10)
        }
        el.addEventListener('pointermove', move)
        return () => el.removeEventListener('pointermove', move)
      }
    },
    { scope: root },
  )

  return (
    <section
      ref={root}
      id="manifesto"
      aria-labelledby="beyond-title"
      className="relative z-10 -mt-[30px] h-svh overflow-hidden rounded-t-[30px] bg-[#08070c] text-white"
    >
      {/* ambient violet haze */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(40%_45%_at_50%_48%,rgb(109_40_217/0.32),transparent_70%)]" />

      <h2 id="beyond-title" className="display">
        <span className="sr-only">Never give up.</span>
        <span
          data-word-wrap
          aria-hidden="true"
          className="absolute top-[12%] left-[5%] block overflow-hidden pb-[0.06em] text-[clamp(3.6rem,11vw,6rem)] md:top-[11%] md:left-[3.5%] md:text-[clamp(4rem,9.6vw,11.5rem)]"
        >
          <span data-word className="block">
            Never
          </span>
        </span>

        {/* "give up." */}
        <span
          data-word-wrap
          aria-hidden="true"
          className="absolute right-[5%] bottom-[7%] block text-[clamp(3.6rem,11vw,6rem)] md:right-[2.5%] md:bottom-[6%] md:text-[clamp(4rem,9.6vw,11.5rem)]"
        >
          <span className="relative block overflow-hidden pb-[0.1em]">
            <span data-word className="block">
              give <span className="txt-grad">up.</span>
            </span>
          </span>
        </span>
      </h2>

      {/* star */}
      <div className="pointer-events-none absolute inset-0 grid place-items-center">
        <div data-star className="relative aspect-square w-[clamp(110px,26vw,150px)] md:w-[clamp(120px,12vw,240px)]">
          <div className="absolute inset-[-80%] rounded-full bg-[radial-gradient(circle,rgb(168_85_247/0.55),rgb(109_40_217/0.18)_40%,transparent_68%)]" />
          <div data-lean className="relative h-full w-full">
            <svg viewBox="0 0 100 100" className="star-breathe relative h-full w-full" aria-hidden="true">
              <path d={STAR_PATH} fill="#fff" />
            </svg>
          </div>
        </div>
      </div>

      {/* copy */}
      <div
        data-copy
        className="absolute bottom-[26%] left-[5%] max-w-[88%] space-y-3 text-[13px] leading-[1.55] text-white/60 md:bottom-[18%] md:left-[10%] md:max-w-[370px] md:text-[14px]"
      >
        <p>
          <span className="text-white">The name&apos;s a promise, not a mood.</span> GiveUp Solutions exists so your idea
          never gets shelved — we design, engineer and ship it across web, mobile, cloud and AI.
        </p>
        <p className="hidden md:block">
          Stalled sprint? Spaghetti code? A launch stuck in limbo?{' '}
          <span className="text-white">That&apos;s our main quest.</span> One senior crew, every layer, zero hand-offs.
        </p>
      </div>

      {/* stats */}
      <dl className="absolute top-[30%] right-[5%] flex flex-col items-end gap-5 text-right md:top-[32%] md:right-[3%] md:gap-7">
        <div data-stat>
          <dt className="sr-only">Ideas we&apos;ve ghosted</dt>
          <dd data-count className="text-[clamp(1.1rem,1.6vw,1.6rem)] font-medium tracking-[-0.02em] tabular-nums">
            0
          </dd>
          <dd className="mt-1 font-mono text-[9px] tracking-[0.2em] text-white/40 uppercase md:text-[10px]">Ideas we&apos;ve ghosted</dd>
        </div>
        <div data-stat>
          <dt className="sr-only">Iterations till it slaps</dt>
          <dd className="text-[clamp(1.1rem,1.6vw,1.6rem)] font-medium">
            <InfinityMark />
          </dd>
          <dd className="mt-1 font-mono text-[9px] tracking-[0.2em] text-white/40 uppercase md:text-[10px]">Iterations till it slaps</dd>
        </div>
        <div data-stat>
          <dt className="sr-only">Crew, every layer</dt>
          <dd className="text-[clamp(1.1rem,1.6vw,1.6rem)] font-medium tracking-[-0.02em]">1</dd>
          <dd className="mt-1 font-mono text-[9px] tracking-[0.2em] text-white/40 uppercase md:text-[10px]">Crew · every layer · no middlemen</dd>
        </div>
      </dl>
    </section>
  )
}
