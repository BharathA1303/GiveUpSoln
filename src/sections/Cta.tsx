import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react'
import { gsap, useGSAP } from '../lib/gsap'
import { bindNavTheme } from '../lib/navTheme'

/**
 * Briefs are delivered by Netlify Forms (form name "order", registered in
 * index.html). Netlify → Site → Forms → Form notifications → Email:
 * devbharath2513@gmail.com. Every answer is its own field, plus a
 * pre-formatted "summary" block, so the email arrives structured.
 */
const BRIEF_EMAIL = 'devbharath2513@gmail.com'

const SERVICES = [
  { key: 'W', label: 'Web app', sub: 'sites · SaaS · dashboards', color: '#7dd3fc' },
  { key: 'M', label: 'Mobile app', sub: 'iOS · Android', color: '#c4b5fd' },
  { key: 'A', label: 'AI agent', sub: 'chatbots · copilots · RAG', color: '#f9a8d4' },
  { key: 'D', label: 'UI / UX', sub: 'flows · prototypes', color: '#fde68a' },
  { key: 'C', label: 'Cloud & DevOps', sub: 'deploys · scaling', color: '#99f6e4' },
  { key: 'B', label: 'Brand & posters', sub: 'identity · creatives', color: '#fdba74' },
  { key: 'G', label: 'Growth & Ads', sub: 'Google · Meta ads', color: '#bef264' },
  { key: 'F', label: 'Automation', sub: 'n8n · workflows', color: '#fca5a5' },
] as const

const BUDGETS = ['Tight', 'Comfy', 'Go big', 'Not sure']
const TIMELINES = ['ASAP', 'This month', 'This quarter', 'Flexible']

/** Unique per brief: GU-YYMMDD-XXXXX (date + 5 random base-32 chars ≈ 33M combos a day). */
function newBriefId() {
  const d = new Date()
  const ymd = `${String(d.getFullYear()).slice(2)}${String(d.getMonth() + 1).padStart(2, '0')}${String(d.getDate()).padStart(2, '0')}`
  const abc = '23456789ABCDEFGHJKLMNPQRSTUVWXYZ'
  const rnd = Array.from(crypto.getRandomValues(new Uint8Array(5)), (b) => abc[b % 32]).join('')
  return `GU-${ymd}-${rnd}`
}

type Status = 'idle' | 'sending' | 'sent' | 'error'
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

/**
 * "Press what you need" — the brief is a keyboard. Services are chunky
 * keycaps (multi-select, the real keyboard works too), budget + timeline are
 * small key rows, and ENTER sends it. Motion = CSS transitions on press +
 * a one-shot entrance. No loops, no scroll-driven paint.
 */
export function Cta() {
  const root = useRef<HTMLElement>(null)
  const [picked, setPicked] = useState<string[]>([])
  const [budget, setBudget] = useState<string | null>(null)
  const [timeline, setTimeline] = useState<string | null>(null)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [idea, setIdea] = useState('')
  const [touched, setTouched] = useState(false)
  const [status, setStatus] = useState<Status>('idle')

  const [orderNo, setOrderNo] = useState(newBriefId)

  const pickedOk = picked.length > 0
  const nameOk = name.trim().length >= 2
  const emailOk = EMAIL_RE.test(email.trim())
  const phoneOk = !phone.trim() || /^[+\d][\d\s()-]{6,18}$/.test(phone.trim())
  const valid = pickedOk && nameOk && emailOk && phoneOk
  const sent = status === 'sent'
  const locked = sent || status === 'sending'

  const cooked = Math.round(([pickedOk, !!budget, !!timeline, idea.trim().length > 3, nameOk, emailOk].filter(Boolean).length / 6) * 100)

  const toggle = (label: string) => {
    if (locked) return
    if (status === 'error') setStatus('idle')
    setPicked((p) => (p.includes(label) ? p.filter((x) => x !== label) : [...p, label]))
  }

  /* real keyboard: W M A D C B G F toggle keys while the section is on screen */
  const toggleRef = useRef(toggle)
  toggleRef.current = toggle
  useEffect(() => {
    const el = root.current
    if (!el) return
    let onScreen = false
    const io = new IntersectionObserver(([e]) => (onScreen = e.isIntersecting), { threshold: 0.2 })
    io.observe(el)
    const onKey = (e: KeyboardEvent) => {
      if (!onScreen || e.metaKey || e.ctrlKey || e.altKey) return
      if ((e.target as HTMLElement).closest?.('input, textarea, select, [contenteditable]')) return
      const s = SERVICES.find((x) => x.key === e.key.toUpperCase())
      if (s) {
        e.preventDefault()
        toggleRef.current(s.label)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => {
      io.disconnect()
      window.removeEventListener('keydown', onKey)
    }
  }, [])

  useGSAP(
    () => {
      const q = gsap.utils.selector(root)
      const el = root.current!
      bindNavTheme(el, 'dark', 'dark')
      gsap
        .timeline({ defaults: { ease: 'expo.out' }, scrollTrigger: { trigger: el, start: 'top 72%', toggleActions: 'play none none none' } })
        .fromTo(q('[data-k-in]'), { y: 34, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.9, stagger: 0.06, clearProps: 'transform,opacity,visibility' })
        .fromTo(
          q('[data-k-key]'),
          { y: -46, autoAlpha: 0, rotate: () => gsap.utils.random(-12, 12) },
          { y: 0, autoAlpha: 1, rotate: 0, duration: 0.7, ease: 'back.out(2)', stagger: { each: 0.045, from: 'random' }, clearProps: 'transform,opacity,visibility' },
          0.25,
        )
    },
    { scope: root },
  )

  const summary = [
    `Brief ${orderNo}`,
    `Name:      ${name.trim()}`,
    `Email:     ${email.trim()}`,
    `WhatsApp:  ${phone.trim() || '—'}`,
    `Services:  ${picked.join(', ')}`,
    `Budget:    ${budget ?? '—'}`,
    `Timeline:  ${timeline ?? '—'}`,
    `Idea:      ${idea.trim() || '—'}`,
  ].join('\n')

  const submit = async (e: FormEvent) => {
    e.preventDefault()
    if (locked) return
    setTouched(true)
    if (!valid) {
      if (pickedOk) root.current?.querySelector<HTMLInputElement>('[aria-invalid="true"]')?.focus()
      gsap.fromTo(root.current!.querySelector('[data-k-send]'), { x: -10 }, { x: 0, duration: 0.5, ease: 'elastic.out(1.4, 0.3)', clearProps: 'transform' })
      return
    }
    if ((root.current?.querySelector('input[name="bot-field"]') as HTMLInputElement | null)?.value) return
    setStatus('sending')
    const body = new URLSearchParams({
      'form-name': 'order',
      order: orderNo,
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim() || '—',
      services: picked.join(', '),
      budget: budget ?? '—',
      timeline: timeline ?? '—',
      idea: idea.trim() || '—',
      summary,
    })
    try {
      if (import.meta.env.DEV) {
        await new Promise((r) => setTimeout(r, 900))
        console.info('[GiveUp] Test mode — brief not sent. Payload:', Object.fromEntries(body))
      } else {
        const res = await fetch('/', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: body.toString() })
        if (!res.ok) throw new Error(String(res.status))
      }
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }

  const reset = () => {
    setStatus('idle')
    setTouched(false)
    setOrderNo(newBriefId())
    setPicked([])
    setBudget(null)
    setTimeline(null)
    setIdea('')
  }

  const mailto = `mailto:${BRIEF_EMAIL}?subject=${encodeURIComponent(`New brief ${orderNo} — ${name.trim()}`)}&body=${encodeURIComponent(summary)}`
  const hint = !pickedOk ? 'Press at least one key' : !nameOk ? 'Drop your name' : !emailOk ? 'Add a real email so we can reply' : 'That number looks off'

  return (
    <section ref={root} id="lets-cook" aria-labelledby="cta-title" className="relative bg-frame p-2.5 md:p-3">
      <div className="relative overflow-hidden rounded-[22px] bg-[#0b0910] text-white md:rounded-[30px]">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(50%_55%_at_0%_100%,rgb(196_255_90/0.08),transparent_70%),radial-gradient(55%_60%_at_100%_0%,rgb(124_58_237/0.22),transparent_70%)]" />

        <form name="order" noValidate onSubmit={submit} className="relative px-4 pt-24 pb-6 sm:px-6 md:px-[5%] md:pt-28 md:pb-14">
          <input type="hidden" name="form-name" value="order" />
          <p className="hidden" aria-hidden="true">
            <label>
              Leave empty <input name="bot-field" tabIndex={-1} autoComplete="off" />
            </label>
          </p>

          {/* ---------- headline ---------- */}
          <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
            <h2 id="cta-title" data-k-in className="font-['Anton'] text-[clamp(3.2rem,9vw,9.5rem)] leading-[0.88] tracking-[0.005em] uppercase">
              Press what
              <br />
              you <span className="text-[#c4ff5a]">need.</span>
            </h2>
            <div data-k-in className="max-w-[36ch] pb-2 text-[14px] leading-relaxed text-white/55 md:text-[15px]">
              Smash as many keys as you want, drop the idea, hit <span className="font-mono text-white">ENTER</span>. A real human replies within 24h.
              <span className="mt-2 hidden font-mono text-[11px] tracking-[0.15em] text-white/35 uppercase md:block">Pro tip · your actual keyboard works too</span>
            </div>
          </div>

          <div className="mt-8 grid gap-4 md:mt-14 lg:grid-cols-[1.25fr_1fr] lg:gap-6">
            {/* ---------- the board ---------- */}
            <div data-k-in className="rounded-[22px] border border-white/10 bg-[#15121c] p-3 sm:p-4 md:rounded-[28px] md:p-5">
              <Label n="01" text="What are we building?" right={pickedOk ? `${picked.length} picked` : 'pick any'} invalid={touched && !pickedOk} />
              <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-4 md:gap-3">
                {SERVICES.map((s) => {
                  const on = picked.includes(s.label)
                  return (
                    <div key={s.key} data-k-key>
                      <button
                        type="button"
                        aria-pressed={on}
                        disabled={locked}
                        onClick={() => toggle(s.label)}
                        className="kc flex h-full min-h-[88px] w-full flex-col justify-between p-3 text-left md:min-h-[116px] md:p-3.5"
                        style={{ ['--c' as string]: s.color }}
                      >
                        <span className="flex w-full items-start justify-between">
                          <span className="kc-legend font-mono text-[12px] font-bold">{s.key}</span>
                          <span className="kc-led" />
                        </span>
                        <span>
                          <span className="block text-[15px] leading-tight font-semibold tracking-[-0.01em] md:text-[17px]">{s.label}</span>
                          <span className="kc-sub mt-0.5 block text-[11px] leading-tight">{s.sub}</span>
                        </span>
                      </button>
                    </div>
                  )
                })}
              </div>

              <div className="mt-6 grid gap-6 sm:grid-cols-2 md:mt-7">
                <KeyRow n="02" text="Budget vibe" options={BUDGETS} value={budget} onPick={setBudget} disabled={locked} color="#fde68a" />
                <KeyRow n="03" text="When do you need it?" options={TIMELINES} value={timeline} onPick={setTimeline} disabled={locked} color="#99f6e4" />
              </div>
            </div>

            {/* ---------- the brief ---------- */}
            <div data-k-in className="relative flex flex-col rounded-[22px] bg-[#f4f1ea] p-4 text-[#0b0910] sm:p-5 md:rounded-[28px] md:p-6">
              <div className="flex items-center justify-between gap-3 font-mono text-[10px] tracking-[0.2em] uppercase md:text-[11px]">
                <span className="text-black/50">Brief #{orderNo}</span>
                <span className="font-bold">{sent ? 'Sent ✓' : `${cooked}% cooked`}</span>
              </div>
              <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-black/10">
                <div className="k-meter h-full origin-left rounded-full bg-[#0b0910]" style={{ transform: `scaleX(${sent ? 1 : cooked / 100})` }} />
              </div>

              <div className="mt-4 flex min-h-[28px] flex-wrap gap-1.5">
                {picked.length ? (
                  picked.map((p) => (
                    <span key={p} className="k-chip rounded-full px-2.5 py-1 text-[12px] font-semibold" style={{ background: SERVICES.find((x) => x.label === p)!.color }}>
                      {p}
                    </span>
                  ))
                ) : (
                  <span className="self-center text-[13px] text-black/35">Your picks land here.</span>
                )}
                {budget && <span className="k-chip rounded-full border border-black/20 px-2.5 py-1 text-[12px] font-semibold">Budget · {budget}</span>}
                {timeline && <span className="k-chip rounded-full border border-black/20 px-2.5 py-1 text-[12px] font-semibold">{timeline}</span>}
              </div>

              {sent ? (
                <div className="k-done mt-6 flex flex-1 flex-col">
                  <p className="font-['Anton'] text-[clamp(2.6rem,5vw,3.8rem)] leading-[0.92] uppercase">
                    Locked in,
                    <br />
                    {name.trim().split(' ')[0]}.
                  </p>
                  <p className="mt-3 text-[14px] leading-relaxed text-black/60">
                    The brief just hit our inbox. Expect a reply at <b className="text-black">{email.trim()}</b> within 24h.
                  </p>
                  {import.meta.env.DEV && <p className="mt-1 text-[11px] text-black/40">(test mode — sends once the site is live)</p>}
                  <button type="button" onClick={reset} className="mt-auto w-fit pt-6 font-mono text-[12px] font-bold tracking-[0.15em] uppercase underline underline-offset-4">
                    Write another brief
                  </button>
                </div>
              ) : (
                <>
                  <div className="mt-3">
                    <Field n="04" label="The idea" optional>
                      <textarea
                        name="idea"
                        value={idea}
                        onChange={(e) => setIdea(e.target.value)}
                        rows={2}
                        maxLength={600}
                        disabled={locked}
                        placeholder="An app that books gym slots…"
                        className="k-input resize-none"
                      />
                    </Field>
                    <div className="grid gap-x-5 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                      <Field n="05" label="Your name" invalid={touched && !nameOk}>
                        <input name="name" value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" disabled={locked} aria-invalid={touched && !nameOk} placeholder="Alex Kumar" className="k-input" />
                      </Field>
                      <Field n="06" label="WhatsApp" optional invalid={touched && !phoneOk}>
                        <input name="phone" type="tel" inputMode="tel" value={phone} onChange={(e) => setPhone(e.target.value)} autoComplete="tel" disabled={locked} aria-invalid={touched && !phoneOk} placeholder="+91 …" maxLength={20} className="k-input" />
                      </Field>
                    </div>
                    <Field n="07" label="Email" invalid={touched && !emailOk}>
                      <input name="email" type="email" inputMode="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" disabled={locked} aria-invalid={touched && !emailOk} placeholder="you@startup.io" className="k-input" />
                    </Field>
                  </div>

                  <p className={`mt-3 min-h-[20px] text-[13px] ${status === 'error' || (touched && !valid) ? 'text-[#d9381e]' : 'text-black/45'}`}>
                    {status === 'error' ? (
                      <>
                        That didn&apos;t go through.{' '}
                        <a href={mailto} className="font-semibold underline underline-offset-2">
                          Email it instead →
                        </a>
                      </>
                    ) : touched && !valid ? (
                      `${hint} — then hit enter.`
                    ) : (
                      'Free discovery call · zero spam'
                    )}
                  </p>

                  <div data-k-send className="mt-auto pt-3">
                    <button type="submit" disabled={status === 'sending'} className="kc kc-enter flex w-full items-center justify-between px-5 py-4 disabled:cursor-wait">
                      <span className="font-mono text-[12px] font-bold tracking-[0.2em]">{status === 'sending' ? '· · ·' : status === 'error' ? 'RETRY' : 'ENTER'}</span>
                      <span className="text-[17px] font-bold tracking-[-0.01em] md:text-[19px]">{status === 'sending' ? 'Sending…' : 'Send the brief ↵'}</span>
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        </form>
      </div>
    </section>
  )
}

/* ---------------- bits ---------------- */

function Label({ n, text, right, invalid }: { n: string; text: string; right?: string; invalid?: boolean }) {
  return (
    <div className="flex items-baseline justify-between gap-3 font-mono text-[10px] tracking-[0.12em] whitespace-nowrap uppercase sm:tracking-[0.2em] md:text-[11px]">
      <span className={invalid ? 'text-[#ff8a6b]' : 'text-white/60'}>
        <span className="text-white/30">{n}</span>&nbsp; {text}
      </span>
      {right && <span className={invalid ? 'text-[#ff8a6b]' : 'text-white/35'}>{right}</span>}
    </div>
  )
}

function KeyRow({
  n,
  text,
  options,
  value,
  onPick,
  disabled,
  color,
}: {
  n: string
  text: string
  options: string[]
  value: string | null
  onPick: (v: string | null) => void
  disabled?: boolean
  color: string
}) {
  return (
    <div role="radiogroup" aria-label={text}>
      <Label n={n} text={text} />
      <div className="mt-3 grid grid-cols-2 gap-2">
        {options.map((o) => (
          <div key={o} data-k-key>
            <button
              type="button"
              role="radio"
              aria-checked={value === o}
              disabled={disabled}
              onClick={() => onPick(value === o ? null : o)}
              className="kc kc-sm w-full px-3 py-2.5 text-[13px] font-semibold md:text-[14px]"
              style={{ ['--c' as string]: color }}
            >
              {o}
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}

function Field({ n, label, optional, invalid, children }: { n: string; label: string; optional?: boolean; invalid?: boolean; children: ReactNode }) {
  return (
    <label className={`k-field block border-b-2 pt-3 pb-1 transition-colors ${invalid ? 'border-[#d9381e]' : 'border-black/15'}`}>
      <span className={`flex justify-between font-mono text-[10px] tracking-[0.18em] uppercase ${invalid ? 'text-[#d9381e]' : 'text-black/45'}`}>
        <span>
          {n} · {label}
        </span>
        {optional && <span className="text-black/30">optional</span>}
      </span>
      {children}
    </label>
  )
}
