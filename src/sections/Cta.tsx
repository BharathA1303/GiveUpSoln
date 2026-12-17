import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { gsap, useGSAP } from '../lib/gsap'
import { bindNavTheme } from '../lib/navTheme'

const ChromeStar = lazy(() => import('../three/ChromeStar'))

/**
 * "Let's cook something legendary" — violet CTA panel inset in the light
 * frame, with a chrome 3D star. WebGL loads lazily and only renders while
 * the panel is on screen.
 */
export function Cta() {
  const root = useRef<HTMLElement>(null)
  const [mounted, setMounted] = useState(false)
  const [visible, setVisible] = useState(false)

  // Load + run the 3D star only when the section is near / in view
  useEffect(() => {
    const el = root.current
    if (!el) return
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) setMounted(true)
        setVisible(e.isIntersecting)
      },
      { rootMargin: '300px 0px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  useGSAP(
    () => {
      const q = gsap.utils.selector(root)
      const el = root.current!
      bindNavTheme(el, 'dark', 'dark')

      const tl = gsap.timeline({
        defaults: { ease: 'expo.out' },
        scrollTrigger: { trigger: el, start: 'top 55%', toggleActions: 'play none none reverse' },
      })
      tl.from(q('[data-cta-line]'), { yPercent: 110, duration: 1.3, stagger: 0.09 })
        .from(q('[data-cta-in]'), { y: 20, autoAlpha: 0, duration: 1, stagger: 0.1 }, 0.4)
        .from(q('[data-cta-star]'), { scale: 0.6, autoAlpha: 0, rotation: -20, duration: 1.8 }, 0.1)

      // gentle parallax on the star while the panel scrolls
      gsap.to(q('[data-cta-star]'), {
        yPercent: -10,
        ease: 'none',
        scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true },
      })
    },
    { scope: root },
  )

  const lines = [
    { t: "Let's", dim: false },
    { t: 'cook', dim: false },
    { t: 'something', dim: true },
    { t: 'legendary', dim: true },
  ]

  return (
    <section ref={root} id="lets-cook" aria-labelledby="cta-title" className="relative bg-frame p-2.5 md:p-3">
      <div className="relative h-[100svh] min-h-[640px] overflow-hidden rounded-[22px] bg-[#2a0a74] md:rounded-[30px]">
        {/* violet field — pure CSS, no second shader */}
        <div className="absolute inset-0 bg-[radial-gradient(55%_60%_at_8%_0%,#9333ea_0%,transparent_70%),radial-gradient(60%_45%_at_32%_112%,#e9d5ff_0%,rgb(192_132_252/0.55)_35%,transparent_70%),linear-gradient(160deg,#4c1d95_0%,#3b0fa0_40%,#24086a_100%)]" />

        {/* chrome star */}
        <div
          data-cta-star
          aria-hidden="true"
          className="absolute inset-x-0 top-[4%] h-[58%] md:inset-y-0 md:right-0 md:left-[28%] md:h-full"
        >
          {mounted && (
            <Suspense fallback={null}>
              <ChromeStar active={visible} />
            </Suspense>
          )}
        </div>

        <div className="relative z-10 flex h-full flex-col justify-end p-[7%] text-white md:justify-start md:pt-[11%] md:pl-[8%]">
          <h2 id="cta-title" className="display text-[clamp(3rem,13vw,4.6rem)] leading-[0.95] font-semibold md:text-[clamp(3rem,5.6vw,6.4rem)]">
            {lines.map((l) => (
              <span key={l.t} className="block overflow-hidden pb-[0.04em]">
                <span data-cta-line className={`block ${l.dim ? 'text-[rgb(216_196_255/0.66)]' : ''}`}>
                  {l.t}
                </span>
              </span>
            ))}
          </h2>
          <p data-cta-in className="mt-6 max-w-[30ch] text-[14px] leading-[1.55] text-white/80 md:max-w-[26ch]">
            Bring the idea — we&apos;ll handle design, code and launch. Your first sprint can start this week.
          </p>
          <div data-cta-in className="mt-6">
            <a
              href="mailto:hello@giveup.solutions"
              className="group inline-flex items-center gap-2 rounded-xl bg-white px-4 py-3 text-sm font-medium text-ink transition-transform hover:scale-[1.03]"
            >
              Start a project
              <span className="transition-transform group-hover:translate-x-0.5">→</span>
            </a>
          </div>
          <p data-cta-in className="mt-5 max-w-[26ch] text-[12px] leading-[1.5] text-white/60">
            Free discovery call · Reply within 24 hours
          </p>
        </div>
      </div>
    </section>
  )
}
