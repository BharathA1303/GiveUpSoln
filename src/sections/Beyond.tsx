import '@fontsource/anton/latin-400.css'
import '@fontsource/instrument-serif/latin-400-italic.css'
import { useRef } from 'react'
import { gsap, useGSAP } from '../lib/gsap'
import { bindNavTheme } from '../lib/navTheme'
import { ZIP_HOLD_VH, ZIP_PULL_VH, ZIP_SPREAD_VH, ZIP_VH } from '../lib/zip'

const LIME = '#c4ff5a'

/**
 * "Never give up." — the manifesto as a zipped-up jacket.
 * Scroll pulls the zipper down the middle: a V-shaped wedge opens behind the
 * pull and shows the real Work section parked underneath, a counter reads the
 * pull 000 → 100%, then the flaps fling wide and the cover is gone.
 *
 * Perf: one clip-path on the cover + three SVG path `d`s + transforms,
 * written once per scrubbed frame. No filters, no layout reads while scrolling.
 */
export function Beyond() {
  const root = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const q = gsap.utils.selector(root)
      const el = root.current!
      bindNavTheme(el, 'dark', 'light')

      const cover = q('[data-cover]')[0] as HTMLElement
      const svgs = q<SVGSVGElement>('[data-teeth]')
      const [closedA, closedB, edgeL, edgeR] = q<SVGPathElement>('[data-tooth]')
      const pull = q('[data-pull]')[0] as HTMLElement
      const count = q('[data-count]')[0] as HTMLElement
      const left = q('[data-left]')[0] as HTMLElement
      const right = q('[data-right]')[0] as HTMLElement

      // soften the rounded top as the panel reaches the top edge
      gsap.fromTo(
        el,
        { borderTopLeftRadius: 30, borderTopRightRadius: 30 },
        { borderTopLeftRadius: 0, borderTopRightRadius: 0, ease: 'none', scrollTrigger: { trigger: el, start: 'top 40%', end: 'top top', scrub: true } },
      )

      // ── geometry ───────────────────────────────────────────────────────
      let W = 1
      let H = 1
      let aEnd = 1 // half-width of the wedge's mouth when the pull reaches the hem
      const measure = () => {
        W = el.clientWidth
        H = el.clientHeight
        aEnd = Math.min(H * 0.27, W * 0.3)
        svgs.forEach((v) => v.setAttribute('viewBox', `0 0 ${W} ${H}`))
      }
      const st = { p: 0, s: 0 } // p: pull 0→1 · s: fling-open 0→1
      let lastPct = -1
      const draw = () => {
        const cx = W / 2
        const py = st.p * H + st.s * st.s * H * 1.6 // apex; drops off the hem while flinging
        const a = st.p * aEnd + st.s * st.s * W * 2.4
        const L = cx - a
        const R = cx + a
        const lx = Math.min(0, L)
        const rx = Math.max(W, R)
        cover.style.clipPath =
          st.p <= 0.0005 ? '' : `polygon(${lx}px 0px, ${L}px 0px, ${cx}px ${py}px, ${R}px 0px, ${rx}px 0px, ${rx}px ${H}px, ${lx}px ${H}px)`
        // teeth: interlocked pair below the pull, one row along each open edge
        closedA.setAttribute('d', `M${cx - 2.6} ${py}V${H}`)
        closedB.setAttribute('d', `M${cx + 2.6} ${py}V${H}`)
        edgeL.setAttribute('d', `M${L} 0L${cx - 2} ${py}`)
        edgeR.setAttribute('d', `M${R} 0L${cx + 2} ${py}`)
        pull.style.transform = `translate3d(-50%, ${py}px, 0)`
        const pct = Math.round(st.p * 100)
        if (pct !== lastPct) {
          lastPct = pct
          count.textContent = String(pct).padStart(3, '0')
        }
        const push = st.p * 36 + st.s * 140
        left.style.transform = `translate3d(${-push}px, 0, 0)`
        right.style.transform = `translate3d(${push}px, 0, 0)`
      }
      measure()
      draw()

      // ── arrival (time-based) ──────────────────────────────────────────
      gsap
        .timeline({ scrollTrigger: { trigger: el, start: 'top 62%', toggleActions: 'play none none reverse' } })
        .fromTo(q('[data-char]'), { yPercent: 110, rotate: 7 }, { yPercent: 0, rotate: 0, duration: 1.1, ease: 'expo.out', stagger: 0.05 }, 0)
        .fromTo(
          q('[data-script]'),
          { scale: 0.6, rotate: -18, autoAlpha: 0 },
          { scale: 1, rotate: -5, autoAlpha: 1, duration: 1.1, ease: 'back.out(1.8)' },
          0.3,
        )
        .fromTo(q('[data-scribble]'), { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.9, ease: 'power2.inOut' }, 0.75)
        .fromTo(q('[data-fade]'), { y: 22, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.9, ease: 'power3.out', stagger: 0.08 }, 0.35)
        .fromTo(q('[data-teeth-in]'), { scaleY: 0 }, { scaleY: 1, duration: 1.2, ease: 'expo.inOut' }, 0.1)
        .fromTo(q('[data-pull-in]'), { y: -140, rotate: -40 }, { y: 0, rotate: 0, duration: 1.2, ease: 'elastic.out(1, 0.55)' }, 0.6)

      // ── the unzip (scrubbed, pinned) ──────────────────────────────────
      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        onUpdate: draw,
        scrollTrigger: {
          trigger: el,
          start: 'top top',
          end: () => `+=${window.innerHeight * (ZIP_HOLD_VH + ZIP_VH)}`,
          pin: true,
          scrub: 0.45,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onRefresh: () => {
            measure()
            draw()
          },
        },
      })
      tl.to({}, { duration: ZIP_HOLD_VH }, 0)
        .to(st, { p: 1, duration: ZIP_PULL_VH, ease: 'power1.in' }, ZIP_HOLD_VH)
        .to(st, { s: 1, duration: ZIP_SPREAD_VH, ease: 'power1.in' }, ZIP_HOLD_VH + ZIP_PULL_VH)
        .set(q('[data-gone]'), { autoAlpha: 0 }, ZIP_HOLD_VH + ZIP_VH)
    },
    { scope: root },
  )

  return (
    <section ref={root} id="manifesto" aria-labelledby="beyond-title" className="relative z-10 -mt-[30px] h-svh overflow-hidden rounded-t-[30px] text-white">
      {/* ================= the cover (gets unzipped) ================= */}
      <div data-cover data-gone className="absolute inset-0 overflow-hidden bg-[#150834]">
        {/* fabric: soft light + woven texture + stitched hem */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(60%_70%_at_22%_45%,rgb(124_58_237/0.45),transparent_70%),radial-gradient(45%_55%_at_85%_60%,rgb(217_70_239/0.22),transparent_70%)]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-60 [background:repeating-linear-gradient(45deg,rgb(255_255_255/0.025)_0_2px,transparent_2px_7px)]"
        />
        <div aria-hidden="true" className="absolute inset-3 rounded-[20px] border-2 border-dashed border-white/[0.09] md:inset-5 md:rounded-[26px]" />

        {/* closed teeth live inside the cover, under the copy (it sits on top on narrow screens) */}
        <div data-teeth-in aria-hidden="true" className="absolute inset-0 origin-top">
          <svg data-teeth className="absolute inset-0 h-full w-full overflow-visible" preserveAspectRatio="none">
            <path data-tooth stroke={LIME} strokeWidth="5" strokeDasharray="4 4" fill="none" />
            <path data-tooth stroke={LIME} strokeWidth="5" strokeDasharray="4 4" strokeDashoffset="4" fill="none" />
          </svg>
        </div>

        {/* left flap: the motto */}
        <div data-left className="absolute top-[15%] right-[6%] left-[6%] md:top-1/2 md:right-auto md:left-[6%] md:max-w-[40%] md:-translate-y-1/2">
          <p data-fade className="font-mono text-[10px] tracking-[0.25em] text-white/50 uppercase md:text-[11px]">
            (01) Manifesto · it&apos;s in the name
          </p>
          <h2 id="beyond-title" className="relative mt-3 md:mt-5">
            <span className="sr-only">Never give up.</span>
            <span
              aria-hidden="true"
              className="block overflow-hidden font-['Anton'] text-[clamp(5.2rem,25vw,8rem)] leading-[0.86] uppercase md:text-[clamp(6rem,12.5vw,15rem)]"
            >
              {'Never'.split('').map((c, i) => (
                <span key={i} data-char className="inline-block">
                  {c}
                </span>
              ))}
            </span>
            <span
              aria-hidden="true"
              data-script
              className="relative ml-[6%] block w-max font-['Instrument_Serif'] text-[clamp(4rem,19vw,6.4rem)] leading-[0.9] italic md:-mt-[0.12em] md:text-[clamp(4.6rem,9.5vw,11.5rem)]"
              style={{ color: LIME }}
            >
              give up.
              <svg viewBox="0 0 200 24" fill="none" className="absolute right-[2%] -bottom-[0.06em] h-[0.16em] w-[86%] overflow-visible">
                <path
                  data-scribble
                  d="M4 16C46 6 118 3 196 10C150 12 92 15 58 21"
                  stroke="#fff"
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
          <p data-fade className="mt-6 max-w-[38ch] text-[13px] leading-[1.6] text-white/65 md:mt-8 md:text-[15px]">
            <span className="text-white">The name&apos;s a promise, not a mood.</span> Stalled sprint, spaghetti code, launch stuck in limbo — we zip in,
            design, engineer and ship it. One crew, every layer.
          </p>
        </div>

        {/* right flap: the pull counter */}
        <div data-right className="absolute right-[6%] bottom-[11%] text-right md:top-1/2 md:bottom-auto md:w-[min(38%,560px)] md:-translate-y-1/2">
          <p data-fade className="font-mono text-[10px] tracking-[0.25em] text-white/50 uppercase md:text-[11px]">
            Unzipping · our work
          </p>
          <p data-fade className="mt-1 font-['Anton'] text-[clamp(4.6rem,24vw,7rem)] leading-[0.95] tabular-nums md:text-[clamp(7rem,15vw,18rem)]">
            <span data-count>000</span>
            <span className="text-[0.3em]" style={{ color: LIME }}>
              %
            </span>
          </p>
        </div>

        <p className="absolute right-[6%] bottom-[4.5%] hidden font-mono text-[10px] tracking-[0.25em] text-white/40 uppercase md:block">
          GiveUp Solutions · built to ship
        </p>
      </div>

      {/* ================= the zipper ================= */}
      <div data-gone aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div data-teeth-in className="absolute inset-0 origin-top">
          <svg data-teeth className="absolute inset-0 h-full w-full overflow-visible" preserveAspectRatio="none">
            {/* open edges: drawn above the cut */}
            <path data-tooth stroke={LIME} strokeWidth="5" strokeDasharray="4 4" fill="none" />
            <path data-tooth stroke={LIME} strokeWidth="5" strokeDasharray="4 4" fill="none" />
          </svg>
        </div>
      </div>
      <div data-pull data-gone aria-hidden="true" className="pointer-events-none absolute top-0 left-1/2 will-change-transform">
        <div data-pull-in className="origin-top">
          <div className="zp-swing flex origin-top flex-col items-center">
            {/* slider body */}
            <div className="relative -mt-1 h-[30px] w-[22px] rounded-[6px] shadow-[0_6px_14px_-4px_rgb(0_0_0/0.6)]" style={{ background: LIME }}>
              <span className="absolute inset-x-[5px] top-[6px] h-[3px] rounded-full bg-black/25" />
            </div>
            {/* pull tab */}
            <div className="-mt-[2px] grid h-[44px] w-[18px] place-items-center rounded-[9px] border-[3px] bg-[#150834]" style={{ borderColor: LIME }}>
              <span className="h-[18px] w-[4px] rounded-full" style={{ background: LIME }} />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
