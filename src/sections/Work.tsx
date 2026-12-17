import { useRef } from 'react'
import { gsap, useGSAP } from '../lib/gsap'
import { bindNavTheme } from '../lib/navTheme'

/* Placeholder case studies — swap for real client work. */
const projects = [
  {
    n: '01',
    slug: 'ledgerly.app',
    year: '2025',
    title: 'Ledgerly',
    tags: 'Fintech · Mobile',
    art: 'bg-[#170a2c] [background-image:radial-gradient(55%_40%_at_62%_32%,#d8b4fe_0%,#9333ea_35%,transparent_70%),radial-gradient(60%_55%_at_18%_85%,#a21caf_0%,transparent_65%)]',
  },
  {
    n: '02',
    slug: 'pulse.ai',
    year: '2025',
    title: 'Pulse AI',
    tags: 'AI · SaaS',
    art: 'bg-[#0c1120] [background-image:radial-gradient(circle_at_50%_40%,#ffffff_0%,#c7d2fe_6%,rgb(99_102_241/0.35)_18%,transparent_34%),repeating-radial-gradient(circle_at_50%_40%,rgb(255_255_255/0.07)_0_1px,transparent_1px_9px)]',
  },
  {
    n: '03',
    slug: 'orbitly.store',
    year: '2024',
    title: 'Orbitly',
    tags: 'Commerce · 3D · Web',
    art: 'bg-[#110a20] [background-image:radial-gradient(60%_22%_at_62%_70%,#a855f7_0%,rgb(126_34_206/0.5)_45%,transparent_75%),radial-gradient(80%_40%_at_30%_10%,rgb(76_29_149/0.7)_0%,transparent_70%)]',
  },
  {
    n: '04',
    slug: 'hearth.health',
    year: '2025',
    title: 'Hearth',
    tags: 'Health · Product',
    art: 'bg-[#150c07] [background-image:radial-gradient(38%_32%_at_70%_66%,#fbbf24_0%,#b45309_40%,transparent_72%),radial-gradient(50%_40%_at_10%_20%,rgb(120_53_15/0.5)_0%,transparent_70%)]',
  },
  {
    n: '05',
    slug: 'nimbus.cloud',
    year: '2026',
    title: 'Nimbus',
    tags: 'Cloud · DevOps',
    art: 'bg-[#06181a] [background-image:radial-gradient(55%_38%_at_50%_40%,#5eead4_0%,#0d9488_38%,transparent_72%)]',
  },
]

/**
 * Selected Work — pinned horizontal gallery. The card nearest the
 * centre scales up; the rest settle smaller (as in the reference).
 */
export function Work() {
  const root = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const q = gsap.utils.selector(root)
      const el = root.current!
      const track = q('[data-track]')[0] as HTMLElement
      const cards = q('[data-wcard]') as HTMLElement[]
      bindNavTheme(el, 'dark', 'dark')

      const distance = () => Math.max(0, track.scrollWidth - window.innerWidth)

      // Layout-cached maths (offsetLeft + track x) — no per-frame rect reads
      const focus = () => {
        const mid = window.innerWidth / 2
        const reach = window.innerWidth * 0.55
        const tx = Number(gsap.getProperty(track, 'x'))
        cards.forEach((c) => {
          const d = Math.abs(c.offsetLeft + c.offsetWidth / 2 + tx - mid)
          const t = 1 - gsap.utils.clamp(0, 1, d / reach)
          gsap.set(c, { scale: 0.76 + t * 0.24 })
          c.dataset.active = t > 0.75 ? 'true' : 'false'
        })
      }

      gsap.fromTo(
        track,
        { x: 0 },
        {
          x: () => -distance(),
          ease: 'none',
          scrollTrigger: {
            trigger: el,
            start: 'top top',
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 1,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onRefresh: focus,
          },
          onUpdate: focus,
        },
      )

      gsap.from(q('[data-wlabel]'), {
        y: 16,
        autoAlpha: 0,
        duration: 1,
        ease: 'expo.out',
        scrollTrigger: { trigger: el, start: 'top 70%', toggleActions: 'play none none reverse' },
      })
    },
    { scope: root },
  )

  return (
    <section ref={root} id="our-work" aria-labelledby="work-title" className="relative -mt-[100svh] h-svh overflow-hidden bg-[#08070c] text-white">
      <div data-wlabel className="absolute top-[13%] right-[5%] left-[5%] flex items-baseline justify-between md:right-[3.5%] md:left-[3.5%]">
        <h2 id="work-title" className="font-mono text-[10px] tracking-[0.25em] text-white/45 uppercase md:text-[11px]">
          Selected work
        </h2>
        <span className="font-mono text-[10px] tracking-[0.2em] text-white/30 md:text-[11px]">(0{projects.length})</span>
      </div>

      <div className="absolute inset-x-0 top-[20%] bottom-[6%] flex items-center">
        <ul data-track className="flex items-center gap-[3vw] pr-[12vw] pl-[5vw] will-change-transform md:gap-[1.6vw] md:pl-[3.5vw]">
          {projects.map((p) => (
            <li key={p.n} data-wcard data-active="false" className="group shrink-0 origin-center will-change-transform">
              <a
                href="#our-work"
                className="relative flex h-[min(110vw,62svh)] w-[78vw] flex-col overflow-hidden rounded-[18px] border border-white/[0.06] p-4 md:h-[min(27vw,58svh)] md:w-[36vw] md:p-5"
              >
                <div className="absolute inset-0 overflow-hidden">
                  <div className={`animate-drift absolute inset-[-12%] ${p.art}`} />
                  <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_45%,rgb(8_7_12/0.75))]" />
                </div>
                <div className="relative z-10 flex items-center justify-between font-mono text-[10px] text-white/60 md:text-[11px]">
                  <span>
                    <span className="mr-2 rounded bg-white/10 px-1.5 py-0.5 text-white/70">#{p.n.slice(1)}</span>
                    {p.slug}
                  </span>
                  <span className="text-white/40">{p.year}</span>
                </div>
                <div className="relative z-10 mt-auto flex items-end justify-between gap-3">
                  <div>
                    <h3 className="text-[clamp(1.8rem,3vw,3rem)] leading-none font-medium tracking-[-0.035em]">{p.title}</h3>
                    <p className="mt-2 text-[11px] text-white/50 md:text-[12px]">{p.tags}</p>
                  </div>
                  <span className="translate-y-1 text-[11px] whitespace-nowrap text-white/75 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100 group-data-[active=true]:translate-y-0 group-data-[active=true]:opacity-100">
                    View project →
                  </span>
                </div>
              </a>
            </li>
          ))}

          {/* archive card */}
          <li data-wcard data-active="false" className="shrink-0 origin-center will-change-transform">
            <div className="flex h-[min(80vw,44svh)] w-[64vw] flex-col items-center justify-center rounded-[18px] border border-white/[0.07] bg-[#111018] p-6 text-center md:h-[min(19vw,40svh)] md:w-[22vw]">
              <span className="font-mono text-[10px] tracking-[0.2em] text-white/35">
                0{projects.length} / 0{projects.length}
              </span>
              <p className="mt-3 text-[clamp(1.4rem,2vw,2rem)] leading-[1.1] font-medium tracking-[-0.03em]">
                See the
                <br />
                full archive
              </p>
              <a
                href="#lets-cook"
                className="mt-5 rounded-lg border border-white/10 bg-white/[0.06] px-3.5 py-2 text-[12px] text-white/85 transition-colors hover:bg-white/[0.12]"
              >
                Open archive →
              </a>
            </div>
          </li>
        </ul>
      </div>
    </section>
  )
}
