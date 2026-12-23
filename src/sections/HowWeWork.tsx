import '@fontsource/anton/latin-400.css'
import '@fontsource/instrument-serif/latin-400-italic.css'
import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import { gsap, ScrollTrigger, useGSAP } from '../lib/gsap'
import { bindNavTheme } from '../lib/navTheme'
import { BRIEF_EMAIL, WHATSAPP } from '../lib/brief'

const anton = "font-['Anton'] uppercase"
const serif = "font-['Instrument_Serif'] italic normal-case"
const ACCENT = '#ff5a36'
const STEP_MS = 6.5

const STEPS = [
  { title: 'Send the brief', when: 'Day 0', text: 'Four quick taps on our brief page. What you need, rough budget, when you want it.' },
  { title: 'Talk it through', when: 'Within 24h', text: 'A real person from the crew replies and books a free 30-minute call. No sales script.' },
  { title: 'Plan & fixed quote', when: 'Day 2–3', text: 'Clear scope, a week-by-week timeline and one fixed price. You approve before we build.' },
  { title: 'Build in sprints', when: 'Weekly', text: 'Short sprints with a live demo every Friday. You see progress, not status reports.' },
  { title: 'Launch & care', when: 'Go live', text: 'We ship, watch it closely after launch and stay on for fixes, updates and growth.' },
] as const

/**
 * "How we work" — the homepage hand-off to /lets-cook/.
 * Five steps on the left drive a small "project room" app window on the right.
 * Steps auto-advance while the section is on screen (paused on hover/focus), or click to jump.
 * Perf: only the active panel is mounted; everything animates transform/opacity.
 */
export function HowWeWork() {
  const root = useRef<HTMLElement>(null)
  const [active, setActive] = useState(0)
  const fill = useRef<gsap.core.Tween | null>(null)
  const flags = useRef({ inView: false, hover: false, reduce: false })

  const sync = () => {
    const t = fill.current
    if (!t) return
    const f = flags.current
    if (f.inView && !f.hover && !f.reduce) t.resume()
    else t.pause()
  }

  useGSAP(
    () => {
      const el = root.current!
      const q = gsap.utils.selector(root)
      bindNavTheme(el, 'light', 'dark')
      flags.current.reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      ScrollTrigger.create({
        trigger: el,
        start: 'top 75%',
        end: 'bottom 25%',
        onToggle: (s) => {
          flags.current.inView = s.isActive
          sync()
        },
      })
      if (flags.current.reduce) return
      gsap
        .timeline({ defaults: { ease: 'expo.out' }, scrollTrigger: { trigger: el, start: 'top 72%', toggleActions: 'play none none none' } })
        .fromTo(q('[data-hw-line] > span'), { yPercent: 110 }, { yPercent: 0, duration: 1.1, stagger: 0.08 }, 0)
        .fromTo(q('[data-hw-in]'), { y: 24, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.9, stagger: 0.06, clearProps: 'transform,opacity,visibility' }, 0.2)
        .fromTo(q('[data-hw-win]'), { y: 60, rotateX: 12, autoAlpha: 0 }, { y: 0, rotateX: 0, autoAlpha: 1, duration: 1.3, clearProps: 'transform' }, 0.3)
    },
    { scope: root },
  )

  // Progress bar of the active step; when it fills, move on.
  useEffect(() => {
    const bar = root.current?.querySelector(`[data-hw-bar="${active}"]`)
    if (!bar) return
    fill.current = gsap.fromTo(
      bar,
      { scaleX: 0 },
      { scaleX: 1, duration: STEP_MS, ease: 'none', paused: true, onComplete: () => setActive((a) => (a + 1) % STEPS.length) },
    )
    sync()
    return () => {
      fill.current?.kill()
      fill.current = null
      gsap.set(bar, { scaleX: 0 })
    }
  }, [active])

  // Animate the freshly mounted panel's pieces in.
  useLayoutEffect(() => {
    if (flags.current.reduce) return
    const panel = root.current?.querySelector('[data-hw-panel]')
    if (!panel) return
    const ctx = gsap.context(() => {
      gsap.fromTo(panel, { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 0.5, ease: 'power3.out' })
      gsap.fromTo(panel.querySelectorAll('[data-it]'), { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.6, stagger: 0.07, delay: 0.1, ease: 'power3.out' })
      gsap.fromTo(panel.querySelectorAll('[data-grow]'), { scaleX: 0 }, { scaleX: 1, duration: 0.9, stagger: 0.08, delay: 0.35, ease: 'expo.out' })
      gsap.fromTo(panel.querySelectorAll('[data-rise]'), { scaleY: 0 }, { scaleY: 1, duration: 0.8, stagger: 0.04, delay: 0.3, ease: 'expo.out' })
      gsap.fromTo(panel.querySelectorAll('[data-pop]'), { scale: 0.4, autoAlpha: 0 }, { scale: 1, autoAlpha: 1, duration: 0.6, delay: 1.1, ease: 'back.out(2.2)' })
      const card = panel.querySelector('[data-move]')
      const slot = panel.querySelector('[data-slot]')
      if (card && slot)
        gsap.delayedCall(1.5, () => {
          const a = card.getBoundingClientRect()
          const b = slot.getBoundingClientRect()
          gsap.to(card, { x: b.left - a.left, y: b.top - a.top, rotation: 0, duration: 0.9, ease: 'power3.inOut' })
          gsap.fromTo(card, { rotation: 0 }, { rotation: 3, duration: 0.3, yoyo: true, repeat: 1, ease: 'sine.inOut' })
        })
    }, panel)
    return () => ctx.revert()
  }, [active])

  const hover = (v: boolean) => {
    flags.current.hover = v
    sync()
  }

  return (
    <section ref={root} id="lets-cook" aria-labelledby="hw-title" className="relative bg-frame p-2.5 md:p-3">
      <div className="relative overflow-hidden rounded-[22px] bg-[#fbfaf7] text-[#111017] md:rounded-[30px]">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[linear-gradient(#11101708_1px,transparent_1px),linear-gradient(90deg,#11101708_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:radial-gradient(70%_60%_at_70%_40%,#000,transparent)]" />
        <div aria-hidden="true" className="pointer-events-none absolute -top-40 right-[-10%] h-[520px] w-[620px] rounded-full bg-[radial-gradient(closest-side,#ff5a3622,transparent)]" />

        <div className="relative mx-auto max-w-[1320px] px-5 pt-24 pb-10 md:px-[5%] md:pt-32 md:pb-14">
          {/* ---------- heading ---------- */}
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p data-hw-in className="font-mono text-[10px] tracking-[0.28em] text-[#111017]/50 uppercase md:text-[11px]">
                How we work · brief to launch
              </p>
              <h2 id="hw-title" className={`${anton} mt-4 text-[clamp(2.6rem,5.4vw,5.2rem)] leading-[0.92] lg:whitespace-nowrap`}>
                <span data-hw-line className="block overflow-hidden pb-1"><span className="block">From idea to launch,</span></span>
                <span data-hw-line className="block overflow-hidden pb-2">
                  <span className="block">
                    <span className={`${serif} text-[1.05em] tracking-normal`} style={{ color: ACCENT }}>minus</span> the guesswork.
                  </span>
                </span>
              </h2>
            </div>
            <p data-hw-in className="max-w-[400px] text-[15px] leading-relaxed text-[#111017]/65 md:text-base">
              Five clear steps, one fixed price and a demo every week. You always know what&apos;s being built, by whom and when it lands.
            </p>
          </div>

          {/* ---------- steps + project room ---------- */}
          <div className="mt-12 grid gap-8 md:mt-16 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-14">
            <ol
              className="order-2 flex flex-col lg:order-1"
              onMouseEnter={() => hover(true)}
              onMouseLeave={() => hover(false)}
              onFocus={() => hover(true)}
              onBlur={() => hover(false)}
            >
              {STEPS.map((s, i) => {
                const on = i === active
                return (
                  <li key={s.title} data-hw-in className="border-t border-[#111017]/10 last:border-b">
                    <button
                      type="button"
                      onClick={() => setActive(i)}
                      aria-current={on ? 'step' : undefined}
                      className="group relative w-full py-4 text-left md:py-5"
                    >
                      <span className="flex items-baseline gap-4">
                        <span className={`font-mono text-[11px] transition-colors ${on ? 'text-[#ff5a36]' : 'text-[#111017]/35'}`}>0{i + 1}</span>
                        <span className={`flex-1 text-lg font-semibold tracking-tight transition-colors md:text-[22px] ${on ? 'text-[#111017]' : 'text-[#111017]/45 group-hover:text-[#111017]/80'}`}>
                          {s.title}
                        </span>
                        <span className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] tracking-wider uppercase transition-colors ${on ? 'border-[#111017] bg-[#111017] text-white' : 'border-[#111017]/15 text-[#111017]/45'}`}>
                          {s.when}
                        </span>
                      </span>
                      <span className={`grid transition-[grid-template-rows] duration-500 ease-out ${on ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
                        <span className="overflow-hidden">
                          <span className={`block max-w-[440px] pt-2 pl-[30px] text-[15px] leading-relaxed text-[#111017]/60 transition-opacity duration-500 ${on ? 'opacity-100' : 'opacity-0'}`}>
                            {s.text}
                          </span>
                        </span>
                      </span>
                      <span aria-hidden="true" className="absolute inset-x-0 -top-px h-[2px] overflow-hidden">
                        <span data-hw-bar={i} className="block h-full origin-left scale-x-0 bg-[#ff5a36]" />
                      </span>
                    </button>
                  </li>
                )
              })}
            </ol>

            {/* project room window */}
            <div className="order-1 [perspective:1400px] lg:order-2" onMouseEnter={() => hover(true)} onMouseLeave={() => hover(false)}>
              <div data-hw-win className="overflow-hidden rounded-2xl border border-[#111017]/10 bg-white shadow-[0_40px_80px_-40px_rgb(17_16_23/0.35),0_2px_6px_rgb(17_16_23/0.05)]">
                <div className="flex items-center gap-3 border-b border-[#111017]/8 bg-[#f6f5f1] px-4 py-3">
                  <span className="flex gap-1.5" aria-hidden="true">
                    <i className="size-2.5 rounded-full bg-[#ff5f57]" />
                    <i className="size-2.5 rounded-full bg-[#febc2e]" />
                    <i className="size-2.5 rounded-full bg-[#28c840]" />
                  </span>
                  <span className="mx-auto truncate rounded-md bg-white px-3 py-1 font-mono text-[10.5px] text-[#111017]/50 md:text-[11px]">
                    project room · your idea
                  </span>
                  <span className="hidden font-mono text-[10px] text-[#111017]/40 sm:block">step {active + 1}/5</span>
                </div>
                <div className="relative h-[360px] p-5 sm:h-[380px] md:p-7">
                  <div key={active} data-hw-panel className="h-full">
                    <Panel i={active} />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* ---------- CTA ---------- */}
          <div data-hw-in className="mt-12 flex flex-col gap-6 rounded-2xl bg-[#111017] p-6 text-white md:mt-16 md:flex-row md:items-center md:justify-between md:p-8">
            <div>
              <p className="text-xl font-semibold tracking-tight md:text-2xl">Got an idea? Step one takes two minutes.</p>
              <p className="mt-1.5 text-sm text-white/55">Free first call · Fixed quote before any work · Reply within 24 hours</p>
            </div>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
              <a
                href="/lets-cook/"
                className="group inline-flex items-center gap-2 rounded-full bg-[#c4ff5a] px-6 py-3.5 text-sm font-semibold text-[#111017] transition-transform duration-300 hover:-translate-y-0.5"
              >
                Start your brief
                <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">→</span>
              </a>
              <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="text-sm text-white/70 underline-offset-4 transition-colors hover:text-white hover:underline">
                WhatsApp
              </a>
              <a href={`mailto:${BRIEF_EMAIL}`} className="text-sm text-white/70 underline-offset-4 transition-colors hover:text-white hover:underline">
                Email
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

const Label = ({ children }: { children: ReactNode }) => (
  <p data-it className="font-mono text-[10px] tracking-[0.2em] text-[#111017]/45 uppercase">{children}</p>
)

const Check = () => (
  <svg viewBox="0 0 16 16" className="size-4 shrink-0" aria-hidden="true">
    <circle cx="8" cy="8" r="8" fill="#16a34a" />
    <path d="M4.5 8.3l2.2 2.2 4.8-4.9" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

function Panel({ i }: { i: number }) {
  if (i === 0)
    return (
      <div className="flex h-full flex-col">
        <Label>Inbox · new brief</Label>
        <div data-it className="mt-4 rounded-xl border border-[#ff5a36]/30 bg-[#fff6f3] p-4">
          <div className="flex items-center gap-3">
            <span className="grid size-9 place-items-center rounded-full bg-[#111017] text-xs font-semibold text-white">YO</span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold">Booking app for our clinic</p>
              <p className="truncate text-xs text-[#111017]/50">You · just now</p>
            </div>
            <span data-pop className="rounded-full bg-[#ff5a36] px-2 py-0.5 text-[10px] font-semibold text-white">NEW</span>
          </div>
          <div className="mt-3 flex flex-wrap gap-1.5">
            {['Web app', 'Mobile app', 'Budget: Comfy', 'This quarter'].map((t) => (
              <span key={t} data-it className="rounded-md bg-white px-2 py-1 text-[11px] text-[#111017]/70 ring-1 ring-[#111017]/8">{t}</span>
            ))}
          </div>
        </div>
        {[
          ['Store revamp + SEO', '2d ago'],
          ['Internal dashboard', '4d ago'],
        ].map(([t, d]) => (
          <div key={t} data-it className="mt-2.5 flex items-center gap-3 rounded-xl px-4 py-3 opacity-60 ring-1 ring-[#111017]/6">
            <span className="size-7 rounded-full bg-[#111017]/8" />
            <p className="flex-1 truncate text-sm">{t}</p>
            <span className="text-[11px] text-[#111017]/45">{d}</span>
          </div>
        ))}
        <p data-it className="mt-auto flex items-center gap-2 text-xs text-[#111017]/55">
          <Check /> Got it. A human reads every brief.
        </p>
      </div>
    )

  if (i === 1) {
    const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri']
    return (
      <div className="flex h-full flex-col">
        <Label>Calendar · discovery call</Label>
        <div className="mt-4 grid grid-cols-5 gap-2">
          {days.map((d, di) => (
            <div key={d} data-it className="flex flex-col gap-1.5">
              <p className="text-center text-[11px] font-medium text-[#111017]/50">{d}</p>
              {[0, 1, 2].map((s) => {
                const pick = di === 1 && s === 1
                const busy = (di + s) % 3 === 0
                return (
                  <span
                    key={s}
                    {...(pick ? { 'data-pop': '' } : {})}
                    className={`grid h-9 place-items-center rounded-lg text-[10.5px] ${pick ? 'bg-[#111017] font-semibold text-white' : busy ? 'bg-[#111017]/5 text-[#111017]/25 line-through' : 'text-[#111017]/55 ring-1 ring-[#111017]/10'}`}
                  >
                    {['10:00', '11:30', '16:00'][s]}
                  </span>
                )
              })}
            </div>
          ))}
        </div>
        <div data-it className="mt-auto rounded-xl bg-[#f6f5f1] p-4">
          <p className="text-sm font-semibold">Call booked · Tue 11:30 · 30 min</p>
          <ul className="mt-2 space-y-1 text-xs text-[#111017]/60">
            <li>· What problem the app solves</li>
            <li>· Who uses it and how</li>
            <li>· Must-haves for version one</li>
          </ul>
        </div>
      </div>
    )
  }

  if (i === 2) {
    const rows = [
      ['Design', 0, 30],
      ['Build', 22, 60],
      ['Test', 70, 18],
      ['Launch', 86, 14],
    ] as const
    return (
      <div className="flex h-full flex-col">
        <Label>Proposal · v1</Label>
        <div className="mt-4 space-y-2">
          {['Patient booking + reminders', 'Admin dashboard', 'Android & iOS app'].map((t) => (
            <p key={t} data-it className="flex items-center gap-2.5 text-sm">
              <Check /> {t}
            </p>
          ))}
        </div>
        <div className="mt-5 space-y-2.5">
          {rows.map(([n, l, w]) => (
            <div key={n} data-it className="flex items-center gap-3">
              <span className="w-14 text-[11px] text-[#111017]/50">{n}</span>
              <span className="relative h-2.5 flex-1 rounded-full bg-[#111017]/6">
                <span data-grow className="absolute inset-y-0 origin-left rounded-full bg-[#111017]" style={{ left: `${l}%`, width: `${w}%` }} />
              </span>
            </div>
          ))}
          <div data-it className="flex justify-between pl-[68px] font-mono text-[9.5px] text-[#111017]/35">
            <span>wk 1</span><span>wk 4</span><span>wk 8</span>
          </div>
        </div>
        <div data-it className="mt-auto flex items-center justify-between rounded-xl border border-dashed border-[#111017]/20 px-4 py-3">
          <div>
            <p className="text-[11px] text-[#111017]/50">One fixed price</p>
            <p className="text-sm font-semibold">No hourly surprises</p>
          </div>
          <span data-pop className="-rotate-6 rounded-md border-2 border-[#16a34a] px-2 py-0.5 font-mono text-[11px] font-bold tracking-widest text-[#16a34a]">APPROVED</span>
        </div>
      </div>
    )
  }

  if (i === 3) {
    const cols = [
      ['To do', ['Push reminders', 'Clinic settings']],
      ['Doing', []],
      ['Done', ['Login & signup', 'Booking flow']],
    ] as const
    return (
      <div className="flex h-full flex-col">
        <div className="flex items-center justify-between">
          <Label>Sprint 3 · board</Label>
          <span data-it className="font-mono text-[10px] text-[#111017]/45">Demo · Fri 4pm</span>
        </div>
        <div className="mt-4 grid flex-1 grid-cols-3 gap-2 sm:gap-3">
          {cols.map(([n, cards], ci) => (
            <div key={n} data-it className={`relative flex flex-col gap-2 rounded-xl bg-[#f6f5f1] p-2 sm:p-2.5 ${ci === 0 ? 'z-10' : ''}`}>
              <p className="px-1 text-[11px] font-medium text-[#111017]/50">{n}</p>
              {ci === 1 && <span data-slot aria-hidden="true" className="h-[46px] rounded-lg border border-dashed border-[#111017]/15" />}
              {cards.map((c) => (
                <span key={c} className={`rounded-lg bg-white p-2.5 text-[11.5px] ring-1 ring-[#111017]/8 ${ci === 2 ? 'text-[#111017]/50 line-through' : ''}`}>{c}</span>
              ))}
              {ci === 0 && (
                <span data-move className="relative h-[46px] rounded-lg bg-white p-2.5 text-[11.5px] font-medium shadow-[0_8px_20px_-8px_rgb(17_16_23/0.35)] ring-1 ring-[#ff5a36]/50">
                  Payments
                  <span className="mt-2 block h-1 rounded-full bg-[#ff5a36]/80" />
                </span>
              )}
            </div>
          ))}
        </div>
        <div data-it className="mt-4">
          <div className="flex justify-between text-[11px] text-[#111017]/55"><span>Sprint progress</span><span>72%</span></div>
          <span className="mt-1.5 block h-2 rounded-full bg-[#111017]/6">
            <span data-grow className="block h-full w-[72%] origin-left rounded-full bg-[#ff5a36]" />
          </span>
        </div>
      </div>
    )
  }

  const bars = [62, 70, 66, 80, 74, 88, 84, 92, 90, 97, 95, 99]
  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center justify-between">
        <Label>Release · production</Label>
        <span data-pop className="flex items-center gap-1.5 rounded-full bg-[#16a34a]/10 px-2.5 py-1 text-[11px] font-semibold text-[#16a34a]">
          <span className="relative flex size-2">
            <span className="absolute inset-0 animate-ping rounded-full bg-[#16a34a] opacity-60" />
            <span className="relative size-2 rounded-full bg-[#16a34a]" />
          </span>
          Live
        </span>
      </div>
      <div className="mt-4 space-y-1.5 rounded-xl bg-[#111017] p-4 font-mono text-[11px] leading-relaxed text-white/70">
        <p data-it><span className="text-[#c4ff5a]">✓</span> tests passed (148)</p>
        <p data-it><span className="text-[#c4ff5a]">✓</span> build ready in 41s</p>
        <p data-it><span className="text-[#c4ff5a]">✓</span> app store review approved</p>
        <p data-it><span className="text-[#c4ff5a]">→</span> deployed to your-domain.com</p>
      </div>
      <div className="mt-auto">
        <div data-it className="flex justify-between text-[11px] text-[#111017]/55"><span>Weekly active users</span><span>after launch</span></div>
        <div className="mt-2 flex h-20 items-end gap-1.5">
          {bars.map((h, k) => (
            <span key={k} data-rise className="flex-1 origin-bottom rounded-t-[4px] bg-[#111017]" style={{ height: `${h}%`, opacity: 0.25 + (k / bars.length) * 0.75 }} />
          ))}
        </div>
      </div>
    </div>
  )
}
