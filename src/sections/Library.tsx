import { useRef } from 'react'
import { gsap, useGSAP } from '../lib/gsap'
import { bindNavTheme } from '../lib/navTheme'

/* Tile looks — gradients only (no blur filters) to keep the tunnel cheap. */
const looks = {
  chrome:
    'bg-[conic-gradient(from_200deg_at_60%_45%,#f4f4f6,#8d8f97_14%,#e6e6ea_28%,#6f7179_42%,#f2f2f5_56%,#9a9ca3_72%,#dcdce1_86%,#f4f4f6)]',
  steel:
    'bg-[linear-gradient(135deg,#c7ccd8_0%,#8fa3c9_45%,#4062b3_100%)] [background-image:repeating-linear-gradient(120deg,rgb(255_255_255/0.08)_0_1px,transparent_1px_6px),linear-gradient(135deg,#c7ccd8_0%,#8fa3c9_45%,#4062b3_100%)]',
  ember: 'bg-[#1a0a0c] [background-image:radial-gradient(45%_40%_at_45%_45%,#b91c1c_0%,rgb(127_29_29/0.4)_45%,transparent_75%)]',
  violet: 'bg-[#140a24] [background-image:radial-gradient(50%_45%_at_50%_40%,#a855f7_0%,rgb(107_33_168/0.45)_45%,transparent_75%)]',
  moss: 'bg-[#0b1a10] [background-image:radial-gradient(50%_45%_at_50%_50%,#16a34a_0%,rgb(21_128_61/0.35)_45%,transparent_75%)]',
  lime: 'bg-transparent [background-image:radial-gradient(50%_50%_at_50%_50%,#d9f99d_0%,#84cc16_35%,transparent_70%)]',
  amber: 'bg-[#170f08] [background-image:radial-gradient(40%_40%_at_50%_55%,#f59e0b_0%,rgb(180_83_9/0.4)_45%,transparent_75%)]',
  night: 'bg-[#0d1020] [background-image:radial-gradient(22%_22%_at_50%_50%,#e0e7ff_0%,rgb(129_140_248/0.4)_45%,transparent_80%)]',
  slate: 'bg-[#2a2a30]',
}

type Tile = { label: string; x: number; y: number; w: number; z: number; look: keyof typeof looks; tall?: boolean; mobile?: boolean }

/* Hand-placed so the composition never covers the headline. x/y are % of viewport from centre; w is vw. */
const tiles: Tile[] = [
  { label: 'Design tokens', x: -26, y: -22, w: 20, z: -300, look: 'steel', mobile: true },
  { label: 'Auth kit', x: 22, y: 26, w: 19, z: -700, look: 'chrome', mobile: true },
  { label: 'Payments', x: -34, y: 18, w: 9, z: -500, look: 'ember', tall: true, mobile: true },
  { label: 'AI agents', x: 40, y: -30, w: 6, z: -900, look: 'violet', tall: true, mobile: true },
  { label: 'Realtime', x: 34, y: -6, w: 7, z: -350, look: 'moss' },
  { label: '', x: 30, y: 4, w: 5, z: -200, look: 'lime' },
  { label: 'Analytics', x: -12, y: 36, w: 8, z: -1100, look: 'amber', mobile: true },
  { label: 'Search', x: 12, y: 30, w: 7, z: -1300, look: 'night' },
  { label: 'CMS', x: -40, y: -36, w: 6, z: -1500, look: 'violet' },
  { label: 'Billing', x: -6, y: -34, w: 16, z: -1700, look: 'chrome', mobile: true },
  { label: 'Feature flags', x: 28, y: 32, w: 8, z: -1900, look: 'ember' },
  { label: 'Edge cache', x: -30, y: 4, w: 12, z: -2100, look: 'steel', mobile: true },
  { label: 'Notifications', x: 38, y: 14, w: 7, z: -2300, look: 'violet', tall: true },
  { label: 'Onboarding', x: 8, y: -12, w: 5, z: -2500, look: 'slate' },
  { label: 'Media', x: -20, y: 28, w: 9, z: -2700, look: 'moss', mobile: true },
  { label: 'Chat', x: 20, y: -26, w: 10, z: -2900, look: 'night' },
]

const TRAVEL = 3400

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
          const fogIn = gsap.utils.clamp(0, 1, (z + 2900) / 900)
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
      aria-labelledby="lib-title"
      className="relative h-svh overflow-hidden bg-[#07070a] text-white"
    >
      <div className="absolute inset-0" style={{ perspective: '900px', perspectiveOrigin: '50% 50%' }}>
        <div className="absolute top-1/2 left-1/2 h-0 w-0" style={{ transformStyle: 'preserve-3d' }}>
          {tiles.map((t, i) => (
            <div
              key={i}
              data-tile
              data-i={i}
              aria-hidden="true"
              className={`invisible absolute will-change-transform ${t.mobile ? '' : 'hidden md:block'}`}
              style={{
                width: `max(${t.w}vw, ${t.w * 9}px)`,
                aspectRatio: t.tall ? '3 / 4.2' : '4 / 3',
                marginLeft: `calc(max(${t.w}vw, ${t.w * 9}px) / -2)`,
                marginTop: `calc(max(${t.w}vw, ${t.w * 9}px) * ${t.tall ? 1.4 : 0.75} / -2)`,
              }}
            >
              <div className={`relative h-full w-full overflow-hidden rounded-[10px] ${looks[t.look]}`}>
                {t.label && (
                  <span className="absolute top-2 left-2.5 font-mono text-[9px] text-white/55 mix-blend-difference md:text-[10px]">
                    {t.label}
                  </span>
                )}
              </div>
            </div>
          ))}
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
