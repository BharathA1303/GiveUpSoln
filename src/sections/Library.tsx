import { useRef } from 'react'
import type { SimpleIcon } from 'simple-icons'
import {
  siAnthropic,
  siApachekafka,
  siCloudflare,
  siDjango,
  siDocker,
  siElasticsearch,
  siFastapi,
  siFirebase,
  siFlutter,
  siFramer,
  siGithubactions,
  siGo,
  siGooglecloud,
  siGrafana,
  siGraphql,
  siHuggingface,
  siKotlin,
  siKubernetes,
  siLangchain,
  siMongodb,
  siNestjs,
  siNextdotjs,
  siNginx,
  siNodedotjs,
  siPostgresql,
  siPrisma,
  siPrometheus,
  siPython,
  siPytorch,
  siReact,
  siRedis,
  siRust,
  siStripe,
  siSupabase,
  siSvelte,
  siSwift,
  siTailwindcss,
  siTerraform,
  siThreedotjs,
  siTypescript,
  siVercel,
  siVite,
  siVuedotjs,
} from 'simple-icons'
import { gsap, ScrollTrigger, useGSAP } from '../lib/gsap'
import { bindNavTheme } from '../lib/navTheme'
import { liveTiles, type LiveTileKey } from '../components/LiveTiles'

/* ================================================================== */
/* Act 1 — the tunnel                                                  */
/* ================================================================== */

type Tile = {
  key: LiveTileKey
  x: number // % of viewport width from centre
  y: number // % of viewport height from centre
  w: number // vw
  z: number // starting depth (px)
  shape: 'wide' | 'tall' | 'square'
  mobile?: boolean
}

const ASPECT = { wide: '4 / 3', tall: '3 / 4', square: '1 / 1' } as const

/* Product tiles and knowledge cards, interleaved. Nothing starts in the
   centre band, so the headline stays clear as tiles fly past. */
const tiles: Tile[] = [
  { key: 'analytics', x: -30, y: -22, w: 16, z: -250, shape: 'wide', mobile: true },
  { key: 'api', x: 28, y: 20, w: 13, z: -500, shape: 'square', mobile: true },
  { key: 'payments', x: -32, y: 22, w: 13, z: -700, shape: 'square', mobile: true },
  { key: 'ai', x: 32, y: -24, w: 12.5, z: -900, shape: 'tall', mobile: true },
  { key: 'pipeline', x: -6, y: 33, w: 17, z: -1150, shape: 'wide', mobile: true },
  { key: 'lighthouse', x: 36, y: 4, w: 14, z: -1350, shape: 'wide' },
  { key: 'realtime', x: -36, y: -30, w: 14, z: -1550, shape: 'wide' },
  { key: 'pods', x: 16, y: -32, w: 12, z: -1750, shape: 'square', mobile: true },
  { key: 'lb', x: -35, y: 4, w: 14, z: -1950, shape: 'wide' },
  { key: 'auth', x: 30, y: 27, w: 11.5, z: -2150, shape: 'tall' },
  { key: 'vector', x: -18, y: -32, w: 14, z: -2350, shape: 'wide', mobile: true },
  { key: 'sql', x: 22, y: 30, w: 13, z: -2550, shape: 'square' },
  { key: 'flags', x: 38, y: -12, w: 11, z: -2750, shape: 'square' },
  { key: 'git', x: -28, y: 28, w: 14, z: -2950, shape: 'wide', mobile: true },
  { key: 'search', x: 8, y: -33, w: 15, z: -3150, shape: 'wide' },
  { key: 'security', x: -38, y: -10, w: 13, z: -3350, shape: 'square', mobile: true },
  { key: 'latency', x: 30, y: -28, w: 14, z: -3550, shape: 'wide' },
  { key: 'notifications', x: -20, y: 30, w: 11.5, z: -3750, shape: 'tall' },
  { key: 'edge', x: 36, y: 16, w: 10.5, z: -3950, shape: 'square', mobile: true },
  { key: 'frontend', x: -32, y: -24, w: 14, z: -4150, shape: 'wide', mobile: true },
  { key: 'backend', x: 18, y: 28, w: 14, z: -4350, shape: 'wide' },
  { key: 'billing', x: -36, y: 14, w: 12, z: -4550, shape: 'square' },
]

const TRAVEL = 5300
const FAR = -4800

/* ================================================================== */
/* Act 2 — the stack wall                                              */
/* ================================================================== */

const rows: { label: string; icons: SimpleIcon[] }[] = [
  {
    label: 'Frontend & Mobile',
    icons: [siReact, siNextdotjs, siTypescript, siTailwindcss, siVite, siFramer, siThreedotjs, siSvelte, siVuedotjs, siFlutter, siSwift, siKotlin],
  },
  {
    label: 'Backend & APIs',
    icons: [siNodedotjs, siPython, siGo, siRust, siGraphql, siNestjs, siFastapi, siDjango, siPrisma, siStripe, siNginx],
  },
  {
    label: 'Data & AI',
    icons: [siPostgresql, siRedis, siMongodb, siSupabase, siFirebase, siElasticsearch, siApachekafka, siLangchain, siPytorch, siHuggingface, siAnthropic],
  },
  {
    label: 'Cloud & DevOps',
    icons: [siDocker, siKubernetes, siTerraform, siGithubactions, siGooglecloud, siCloudflare, siVercel, siPrometheus, siGrafana],
  },
]

const ROW_COLORS = ['#a78bfa', '#38bdf8', '#f472b6', '#4ade80']

/** Brand colour, lifted to white when it would vanish on the dark wall. */
const tint = (hex: string) => {
  const n = parseInt(hex, 16)
  const lum = (0.299 * ((n >> 16) & 255) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255)) / 255
  return lum < 0.32 ? '#ffffff' : `#${hex}`
}

function Chip({ icon, ping }: { icon: SimpleIcon; ping?: number }) {
  return (
    <span
      className="stack-chip relative flex shrink-0 items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.04] py-2 pr-4 pl-2.5 text-[13px] text-white/85 md:text-[14px]"
      style={{ ['--c' as string]: tint(icon.hex) }}
    >
      {ping !== undefined && <span className="chip-ping" style={{ animationDelay: `${ping}s` }} />}
      <span className="grid size-7 place-items-center rounded-full bg-white/[0.06]">
        <svg viewBox="0 0 24 24" className="size-[15px]" fill={tint(icon.hex)} aria-hidden="true">
          <path d={icon.path} />
        </svg>
      </span>
      {icon.title}
    </span>
  )
}

/* ================================================================== */
/* Section                                                             */
/* ================================================================== */

/**
 * "A stack that keeps growing" — act 1: live product + knowledge cards
 * fly out of the dark toward the camera. Act 2: the headline hands over
 * to a wall of categorised, ever-scrolling stack rows.
 */
export function Library() {
  const root = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const q = gsap.utils.selector(root)
      const el = root.current!
      const nodes = q('[data-tile]') as HTMLElement[]
      bindNavTheme(el, 'dark', 'dark')
      // CSS/SVG tile animations only run while the section is on screen
      ScrollTrigger.create({ trigger: el, start: 'top bottom', end: 'bottom top', toggleClass: 'is-live' })

      const state = { p: 0 }
      const apply = () => {
        const vw = window.innerWidth
        const vh = window.innerHeight
        const sx = vw < 768 ? 1.35 : 1
        nodes.forEach((n) => {
          const t = tiles[Number(n.dataset.i)]
          const z = t.z + state.p * TRAVEL
          const fogIn = gsap.utils.clamp(0, 1, (z - FAR) / 900)
          const fogOut = 1 - gsap.utils.clamp(0, 1, (z - 350) / 350)
          const o = fogIn * fogOut
          n.style.opacity = String(o)
          n.style.visibility = o < 0.01 ? 'hidden' : 'visible'
          n.style.transform = `translate3d(${(t.x / 100) * vw * sx}px, ${(t.y / 100) * vh}px, ${z}px)`
        })
      }
      apply()

      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: el,
          start: 'top top',
          end: () => `+=${window.innerHeight * 4.4}`,
          pin: true,
          scrub: 1,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onRefresh: apply,
        },
      })

      // act 1
      tl.to(state, { p: 1, duration: 7.4, onUpdate: apply }, 0)
        .fromTo(q('[data-lib-copy]'), { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: 0.9, ease: 'power2.out' }, 0.4)
        .to(q('[data-lib-copy]'), { autoAlpha: 0, scale: 0.92, filter: 'blur(6px)', duration: 0.9, ease: 'power2.in' }, 5.8)
      // act 2 — headline decodes, belt swings up, rows flip in
      tl.fromTo(q('[data-wall-head]'), { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, duration: 0.9, ease: 'power3.out' }, 6.9)
        .call(() => scramble(), [], 6.95)
        .fromTo(q('[data-belt]'), { rotationX: 58, y: 90 }, { rotationX: 9, y: 0, duration: 1.6, ease: 'power3.out' }, 6.9)
        .fromTo(
          q('[data-wall-row]'),
          { autoAlpha: 0, rotationX: -75, x: (i) => (i % 2 ? 160 : -160) },
          { autoAlpha: 1, rotationX: 0, x: 0, duration: 1.1, ease: 'power3.out', stagger: 0.16 },
          7.1,
        )
        .to({}, { duration: 1.2 })

      /* ---- decode effect ---- */
      const GLYPHS = '#/<>[]{}=+*01_\\'
      const scrambleEls = q('[data-scramble]') as HTMLElement[]
      const finals = scrambleEls.map((e) => e.textContent ?? '')
      let scrambleId = 0
      function scramble() {
        const id = ++scrambleId
        const t0 = performance.now()
        const dur = 900
        const step = () => {
          if (id !== scrambleId) return
          const k = Math.min(1, (performance.now() - t0) / dur)
          scrambleEls.forEach((e, n) => {
            const f = finals[n]
            const shown = Math.floor(k * f.length)
            let out = f.slice(0, shown)
            for (let c = shown; c < f.length; c++) out += f[c] === ' ' ? ' ' : GLYPHS[(Math.random() * GLYPHS.length) | 0]
            e.textContent = out
          })
          if (k < 1) requestAnimationFrame(step)
        }
        requestAnimationFrame(step)
      }

      /* ---- marquee rows: cruise speed + scroll boost + hover slow-down ---- */
      const rowsEl = q('[data-wall-row]') as HTMLElement[]
      const marquees = rowsEl.map((row, i) => {
        const track = row.querySelector('[data-track]') as HTMLElement
        const m = { track, x: 0, half: 0, dir: i % 2 ? 1 : -1, base: 34 + i * 7, factor: 1, target: 1 }
        row.addEventListener('pointerenter', () => (m.target = 0.12))
        row.addEventListener('pointerleave', () => (m.target = 1))
        return m
      })
      const measure = () => marquees.forEach((m) => (m.half = m.track.scrollWidth / 2))
      measure()
      let velocity = 0
      const vel = ScrollTrigger.create({ trigger: el, start: 'top bottom', end: 'bottom top', onUpdate: (self) => (velocity = self.getVelocity()) })
      const spin = (_t: number, deltaMs: number) => {
        const dt = Math.min(deltaMs / 1000, 1 / 30)
        velocity *= 0.92
        const boost = Math.min(Math.abs(velocity) / 350, 7)
        const skew = gsap.utils.clamp(-10, 10, velocity / -220)
        marquees.forEach((m) => {
          m.factor += (m.target - m.factor) * 0.08
          m.x += m.dir * m.base * (1 + boost) * m.factor * dt
          if (m.half) m.x = ((m.x % m.half) - m.half) % m.half
          m.track.style.transform = `translate3d(${m.x}px,0,0) skewX(${skew * m.factor}deg)`
        })
      }
      let spinning = false
      const io = new IntersectionObserver(([e]) => {
        if (e.isIntersecting && !spinning) {
          measure()
          gsap.ticker.add(spin)
          spinning = true
        } else if (!e.isIntersecting && spinning) {
          gsap.ticker.remove(spin)
          spinning = false
        }
      })
      io.observe(el)

      /* ---- cursor spotlight ---- */
      const spot = q('[data-spot]')[0] as HTMLElement
      const moveSpot = (e: PointerEvent) => {
        const r = spot.getBoundingClientRect()
        spot.style.setProperty('--sx', `${e.clientX - r.left}px`)
        spot.style.setProperty('--sy', `${e.clientY - r.top}px`)
      }
      const canHover = window.matchMedia('(hover: hover)').matches
      if (canHover) el.addEventListener('pointermove', moveSpot)

      return () => {
        io.disconnect()
        vel.kill()
        if (spinning) gsap.ticker.remove(spin)
        if (canHover) el.removeEventListener('pointermove', moveSpot)
        scrambleId++
      }
    },
    { scope: root },
  )

  return (
    <section ref={root} data-lib aria-labelledby="lib-title" className="relative h-svh overflow-hidden bg-[#07070a] text-white">
      {/* act 1 — tunnel */}
      <div className="absolute inset-0" style={{ perspective: '900px', perspectiveOrigin: '50% 50%' }}>
        <div className="absolute top-1/2 left-1/2 h-0 w-0" style={{ transformStyle: 'preserve-3d' }}>
          {tiles.map((t, i) => {
            const width = `max(${t.w}vw, ${t.w * 12}px)`
            const ratio = t.shape === 'wide' ? 0.75 : t.shape === 'tall' ? 4 / 3 : 1
            return (
              <div
                key={t.key}
                data-tile
                data-i={i}
                aria-hidden="true"
                className={`invisible absolute will-change-transform ${t.mobile ? '' : 'hidden md:block'}`}
                style={{
                  width,
                  aspectRatio: ASPECT[t.shape],
                  marginLeft: `calc(${width} / -2)`,
                  marginTop: `calc(${width} * ${ratio} / -2)`,
                  fontSize: `calc(${width} * 0.062)`,
                }}
              >
                {liveTiles[t.key]}
              </div>
            )
          })}
        </div>
      </div>

      {/* act 1 — headline with a soft legibility halo */}
      <div data-lib-copy className="pointer-events-none absolute inset-0 z-10 grid place-items-center px-6 text-center">
        <div className="relative">
          <div className="absolute inset-[-40%_-30%] -z-10 bg-[radial-gradient(closest-side,rgb(7_7_10/0.92),rgb(7_7_10/0.6)_55%,transparent)]" />
          <p className="mb-4 font-mono text-[11px] tracking-[0.25em] text-white/45 uppercase">Built in · battle-tested</p>
          <h2 id="lib-title" className="text-[clamp(2rem,4.2vw,3.6rem)] leading-[1.05] font-medium tracking-[-0.035em]">
            A stack that
            <br />
            keeps growing
          </h2>
          <p className="mx-auto mt-4 max-w-[36ch] text-[13px] leading-[1.55] text-white/55 md:text-[14px]">
            Payments, auth, AI agents, pipelines, observability — the building blocks we reuse on every build, so your
            product starts miles ahead.
          </p>
        </div>
      </div>

      {/* act 2 — the stack wall */}
      <div data-wall className="live-ui pointer-events-none absolute inset-0 z-20 flex flex-col justify-center gap-5 md:gap-6">
        <div data-wall-head className="invisible px-[5%] text-center">
          <p className="font-mono text-[11px] tracking-[0.25em] text-white/45 uppercase">The toolbox</p>
          <h3 className="display mt-3 text-[clamp(2.2rem,5vw,4.6rem)]">
            <span data-scramble>The stack,</span> <span data-scramble className="txt-grad">on tap.</span>
          </h3>
          <p className="mt-3 text-[13px] text-white/50 md:text-[14px]">Picked per project — never out of habit.</p>
        </div>

        <div className="relative mt-4 md:mt-6" style={{ perspective: '1100px' }}>
          <div data-belt className="relative flex flex-col gap-3 md:gap-4" style={{ transformOrigin: '50% 100%' }}>
            {rows.map((r, i) => (
              <div
                key={r.label}
                data-wall-row
                data-row={i}
                className="pointer-events-auto invisible flex flex-col gap-2 md:flex-row md:items-center md:gap-0"
              >
                <span className="relative z-10 flex shrink-0 items-center gap-2 px-[5%] font-mono text-[10px] tracking-[0.22em] text-white/85 uppercase md:w-[17%] md:px-0 md:pl-[3.5%] md:text-[11px]">
                  <span className="size-1.5 rounded-full" style={{ background: ROW_COLORS[i], boxShadow: `0 0 10px ${ROW_COLORS[i]}` }} />
                  {r.label}
                  <span style={{ color: ROW_COLORS[i] }}>{String(r.icons.length).padStart(2, '0')}</span>
                </span>
                <div className="mask-fade-x min-w-0 flex-1 overflow-hidden py-2">
                  <div data-track className="flex w-max gap-2.5 will-change-transform">
                    {[...r.icons, ...r.icons].map((ic, k) => (
                      <Chip key={`${ic.slug}-${k}`} icon={ic} ping={(k * 7 + i * 3) % 9 === 0 ? ((k * 1.7 + i) % 6) : undefined} />
                    ))}
                  </div>
                </div>
              </div>
            ))}
            {/* cursor spotlight (desktop) */}
            <div data-spot className="pointer-events-none absolute inset-[-10%_0] hidden md:block" />
          </div>
        </div>
      </div>
    </section>
  )
}
