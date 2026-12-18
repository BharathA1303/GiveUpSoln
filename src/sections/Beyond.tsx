import { useRef, type CSSProperties } from 'react'
import { gsap, useGSAP } from '../lib/gsap'
import { bindNavTheme } from '../lib/navTheme'

/** Concave four-point star (matches the reference's curved sides). */
const STAR_PATH = 'M50 0C53.5 33 67 46.5 100 50C67 53.5 53.5 67 50 100C46.5 67 33 53.5 0 50C33 46.5 46.5 33 50 0Z'

/** Ambient sparkle field — [left %, top %, size px, twinkle s, delay s] */
const SPARKS: [number, number, number, number, number][] = [
  [8, 46, 8, 3.2, 0],
  [14, 62, 5, 2.6, 1.1],
  [22, 38, 6, 4.1, 0.6],
  [27, 88, 9, 3.6, 2.2],
  [33, 52, 4, 2.9, 1.7],
  [38, 22, 7, 3.8, 0.3],
  [41, 76, 5, 3.1, 2.8],
  [57, 18, 6, 2.7, 1.4],
  [61, 80, 8, 4.4, 0.9],
  [66, 34, 4, 3.3, 2.5],
  [72, 64, 6, 2.8, 0.2],
  [76, 14, 9, 3.9, 1.9],
  [81, 48, 5, 3.4, 3.1],
  [86, 86, 7, 2.5, 0.7],
  [92, 24, 5, 4.2, 2.0],
  [48, 92, 5, 3.0, 1.2],
  [53, 8, 7, 3.7, 2.6],
  [4, 78, 6, 4.0, 1.5],
]


const ORBIT_A = 'M-95 0A95 30 0 1 0 95 0A95 30 0 1 0-95 0'
const ORBIT_B = 'M-78 0A78 24 0 1 1 78 0A78 24 0 1 1-78 0'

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

function MiniStar({ className = '', style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg viewBox="0 0 100 100" className={className} style={style} aria-hidden="true">
      <path d={STAR_PATH} fill="currentColor" />
    </svg>
  )
}

/**
 * "Never give up." — the brand motto as a dark scene.
 * Everything reveals on arrival (time-based, not scrubbed) so the pin only
 * has to carry a short hold + the exit: words recede, sparks warp outward,
 * star zooms until it fills the screen (wipe into Work).
 */
export function Beyond() {
  const root = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const q = gsap.utils.selector(root)
      const el = root.current!
      bindNavTheme(el, 'dark', 'light')
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      if (reduced) q<SVGSVGElement>('[data-orbits] svg').forEach((s) => s.pauseAnimations())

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

      // ── Arrival: big words ─────────────────────────────────────────────
      gsap
        .timeline({ scrollTrigger: { trigger: el, start: 'top 65%', toggleActions: 'play none none reverse' } })
        .from(q('[data-char]'), { yPercent: 110, rotate: 8, duration: 1.1, ease: 'expo.out', stagger: 0.06 }, 0)
        .from(q('[data-word]'), { yPercent: 110, duration: 1.3, ease: 'expo.out' }, 0.25)
        .fromTo(q('[data-scribble]'), { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.1, ease: 'power2.inOut' }, 0.9)

      // ── Arrival: star, orbits, copy, stats ─────────────────────────────
      const counter = q('[data-count]')[0] as HTMLElement
      const tally = { n: 99 }
      gsap
        .timeline({ scrollTrigger: { trigger: el, start: 'top 45%', toggleActions: 'play none none reverse' } })
        .fromTo(q('[data-star-in]'), { scale: 0.2, rotate: -90, autoAlpha: 0 }, { scale: 1, rotate: 0, autoAlpha: 1, duration: 1.4, ease: 'expo.out' }, 0)
        .fromTo(q('[data-flare]'), { scaleX: 0, autoAlpha: 0 }, { scaleX: 1, autoAlpha: 1, duration: 1.2, ease: 'expo.out' }, 0.25)
        .fromTo(q('[data-orbits-in]'), { scale: 0.6, autoAlpha: 0 }, { scale: 1, autoAlpha: 1, duration: 1.4, ease: 'expo.out' }, 0.35)
        .fromTo(q('[data-sparks]'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 1.2 }, 0.3)
        .from(q('[data-col] > *'), { y: 26, autoAlpha: 0, duration: 0.9, ease: 'power3.out', stagger: 0.1 }, 0.35)
        .from(q('[data-stat]'), { x: 30, autoAlpha: 0, duration: 0.8, ease: 'power3.out', stagger: 0.12 }, 0.45)
        .fromTo(
          tally,
          { n: 99 },
          {
            n: 0,
            duration: 1.6,
            ease: 'power3.out',
            onUpdate: () => {
              counter.textContent = String(Math.round(tally.n))
            },
          },
          0.55,
        )

      // ── Pin: short hold → exit wipe ────────────────────────────────────
      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: el,
          start: 'top top',
          end: () => `+=${window.innerHeight * 1.25}`,
          pin: true,
          scrub: 0.6,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      })

      // recede
      tl.to(q('[data-word-wrap]'), { autoAlpha: 0.15, filter: 'blur(6px)', duration: 0.45, stagger: 0.08 }, 0.3)
        .to(q('[data-col]'), { autoAlpha: 0, y: -24, duration: 0.4 }, 0.3)
        .to(q('[data-stats]'), { autoAlpha: 0, x: 24, duration: 0.4 }, 0.35)
        .to(q('[data-flare]'), { scaleX: 3, autoAlpha: 0, duration: 0.5 }, 0.4)
        .to(q('[data-orbits]'), { scale: 2.6, autoAlpha: 0, duration: 0.7, ease: 'power2.in' }, 0.45)
        // sparks warp outward like hyperspace
        .to(
          q('[data-spark]'),
          {
            x: (_i: number, t: HTMLElement) => ((Number(t.dataset.x) - 50) / 50) * window.innerWidth * 0.7,
            y: (_i: number, t: HTMLElement) => ((Number(t.dataset.y) - 50) / 50) * window.innerHeight * 0.7,
            scale: 2.2,
            autoAlpha: 0,
            duration: 0.9,
            ease: 'power2.in',
          },
          0.45,
        )
        .to(q('[data-word-wrap]'), { autoAlpha: 0, duration: 0.3 }, 0.8)
        // the wipe: star swallows the screen…
        .to(q('[data-star]'), { scale: 34, rotation: 45, duration: 1.1, ease: 'power3.in' }, 0.55)
        // …then the scene dissolves, revealing Selected Work parked underneath
        .to(el, { autoAlpha: 0, duration: 0.3, ease: 'power1.inOut' }, 1.6)

      // ── Cursor: star leans, sparks parallax, spotlight follows (desktop) ─
      if (window.matchMedia('(hover: hover) and (prefers-reduced-motion: no-preference)').matches) {
        const lean = q('[data-lean]')[0] as HTMLElement
        const sparks = q('[data-sparks]')[0] as HTMLElement
        const spot = q('[data-spot]')[0] as HTMLElement
        const lx = gsap.quickTo(lean, 'x', { duration: 1, ease: 'power3.out' })
        const ly = gsap.quickTo(lean, 'y', { duration: 1, ease: 'power3.out' })
        const lr = gsap.quickTo(lean, 'rotation', { duration: 1, ease: 'power3.out' })
        const px = gsap.quickTo(sparks, 'x', { duration: 1.6, ease: 'power3.out' })
        const py = gsap.quickTo(sparks, 'y', { duration: 1.6, ease: 'power3.out' })
        const sx = gsap.quickTo(spot, 'x', { duration: 0.8, ease: 'power3.out' })
        const sy = gsap.quickTo(spot, 'y', { duration: 0.8, ease: 'power3.out' })
        gsap.set(spot, { xPercent: -50, yPercent: -50 })
        const move = (e: PointerEvent) => {
          const r = el.getBoundingClientRect()
          const nx = e.clientX / window.innerWidth - 0.5
          const ny = e.clientY / window.innerHeight - 0.5
          lx(nx * 30)
          ly(ny * 24)
          lr(nx * 10)
          px(nx * -40)
          py(ny * -30)
          sx(e.clientX - r.left)
          sy(e.clientY - r.top)
          gsap.to(spot, { autoAlpha: 1, duration: 0.6, overwrite: 'auto' })
        }
        const leave = () => gsap.to(spot, { autoAlpha: 0, duration: 0.6, overwrite: 'auto' })
        el.addEventListener('pointermove', move)
        el.addEventListener('pointerleave', leave)
        return () => {
          el.removeEventListener('pointermove', move)
          el.removeEventListener('pointerleave', leave)
        }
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
      {/* faint grid, masked to the centre */}
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgb(255_255_255/0.035)_1px,transparent_1px),linear-gradient(90deg,rgb(255_255_255/0.035)_1px,transparent_1px)] [mask-image:radial-gradient(55%_55%_at_50%_50%,#000,transparent)] bg-[size:72px_72px]" />
      {/* cursor spotlight */}
      <div
        data-spot
        className="pointer-events-none invisible absolute top-0 left-0 size-[520px] rounded-full bg-[radial-gradient(circle,rgb(192_132_252/0.14),transparent_65%)] opacity-0"
      />

      {/* sparkle field */}
      <div data-sparks className="pointer-events-none absolute inset-0" aria-hidden="true">
        {SPARKS.map(([x, y, s, d, delay], i) => (
          <span
            key={i}
            data-spark
            data-x={x}
            data-y={y}
            className="absolute block"
            style={{ left: `${x}%`, top: `${y}%`, width: s, height: s }}
          >
            <MiniStar
              className="spark-twinkle block h-full w-full text-violet-200"
              style={{ animationDuration: `${d}s`, animationDelay: `${delay}s` }}
            />
          </span>
        ))}
      </div>

      <h2 id="beyond-title" className="display">
        <span className="sr-only">Never give up.</span>
        <span
          data-word-wrap
          aria-hidden="true"
          className="absolute top-[12%] left-[5%] block overflow-hidden pb-[0.06em] text-[clamp(3.6rem,11vw,6rem)] md:top-[11%] md:left-[3.5%] md:text-[clamp(4rem,9.6vw,11.5rem)]"
        >
          <span className="block">
            {'Never'.split('').map((c, i) => (
              <span key={i} data-char className="inline-block origin-bottom-left">
                {c}
              </span>
            ))}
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
          {/* hand-drawn underline */}
          <svg viewBox="0 0 200 24" fill="none" className="absolute right-[1%] -bottom-[0.1em] h-[0.16em] w-[48%] overflow-visible">
            <defs>
              <linearGradient id="scribble-grad" x1="0" x2="1">
                <stop offset="0" stopColor="#8b5cf6" />
                <stop offset="0.55" stopColor="#d946ef" />
                <stop offset="1" stopColor="#f97316" />
              </linearGradient>
            </defs>
            <path
              data-scribble
              d="M4 16C46 6 118 3 196 10C150 12 92 15 58 21"
              stroke="url(#scribble-grad)"
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
              pathLength="1"
              strokeDasharray="1"
              strokeDashoffset="1"
            />
          </svg>
        </span>
      </h2>

      {/* star + flare + orbits */}
      <div className="pointer-events-none absolute inset-0 grid place-items-center">
        <div data-flare className="absolute top-1/2 left-1/2 h-px w-[80vw] -translate-x-1/2 bg-[linear-gradient(90deg,transparent,rgb(216_180_254/0.5),transparent)]" />

        <div data-orbits className="absolute top-1/2 left-1/2 w-[min(80vw,460px)] -translate-x-1/2 -translate-y-1/2 md:w-[clamp(360px,36vw,720px)]">
          <div data-orbits-in>
            <svg viewBox="-100 -100 200 200" className="block h-auto w-full overflow-visible" aria-hidden="true">
              <g transform="rotate(-16)">
                <path d={ORBIT_A} stroke="rgb(255 255 255 / 0.13)" strokeWidth="0.4" fill="none" />
                <circle r="1.8" fill="#fff" className="orbit-dot">
                  <animateMotion dur="11s" repeatCount="indefinite" path={ORBIT_A} />
                </circle>
                <circle r="1.1" fill="#e9d5ff" className="orbit-dot">
                  <animateMotion dur="11s" begin="-5.5s" repeatCount="indefinite" path={ORBIT_A} />
                </circle>
              </g>
              <g transform="rotate(22)">
                <path d={ORBIT_B} stroke="rgb(216 180 254 / 0.16)" strokeWidth="0.4" strokeDasharray="1.5 3" fill="none" />
                <circle r="1.4" fill="#f0abfc" className="orbit-dot">
                  <animateMotion dur="7.5s" repeatCount="indefinite" path={ORBIT_B} />
                </circle>
              </g>
            </svg>
          </div>
        </div>

        <div data-star className="relative aspect-square w-[clamp(110px,26vw,150px)] md:w-[clamp(120px,12vw,240px)]">
          <div data-star-in className="relative h-full w-full">
            <div className="halo-pulse absolute inset-[-80%] rounded-full bg-[radial-gradient(circle,rgb(168_85_247/0.55),rgb(109_40_217/0.18)_40%,transparent_68%)]" />
            <div data-lean className="relative h-full w-full">
              <svg viewBox="0 0 100 100" className="star-breathe relative h-full w-full" aria-hidden="true">
                <path d={STAR_PATH} fill="#fff" />
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* left column: eyebrow → copy */}
      <div
        data-col
        className="absolute bottom-[22%] left-[5%] flex max-w-[88%] flex-col gap-5 md:bottom-[18%] md:left-[6%] md:max-w-[350px] lg:left-[9%] lg:max-w-[380px]"
      >
        <div className="hidden items-center gap-3 font-mono text-[10px] tracking-[0.25em] text-white/45 uppercase md:flex">
          <MiniStar className="spin-slow size-3 text-violet-300" />
          <span>(01) Manifesto</span>
          <span className="h-px w-12 bg-gradient-to-r from-white/40 to-transparent" />
        </div>

        <div className="space-y-3 text-[13px] leading-[1.55] text-white/60 md:text-[14px]">
          <p>
            <span className="text-white">The name&apos;s a promise, not a mood.</span> GiveUp Solutions exists so your
            idea never gets shelved — we design, engineer and ship it across web, mobile, cloud and AI.
          </p>
          <p className="hidden md:block">
            Stalled sprint? Spaghetti code? A launch stuck in limbo?{' '}
            <span className="text-white">That&apos;s our main quest.</span> One senior crew, every layer, zero hand-offs.
          </p>
        </div>
      </div>

      {/* stats */}
      <dl
        data-stats
        className="absolute top-[25%] right-[5%] left-[5%] grid grid-cols-3 gap-3 text-left md:top-[32%] md:right-[3%] md:left-auto md:flex md:flex-col md:items-end md:gap-7 md:text-right"
      >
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
          <dd className="mt-1 font-mono text-[9px] tracking-[0.2em] text-white/40 uppercase md:text-[10px]">Crew<span className="hidden md:inline"> · every layer · no middlemen</span></dd>
        </div>
      </dl>
    </section>
  )
}
