import { useRef } from 'react'
import { gsap, ScrollTrigger, useGSAP } from '../lib/gsap'
import { bindNavTheme } from '../lib/navTheme'
import { liveTiles, type LiveTileKey } from '../components/LiveTiles'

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

/* Hand-placed: early (near) tiles sit around the edges so the headline stays clear. */
const tiles: Tile[] = [
  { key: 'analytics', x: -29, y: -22, w: 17, z: -250, shape: 'wide', mobile: true },
  { key: 'auth', x: 27, y: 20, w: 12.5, z: -650, shape: 'tall', mobile: true },
  { key: 'payments', x: -32, y: 22, w: 13.5, z: -500, shape: 'square', mobile: true },
  { key: 'ai', x: 33, y: -24, w: 13, z: -950, shape: 'tall', mobile: true },
  { key: 'flags', x: 37, y: 4, w: 12, z: -1200, shape: 'square' },
  { key: 'search', x: -6, y: 33, w: 17, z: -1400, shape: 'wide', mobile: true },
  { key: 'realtime', x: -36, y: -32, w: 15, z: -1600, shape: 'wide' },
  { key: 'notifications', x: 14, y: -31, w: 12.5, z: -1800, shape: 'tall' },
  { key: 'edge', x: 31, y: 30, w: 11, z: -2000, shape: 'square', mobile: true },
  { key: 'billing', x: -31, y: 6, w: 13, z: -2200, shape: 'square' },
  { key: 'frontend', x: 12, y: 27, w: 14, z: -2400, shape: 'wide', mobile: true },
  { key: 'onboarding', x: 36, y: -8, w: 11.5, z: -2600, shape: 'tall' },
  { key: 'tokens', x: -20, y: -30, w: 16, z: -2800, shape: 'wide', mobile: true },
  { key: 'backend', x: -14, y: 24, w: 14, z: -3000, shape: 'wide', mobile: true },
  { key: 'media', x: 22, y: -18, w: 15, z: -3200, shape: 'wide' },
]

const TRAVEL = 3900
const FAR = -3400

/**
 * "A stack that keeps growing" — tiles fly out of the dark toward the
 * camera as you scroll, while the headline holds the centre.
 */
export function Library() {
  const root = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const q = gsap.utils.selector(root)
      const el = root.current!
      const nodes = q('[data-tile]') as HTMLElement[]
      bindNavTheme(el, 'dark', 'dark')
      // Only run the tiles' CSS animations while the section is on screen
      ScrollTrigger.create({ trigger: el, start: 'top bottom', end: 'bottom top', toggleClass: 'is-live' })

      const state = { p: 0 }
      const apply = () => {
        const vw = window.innerWidth
        const vh = window.innerHeight
        const mobile = vw < 768
        nodes.forEach((n) => {
          const i = Number(n.dataset.i)
          const t = tiles[i]
          const z = t.z + state.p * TRAVEL
          // fog in from the distance, fade as it passes the camera
          const fogIn = gsap.utils.clamp(0, 1, (z - FAR) / 900)
          const fogOut = 1 - gsap.utils.clamp(0, 1, (z - 350) / 350)
          const o = fogIn * fogOut
          n.style.opacity = String(o)
          n.style.visibility = o < 0.01 ? 'hidden' : 'visible'
          const sx = mobile ? 1.35 : 1
          n.style.transform = `translate3d(${(t.x / 100) * vw * sx}px, ${(t.y / 100) * vh}px, ${z}px)`
        })
      }
      apply()

      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: el,
          start: 'top top',
          end: () => `+=${window.innerHeight * 3}`,
          pin: true,
          scrub: 1,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onRefresh: apply,
        },
      })
      tl.to(state, { p: 1, duration: 10, onUpdate: apply }, 0)
        .fromTo(q('[data-lib-copy]'), { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: 1.4, ease: 'power2.out' }, 0.8)
        .to(q('[data-lib-copy]'), { autoAlpha: 0, filter: 'blur(6px)', duration: 1.2, ease: 'power2.in' }, 7.6)
    },
    { scope: root },
  )

  return (
    <section
      ref={root}
      data-lib
      aria-labelledby="lib-title"
      className="relative h-svh overflow-hidden bg-[#07070a] text-white"
    >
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
                  // every widget is sized in em → scales with its tile
                  fontSize: `calc(${width} * 0.062)`,
                }}
              >
                {liveTiles[t.key]}
              </div>
            )
          })}
        </div>
      </div>

      <div data-lib-copy className="pointer-events-none absolute inset-0 z-10 grid place-items-center px-6 text-center">
        <div>
          <h2 id="lib-title" className="text-[clamp(2rem,4.2vw,3.6rem)] leading-[1.05] font-medium tracking-[-0.035em]">
            A stack that
            <br />
            keeps growing
          </h2>
          <p className="mx-auto mt-4 max-w-[34ch] text-[13px] leading-[1.55] text-white/45 md:text-[14px]">
            Components, templates and integrations we reuse on every build — so your product starts miles ahead.
          </p>
        </div>
      </div>
    </section>
  )
}
