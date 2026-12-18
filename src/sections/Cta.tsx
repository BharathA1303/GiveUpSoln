import { useEffect, useMemo, useRef, useState, type FormEvent, type ReactNode } from 'react'
import { gsap, useGSAP } from '../lib/gsap'
import { bindNavTheme } from '../lib/navTheme'
import { Sparkle } from '../components/Sparkle'

/**
 * Orders are delivered by Netlify Forms (form name "order", registered in
 * index.html). Set the destination inbox in Netlify → Site → Forms →
 * Form notifications. This address is only used as a fallback mailto link.
 */
const FALLBACK_EMAIL = 'hello@giveup.solutions'

const stroke = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.7, strokeLinecap: 'round', strokeLinejoin: 'round' } as const

type Dish = { id: string; name: string; course: string; icon: ReactNode }

/** Per-dish badge colours: [light, deep] */
const HUE: Record<string, [string, string]> = {
  web: ['#7dd3fc', '#2563eb'],
  mobile: ['#c4b5fd', '#7c3aed'],
  ai: ['#f9a8d4', '#db2777'],
  design: ['#fdba74', '#ea580c'],
  cloud: ['#99f6e4', '#0d9488'],
  growth: ['#bef264', '#16a34a'],
}

const MENU: Dish[] = [
  { id: 'web', name: 'Web app', course: 'main', icon: <svg viewBox="0 0 24 24" {...stroke}><rect x="3" y="4" width="18" height="16" rx="3" /><path d="M3 9h18" /></svg> },
  { id: 'mobile', name: 'Mobile app', course: 'to go', icon: <svg viewBox="0 0 24 24" {...stroke}><rect x="7" y="2.5" width="10" height="19" rx="2.5" /><path d="M11 18.5h2" /></svg> },
  { id: 'ai', name: 'AI agent', course: "chef's special", icon: <svg viewBox="0 0 24 24" {...stroke}><path d="M12 3c.5 4.2 2.8 6.5 7 7-4.2.5-6.5 2.8-7 7-.5-4.2-2.8-6.5-7-7 4.2-.5 6.5-2.8 7-7Z" /></svg> },
  { id: 'design', name: 'Brand & UI', course: 'plating', icon: <svg viewBox="0 0 24 24" {...stroke}><path d="m15 5 4 4M4 20l1-5L16 4l4 4L9 19l-5 1Z" /></svg> },
  { id: 'cloud', name: 'Cloud setup', course: 'slow-cooked', icon: <svg viewBox="0 0 24 24" {...stroke}><path d="M7 18a4 4 0 0 1-.5-7.97A6 6 0 0 1 18 9a4.5 4.5 0 0 1-.5 9H7Z" /></svg> },
  { id: 'growth', name: 'Ads & growth', course: 'extra hot', icon: <svg viewBox="0 0 24 24" {...stroke}><path d="M3 17l6-6 4 4 8-8M15 7h6v6" /></svg> },
]

const HEAT = ['mild', 'spicy', 'unhinged'] as const
const SERVE = ['asap', 'this quarter', 'just browsing'] as const

type Step = 'menu' | 'details'
type Status = 'idle' | 'sending' | 'sent' | 'error'
type Guest = { name: string; email: string; phone: string; idea: string }

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const validate = (g: Guest) => ({
  name: g.name.trim().length >= 2 ? '' : 'Tell us what to call you',
  email: EMAIL_RE.test(g.email.trim()) ? '' : 'We need a real email to reply',
  phone: !g.phone.trim() || /^[+\d][\d\s()-]{6,18}$/.test(g.phone.trim()) ? '' : 'That number looks off',
})

/** Three-bar heat meter */
function Meter({ level, on }: { level: number; on: boolean }) {
  return (
    <span className="flex items-end gap-[2px]" aria-hidden="true">
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          className="w-[3px] rounded-full transition-colors"
          style={{ height: 5 + i * 3, background: i <= level ? (on ? '#ff5a36' : 'rgb(255 255 255 / 0.55)') : 'rgb(255 255 255 / 0.15)' }}
        />
      ))}
    </span>
  )
}

/**
 * "Let's cook" — a two-step order:
 *   01 pick dishes (services) → 02 add your details → the ticket prints it all
 *   → "Send the order" delivers it to the GiveUp inbox via Netlify Forms.
 */
export function Cta() {
  const root = useRef<HTMLElement>(null)
  const stepRef = useRef<HTMLDivElement>(null)
  const totalRef = useRef<HTMLDivElement>(null)
  const [picked, setPicked] = useState<string[]>(['web', 'ai'])
  const [heat, setHeat] = useState<(typeof HEAT)[number]>('spicy')
  const [serve, setServe] = useState<(typeof SERVE)[number]>('this quarter')
  const [step, setStep] = useState<Step>('menu')
  const [guest, setGuest] = useState<Guest>({ name: '', email: '', phone: '', idea: '' })
  const [touched, setTouched] = useState(false)
  const [status, setStatus] = useState<Status>('idle')
  const [toast, setToast] = useState<{ n: number; kind: 'ok' | 'test' | 'error' } | null>(null)

  const order = useMemo(() => {
    const d = new Date()
    const date = d.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: '2-digit' }).toUpperCase()
    const time = d.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })
    const no = `GU-${1000 + ((d.getDate() * 37 + d.getHours() * 11 + d.getMinutes()) % 9000)}`
    return { date, time, no }
  }, [])

  const dishes = MENU.filter((m) => picked.includes(m.id))
  const errors = validate(guest)
  const valid = !errors.name && !errors.email && !errors.phone
  const sent = status === 'sent'

  // any change to the order reopens the ticket
  const reopen = () => status !== 'sending' && setStatus('idle')
  const toggle = (id: string) => {
    reopen()
    setPicked((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]))
  }
  const setField = (k: keyof Guest) => (v: string) => {
    reopen()
    setGuest((g) => ({ ...g, [k]: v }))
  }

  const goDetails = () => {
    setStep('details')
    // phones: bring the form into view
    if (window.matchMedia('(max-width: 767px)').matches)
      requestAnimationFrame(() => stepRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }))
  }

  /* ---- step swap animation ----
     Animates the wrapper itself (never the entrance-animated children) and
     only on a real step change — safe under StrictMode's double effects. */
  const prevStep = useRef<Step>(step)
  useEffect(() => {
    if (prevStep.current === step) return
    prevStep.current = step
    const el = stepRef.current
    if (!el) return
    gsap.fromTo(
      el,
      { x: step === 'details' ? 36 : -36, autoAlpha: 0 },
      { x: 0, autoAlpha: 1, duration: 0.55, ease: 'expo.out', overwrite: 'auto', clearProps: 'transform,opacity,visibility' },
    )
    // anything that was mid-entrance settles to its final state
    gsap.set(el.querySelectorAll('[data-k-in],[data-dish]'), { clearProps: 'transform,opacity,visibility' })
    if (step === 'details') (el.querySelector('input') as HTMLInputElement | null)?.focus({ preventScroll: true })
  }, [step])

  // tick the total when it changes
  useEffect(() => {
    if (totalRef.current) gsap.fromTo(totalRef.current, { clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0% 0 0)', duration: 0.5, ease: 'steps(12)' })
  }, [dishes.length])

  // auto-hide toast
  useEffect(() => {
    if (!toast) return
    const id = window.setTimeout(() => setToast(null), toast.kind === 'error' ? 8000 : 5000)
    return () => window.clearTimeout(id)
  }, [toast])

  useGSAP(
    () => {
      const q = gsap.utils.selector(root)
      const el = root.current!
      bindNavTheme(el, 'dark', 'dark')

      const io = new IntersectionObserver(([e]) => el.classList.toggle('is-live', e.isIntersecting))
      io.observe(el)

      const mm = gsap.matchMedia()
      // desktop: one entrance, exactly as before
      mm.add('(min-width: 768px)', () => {
        gsap
          .timeline({ defaults: { ease: 'expo.out' }, scrollTrigger: { trigger: el, start: 'top 65%', toggleActions: 'play none none reverse' } })
          .from(q('[data-k-line]'), { yPercent: 110, duration: 1.2, stagger: 0.08 })
          .from(q('[data-k-in]'), { y: 18, autoAlpha: 0, duration: 0.9, stagger: 0.06 }, 0.25)
          .from(q('[data-dish]'), { y: 18, autoAlpha: 0, duration: 0.8, stagger: 0.04 }, 0.35)
          .from(q('[data-ticket]'), { yPercent: -102, duration: 1.6, ease: 'steps(20)' }, 0.4)
      })
      // phones: the ticket sits far below the menu, so each part animates
      // when IT scrolls into view (before, it printed off screen)
      mm.add('(max-width: 767px)', () => {
        const once = (t: Element, start = 'top 85%') => ({ trigger: t, start, toggleActions: 'play none none none' })
        gsap
          .timeline({ defaults: { ease: 'expo.out' }, scrollTrigger: once(el, 'top 75%') })
          .from(q('[data-k-line]'), { yPercent: 110, duration: 1, stagger: 0.08 })
          .from(q('[data-k-in]'), { y: 14, autoAlpha: 0, duration: 0.8, stagger: 0.05 }, 0.2)
          .from(q('[data-dish]'), { y: 14, autoAlpha: 0, duration: 0.6, stagger: 0.035 }, 0.3)
        const ticketWrap = q('[data-ticket-wrap]')[0]
        gsap.from(q('[data-ticket]'), { yPercent: -102, duration: 1.4, ease: 'steps(18)', scrollTrigger: once(ticketWrap, 'top 80%') })
      })

      return () => io.disconnect()
    },
    { scope: root },
  )

  const submit = async (e?: FormEvent) => {
    e?.preventDefault()
    if (step === 'menu') return goDetails()
    setTouched(true)
    if (!valid) {
      const bad = root.current?.querySelector<HTMLInputElement>('[aria-invalid="true"]')
      bad?.focus()
      gsap.fromTo(root.current!.querySelector('[data-send]'), { x: -8 }, { x: 0, duration: 0.5, ease: 'elastic.out(1.4, 0.3)' })
      return
    }
    const honey = (root.current?.querySelector('input[name="bot-field"]') as HTMLInputElement | null)?.value
    if (honey) return
    setStatus('sending')
    const body = new URLSearchParams({
      'form-name': 'order',
      order: order.no,
      name: guest.name.trim(),
      email: guest.email.trim(),
      phone: guest.phone.trim(),
      idea: guest.idea.trim(),
      services: dishes.map((d) => d.name).join(', ') || 'Surprise me',
      heat,
      serve,
    })
    try {
      if (import.meta.env.DEV) {
        // Netlify Forms only exist on the deployed site — simulate locally.
        await new Promise((r) => setTimeout(r, 900))
        console.info('[GiveUp] Test mode — order not sent. Payload:', Object.fromEntries(body))
      } else {
        const res = await fetch('/', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: body.toString() })
        if (!res.ok) throw new Error(String(res.status))
      }
      setStatus('sent')
      setToast({ n: Date.now(), kind: import.meta.env.DEV ? 'test' : 'ok' })
      const bell = root.current?.querySelector('[data-bell]')
      if (bell) gsap.fromTo(bell, { rotation: -24 }, { rotation: 0, duration: 1.1, ease: 'elastic.out(1.4, 0.25)' })
    } catch {
      setStatus('error')
      setToast({ n: Date.now(), kind: 'error' })
    }
  }

  const mailto = `mailto:${FALLBACK_EMAIL}?subject=${encodeURIComponent(`Order ${order.no}`)}&body=${encodeURIComponent(
    `Services: ${dishes.map((d) => d.name).join(', ')}\nHeat: ${heat}\nServe: ${serve}\n\nName: ${guest.name}\nPhone: ${guest.phone}\n\n${guest.idea}`,
  )}`

  const inputCls =
    'w-full rounded-xl border bg-white/[0.04] px-3.5 py-3 text-[16px] text-white placeholder:text-white/30 outline-none transition-colors focus:border-white/40 focus:bg-white/[0.07] md:text-[14px]'

  const sendLabel =
    step === 'menu'
      ? 'Next: your details'
      : status === 'sending'
        ? 'Sending to the kitchen…'
        : sent
          ? 'Order up — we’ll be in touch'
          : status === 'error'
            ? 'Didn’t go through — retry'
            : 'Send the order'
  const sendSub =
    step === 'menu'
      ? `${dishes.length || 'No'} dish${dishes.length === 1 ? '' : 'es'} picked · takes 20 seconds`
      : sent
        ? `#${order.no} · reply within 24h`
        : valid
          ? 'Free call · reply within 24h'
          : 'Add your name & email first'

  return (
    <section ref={root} id="lets-cook" aria-labelledby="cta-title" className="kitchen relative bg-frame p-2.5 md:p-3">
      <div className="relative overflow-hidden rounded-[22px] bg-[#12081f] text-white md:rounded-[30px]">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(70%_55%_at_50%_118%,rgb(255_90_54/0.38),rgb(219_39_119/0.2)_45%,transparent_75%),radial-gradient(40%_50%_at_0%_0%,rgb(124_58_237/0.3),transparent_70%)]" />

        {/* toast — pinned to the screen bottom on phones, panel corner on desktop */}
        {toast && (
          <div
            key={toast.n}
            role="status"
            className="k-toast fixed inset-x-3 bottom-4 z-50 flex items-center gap-3 rounded-2xl border border-white/10 bg-[#1d1030] py-2.5 pr-4 pl-2.5 shadow-[0_20px_40px_-16px_rgb(0_0_0/0.8)] md:absolute md:inset-x-auto md:top-7 md:right-7 md:bottom-auto md:z-30 md:bg-[#1d1030]/95"
          >
            <span className={`grid size-9 shrink-0 place-items-center rounded-xl text-ink ${toast.kind === 'error' ? 'bg-[#ff5a36]' : 'bg-[#22c55e]'}`}>
              <svg viewBox="0 0 24 24" className="size-5" {...stroke} strokeWidth={2.4}>
                <path d={toast.kind === 'error' ? 'M12 7v6M12 17h.01' : 'm5 12 5 5 9-10'} />
              </svg>
            </span>
            <span className="min-w-0">
              {toast.kind === 'error' ? (
                <>
                  <span className="block text-[13px] font-semibold">The kitchen didn’t get that</span>
                  <a href={mailto} className="block text-[11px] text-white/70 underline underline-offset-2">
                    Email the order instead →
                  </a>
                </>
              ) : (
                <>
                  <span className="block text-[13px] font-semibold">Order #{order.no} is in the kitchen</span>
                  <span className="block text-[11px] text-white/55">
                    {toast.kind === 'test' ? 'Test mode — orders send once the site is live' : `We’ll reply to ${guest.email} within 24h`}
                  </span>
                </>
              )}
            </span>
          </div>
        )}

        <div className="relative grid items-center gap-10 px-5 pt-20 pb-8 md:grid-cols-[1.25fr_1fr] md:gap-12 md:px-[6%] md:pt-24 md:pb-10">
          {/* ---------------- left ---------------- */}
          <div className="min-w-0">
            <h2 id="cta-title" className="display text-[clamp(2.4rem,5vw,5rem)]">
              <span className="block overflow-hidden pb-[0.06em]">
                <span data-k-line className="block">Bring the idea.</span>
              </span>
              <span className="block overflow-hidden pb-[0.1em]">
                <span data-k-line className="block">
                  We bring <span className="txt-grad">the heat.</span>
                </span>
              </span>
            </h2>

            {/* step rail */}
            <ol data-k-in className="mt-7 flex items-center gap-1.5 font-mono text-[9px] tracking-[0.12em] whitespace-nowrap uppercase md:gap-2 md:text-[10px] md:tracking-[0.2em]">
              {[
                { k: 'menu', l: 'Pick dishes' },
                { k: 'details', l: 'Your details' },
                { k: 'sent', l: 'Order up' },
              ].map((s, i) => {
                const on = (s.k === 'menu' && step === 'menu') || (s.k === 'details' && step === 'details' && !sent) || (s.k === 'sent' && sent)
                const done = (s.k === 'menu' && step === 'details') || (s.k === 'details' && sent)
                return (
                  <li key={s.k} className="flex items-center gap-2">
                    {i > 0 && <span className={`h-px w-4 transition-colors md:w-8 ${done || on ? 'bg-[#ff5a36]' : 'bg-white/15'}`} />}
                    <button
                      type="button"
                      disabled={s.k !== 'menu' || step === 'menu'}
                      onClick={() => setStep('menu')}
                      className={`flex items-center gap-1 whitespace-nowrap transition-colors md:gap-1.5 ${on ? 'text-white' : done ? 'text-[#ff8a6b]' : 'text-white/35'}`}
                    >
                      <span className={`grid size-4 place-items-center rounded-full text-[8px] ${on ? 'bg-[#ff5a36] text-white' : done ? 'bg-[#ff5a36]/25' : 'border border-white/20'}`}>
                        {done ? '✓' : i + 1}
                      </span>
                      {/* phones: only the current step is named */}
                      <span className={on ? '' : 'hidden md:inline'}>{s.l}</span>
                    </button>
                  </li>
                )
              })}
            </ol>

            <form id="order-form" name="order" noValidate onSubmit={submit}>
              <input type="hidden" name="form-name" value="order" />
              <p className="hidden" aria-hidden="true">
                <label>
                  Leave empty <input name="bot-field" tabIndex={-1} autoComplete="off" />
                </label>
              </p>

              <div ref={stepRef} className="mt-6 scroll-mt-24">
                {step === 'menu' ? (
                  <>
                    <p data-k-in className="font-mono text-[10px] leading-none tracking-[0.25em] text-white/40 uppercase">The menu · tap to add</p>
                    <ul className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3">
                      {MENU.map((m) => {
                        const on = picked.includes(m.id)
                        return (
                          <li key={m.id} data-dish>
                            <button
                              type="button"
                              aria-pressed={on}
                              onClick={() => toggle(m.id)}
                              className={`group flex w-full items-center gap-2 rounded-xl border px-2 py-2 text-left transition-[background-color,border-color,color] duration-200 md:gap-2.5 md:px-2.5 ${
                                on ? 'border-transparent bg-white text-ink' : 'border-white/10 bg-white/[0.03] text-white/85 hover:border-white/25'
                              }`}
                            >
                              <span
                                data-on={on}
                                className="dish-badge relative grid size-7 shrink-0 place-items-center rounded-[10px] md:size-8 [&_svg]:relative [&_svg]:size-[16px]"
                                style={{ ['--h1' as string]: HUE[m.id][0], ['--h2' as string]: HUE[m.id][1] }}
                              >
                                {m.icon}
                              </span>
                              <span className="min-w-0 flex-1 text-[12.5px] leading-tight font-medium md:truncate md:text-[13px]">{m.name}</span>
                              <span data-on={on} className="dish-check grid size-4 shrink-0 place-items-center rounded-full md:size-[18px]" style={{ ['--h2' as string]: HUE[m.id][1] }}>
                                <svg viewBox="0 0 24 24" className="size-2.5" {...stroke} strokeWidth={3.5}>
                                  <path d="m5 12 5 5 9-10" pathLength="1" />
                                </svg>
                              </span>
                            </button>
                          </li>
                        )
                      })}
                    </ul>

                    <div data-k-in className="mt-6 flex flex-col gap-4 sm:flex-row sm:gap-8">
                      <fieldset>
                        <legend className="font-mono text-[10px] tracking-[0.25em] text-white/40 uppercase">Heat</legend>
                        <div className="mt-2 flex gap-1.5">
                          {HEAT.map((h, i) => (
                            <button
                              key={h}
                              type="button"
                              aria-pressed={heat === h}
                              onClick={() => (reopen(), setHeat(h))}
                              className={`flex items-center gap-2 rounded-full border px-3 py-1.5 text-[12px] transition-colors ${
                                heat === h ? 'border-[#ff5a36] bg-[#ff5a36]/15 text-white' : 'border-white/10 text-white/55 hover:text-white'
                              }`}
                            >
                              <Meter level={i} on={heat === h} />
                              {h}
                            </button>
                          ))}
                        </div>
                      </fieldset>
                      <fieldset>
                        <legend className="font-mono text-[10px] tracking-[0.25em] text-white/40 uppercase">Serve</legend>
                        <div className="mt-2 flex flex-wrap gap-1.5">
                          {SERVE.map((s) => (
                            <button
                              key={s}
                              type="button"
                              aria-pressed={serve === s}
                              onClick={() => (reopen(), setServe(s))}
                              className={`rounded-full border px-3 py-1.5 text-[12px] transition-colors ${
                                serve === s ? 'border-white bg-white text-ink' : 'border-white/10 text-white/55 hover:text-white'
                              }`}
                            >
                              {s}
                            </button>
                          ))}
                        </div>
                      </fieldset>
                    </div>

                    <button
                      type="button"
                      onClick={goDetails}
                      className="group mt-7 inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.06] py-2 pr-2 pl-5 text-[14px] font-semibold transition-colors hover:bg-white/[0.12]"
                    >
                      Next: your details
                      <span className="grid size-8 place-items-center rounded-full bg-[#ff5a36] transition-transform group-hover:translate-x-1">→</span>
                    </button>
                  </>
                ) : (
                  <>
                                        <div className="grid gap-3 sm:grid-cols-2">
                      <Field label="Your name" error={touched ? errors.name : ''}>
                        <input
                          name="name"
                          autoComplete="name"
                          placeholder="Alex Rivera"
                          value={guest.name}
                          maxLength={80}
                          onChange={(e) => setField('name')(e.target.value)}
                          aria-invalid={touched && !!errors.name}
                          className={`${inputCls} ${touched && errors.name ? 'border-[#ff5a36]/70' : 'border-white/12'}`}
                        />
                      </Field>
                      <Field label="Email" error={touched ? errors.email : ''}>
                        <input
                          name="email"
                          type="email"
                          inputMode="email"
                          autoComplete="email"
                          placeholder="you@company.com"
                          value={guest.email}
                          maxLength={120}
                          onChange={(e) => setField('email')(e.target.value)}
                          aria-invalid={touched && !!errors.email}
                          className={`${inputCls} ${touched && errors.email ? 'border-[#ff5a36]/70' : 'border-white/12'}`}
                        />
                      </Field>
                      <Field label="Phone / WhatsApp" hint="optional" error={touched ? errors.phone : ''}>
                        <input
                          name="phone"
                          type="tel"
                          inputMode="tel"
                          autoComplete="tel"
                          placeholder="+91 98765 43210"
                          value={guest.phone}
                          maxLength={20}
                          onChange={(e) => setField('phone')(e.target.value)}
                          aria-invalid={touched && !!errors.phone}
                          className={`${inputCls} ${touched && errors.phone ? 'border-[#ff5a36]/70' : 'border-white/12'}`}
                        />
                      </Field>
                      <Field label="The idea in one line" hint="optional">
                        <input
                          name="idea"
                          placeholder="An app that…"
                          value={guest.idea}
                          maxLength={160}
                          onChange={(e) => setField('idea')(e.target.value)}
                          className={`${inputCls} border-white/12`}
                        />
                      </Field>
                    </div>
                    <div className="mt-6 flex flex-wrap items-center gap-3">
                      <button type="button" onClick={() => setStep('menu')} className="rounded-full border border-white/12 px-4 py-2.5 text-[13px] text-white/70 transition-colors hover:text-white">
                        ← Back to menu
                      </button>
                      <p className="text-[11px] text-white/40">Only used to reply to you. No spam, ever.</p>
                    </div>
                  </>
                )}
              </div>
            </form>
          </div>

          {/* ---------------- right: ticket ---------------- */}
          <div className="flex justify-center md:justify-end">
            <div data-ticket-wrap className="w-full max-w-[330px]">
              <div className="relative z-20 mx-[-12px] h-3.5 rounded-full bg-[#05030a] shadow-[inset_0_2px_6px_rgb(0_0_0/0.9),0_1px_0_rgb(255_255_255/0.08)]" />
              <div className="relative -mt-1.5 overflow-hidden pb-6">
                <div data-ticket>
                  <div>
                    <article aria-live="polite" aria-label="Your order" className="ticket relative bg-[#fbfaf6] px-5 pt-6 pb-7 font-mono text-[11px] text-ink">
                      <p className="flex items-center justify-center gap-1.5 text-[12px] font-bold tracking-[0.2em]">
                        <Sparkle className="size-3 text-violet-600" /> GIVEUP KITCHEN
                      </p>
                      <div className="mt-3 flex justify-between text-[10px] text-ink/55">
                        <span>#{order.no}</span>
                        <span>
                          {order.date} · {order.time}
                        </span>
                      </div>

                      {/* guest block — prints as they type */}
                      {step === 'details' && (
                        <>
                          <Rule />
                          <div className="space-y-1">
                            <Line k="GUEST" v={guest.name || '· · ·'} dim={!guest.name} />
                            <Line k="EMAIL" v={guest.email || '· · ·'} dim={!guest.email} lower />
                            {guest.phone && <Line k="PHONE" v={guest.phone} />}
                            {guest.idea && <p className="print-line pt-1 text-[10px] leading-snug text-ink/70 italic">“{guest.idea}”</p>}
                          </div>
                        </>
                      )}

                      <Rule />
                      <ul className="min-h-[56px] space-y-1.5">
                        {dishes.length === 0 && <li className="py-4 text-center text-ink/40">pick from the menu</li>}
                        {dishes.map((d) => (
                          <li key={d.id} className="print-line flex items-baseline gap-2">
                            <span className="font-bold">1×</span>
                            <span className="font-semibold uppercase">{d.name}</span>
                            <span className="mx-1 flex-1 translate-y-[-3px] border-b border-dotted border-ink/30" />
                            <span className="text-ink/50">{d.course}</span>
                          </li>
                        ))}
                      </ul>
                      <Rule />
                      <Line k="HEAT" v={heat} />
                      <Line k="SERVE" v={serve} />
                      <Rule thick />

                      <div ref={totalRef} className="flex items-baseline justify-between text-[12px] font-bold">
                        <span>TOTAL</span>
                        <span>{dishes.length ? `${dishes.length} dish${dishes.length > 1 ? 'es' : ''} → 1 legend` : '—'}</span>
                      </div>

                      {sent && (
                        <div className="mt-4 flex justify-center">
                          <span className="stamp-in rounded-md border-[3px] border-[#ff5a36] px-3 py-1 text-[17px] font-bold tracking-[0.15em] whitespace-nowrap text-[#ff5a36]">
                            ORDER UP
                          </span>
                        </div>
                      )}

                      <div className="barcode-ink mt-4 h-7" />
                      <p className="mt-3 text-center text-[10px] font-semibold tracking-[0.15em]">THANK YOU FOR NOT GIVING UP</p>

                    </article>
                  </div>
                </div>
              </div>

              {/* send */}
              <button
                type="submit"
                form="order-form"
                data-send
                data-sent={sent}
                data-ready={step === 'details' && valid}
                disabled={status === 'sending'}
                className="k-send group relative -mt-1 flex w-full items-center gap-3 overflow-hidden rounded-full bg-white p-1.5 pl-5 text-left text-ink disabled:cursor-wait"
              >
                <span className="k-fill pointer-events-none absolute inset-0 rounded-full bg-[#22c55e]" />
                <span className="relative flex-1">
                  <span className="k-label block text-[14px] font-semibold">{sendLabel}</span>
                  <span className="block text-[10.5px] text-ink/55">{sendSub}</span>
                </span>
                <span
                  data-bell
                  className={`relative grid size-10 origin-top place-items-center rounded-full text-white transition-colors ${
                    step === 'menu' ? 'bg-[#ff5a36]' : 'bg-ink group-hover:bg-[#ff5a36]'
                  }`}
                >
                  {status === 'sending' ? (
                    <span className="size-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                  ) : sent ? (
                    <svg viewBox="0 0 24 24" className="size-5" {...stroke} strokeWidth={2.4}>
                      <path d="m5 12 5 5 9-10" />
                    </svg>
                  ) : step === 'menu' ? (
                    <span className="text-[16px] transition-transform group-hover:translate-x-0.5">→</span>
                  ) : (
                    <svg viewBox="0 0 24 24" className="size-[18px] transition-transform group-hover:-rotate-12" {...stroke} strokeWidth={1.9}>
                      <path d="M4 17h16M6 17a6 6 0 0 1 12 0M12 8V6M10 6h4" />
                    </svg>
                  )}
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* order rail */}
        <div className="relative border-t border-white/[0.07] py-3">
          <div className="mask-fade-x overflow-hidden">
            <div className="animate-ticker flex w-max gap-10 font-mono text-[10px] tracking-[0.28em] whitespace-nowrap text-white/35 uppercase [animation-duration:50s]">
              {Array.from({ length: 2 }).flatMap((_, r) =>
                ['now serving', 'web', 'mobile', 'ai agents', 'brand & ui', 'cloud', 'ads & growth', 'automation'].map((w, i) => (
                  <span key={`${r}-${i}`} className="flex items-center gap-10">
                    <span className={i === 0 ? 'text-[#ff5a36]' : ''}>{w}</span>
                    <span className="text-white/20">✦</span>
                  </span>
                )),
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function Field({ label, hint, error, children }: { label: string; hint?: string; error?: string; children: ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 flex items-baseline justify-between font-mono text-[10px] tracking-[0.18em] text-white/50 uppercase">
        {label}
        {hint && <span className="text-white/30 normal-case tracking-normal">{hint}</span>}
      </span>
      {children}
      <span className={`mt-1 block min-h-[14px] text-[11px] text-[#ff8a6b] transition-opacity ${error ? 'opacity-100' : 'opacity-0'}`}>{error}</span>
    </label>
  )
}

function Rule({ thick = false }: { thick?: boolean }) {
  return <div className={`my-3 border-ink/40 ${thick ? 'border-t-2 border-double' : 'border-t border-dashed'}`} />
}

function Line({ k, v, dim = false, lower = false }: { k: string; v: string; dim?: boolean; lower?: boolean }) {
  return (
    <div className="flex items-baseline gap-2 py-0.5 text-[10.5px]">
      <span className="shrink-0 text-ink/55">{k}</span>
      <span className="mx-1 flex-1 translate-y-[-3px] border-b border-dotted border-ink/25" />
      <span className={`max-w-[62%] truncate font-semibold ${lower ? '' : 'uppercase'} ${dim ? 'text-ink/30' : ''}`}>{v}</span>
    </div>
  )
}
