import '@fontsource/anton/latin-400.css'
import '@fontsource/instrument-serif/latin-400-italic.css'
import { useLayoutEffect, useRef, useState, type FormEvent, type ReactNode } from 'react'
import { gsap, ScrollTrigger, useGSAP } from '../../lib/gsap'
import { setNavTheme } from '../../lib/navTheme'
import { scroller } from '../../lib/useSmoothScroll'
import { BUDGETS, EMAIL_RE, PHONE, PHONE_RE, SERVICES, TIMELINES, WHATSAPP, BRIEF_EMAIL, briefMailto, newBriefId, sendBrief, type Brief } from '../../lib/brief'
import { Arrow } from '../kit'

const anton = "font-['Anton'] uppercase"
const serif = "font-['Instrument_Serif'] italic normal-case"
const CREAM = '#f6efe3'
const TOMATO = '#ff5a36'

const STEPS = ['Dish', 'Size', 'Idea', 'You'] as const
const BUDGET_HINT: Record<string, string> = { Tight: 'Keep it lean', Comfy: 'Room for polish', 'Go big': 'The full works', 'Not sure': 'Help me figure it out' }
const TIME_HINT: Record<string, string> = { ASAP: 'Yesterday, ideally', 'This month': 'In a few weeks', 'This quarter': 'Next 3 months', Flexible: 'No rush' }
const NUDGES = ['It’s for ', 'People will use it to ', 'Something like ___, but ', 'It must have ']

export const COOK_FAQ = [
  { q: 'How much will it cost?', a: 'It depends on what we’re cooking. After a quick call you get a clear quote, broken down so you can see where the money goes. No surprise bills later.' },
  { q: 'I only have a rough idea. Is that okay?', a: 'Totally. One line is enough to start. We’ll ask the right questions on the call and shape it with you.' },
  { q: 'Who reads my brief?', a: 'Only the three of us — the same people who would build it. Your details are never shared or sold.' },
  { q: 'How fast will you reply?', a: 'Within 24 hours, by email — or on WhatsApp if you leave your number.' },
]

type Status = 'idle' | 'sending' | 'sent' | 'error'

/* ------------------------------------------------------------------ the pot */

function Pot({ picked, progress, compact }: { picked: string[]; progress: number; compact?: boolean }) {
  const items = SERVICES.filter((s) => picked.includes(s.label))
  if (compact) {
    return (
      <div data-pot-mini className="flex items-center gap-3 rounded-[18px] bg-ink px-3 py-2.5 text-white">
        <span className="relative grid size-10 shrink-0 place-items-center rounded-full bg-white/10">
          <PotIcon className="size-6" />
          {items.length > 0 && (
            <span className="absolute -top-1 -right-1 grid size-5 place-items-center rounded-full text-[11px] font-bold text-ink" style={{ background: TOMATO }}>{items.length}</span>
          )}
        </span>
        <span className="flex min-w-0 flex-1 gap-1.5 overflow-hidden">
          {items.length ? (
            items.map((s) => (
              <span key={s.label} className="shrink-0 rounded-full px-2.5 py-1 text-[12px] font-bold text-ink" style={{ background: s.color }}>{s.label}</span>
            ))
          ) : (
            <span className="truncate text-[13px] text-white/60">Your pot is empty — pick below</span>
          )}
        </span>
        <span className="shrink-0 font-mono text-[11px] font-bold text-white/70">{progress}%</span>
      </div>
    )
  }
  return (
    <div className={`relative ${progress > 0 ? 'ck-on' : ''}`}>
      {/* steam */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 flex h-[90px] justify-center gap-6" style={{ opacity: Math.min(1, 0.15 + progress / 100) }}>
        {[0, 1, 2].map((k) => (
          <span key={k} className="ck-steam block h-[70px] w-[14px] rounded-full bg-white/25 blur-[6px]" style={{ animationDelay: `${k * 0.7}s` }} />
        ))}
      </div>
      {/* ingredients floating in the pot */}
      <div data-pot className="relative z-10 mx-auto mt-[70px] flex min-h-[64px] w-[78%] flex-wrap content-end justify-center gap-1.5 px-2">
        {items.map((s, k) => (
          <span key={s.label} className="ck-bob rounded-full border-2 border-ink px-3 py-1 text-[13px] font-bold text-ink shadow-[0_3px_0_#0b0b10]" style={{ background: s.color, animationDelay: `${k * -0.45}s`, rotate: `${[-6, 4, -2, 7, -5, 3, -8, 5][k % 8]}deg` }}>
            {s.label}
          </span>
        ))}
        {!items.length && <span className="pb-2 text-center font-mono text-[11px] tracking-[0.14em] text-white/45 uppercase">empty pot · pick a dish</span>}
      </div>
      {/* the pot itself */}
      <svg viewBox="0 0 320 170" aria-hidden="true" className="relative -mt-3 block w-full">
        <ellipse cx="160" cy="22" rx="128" ry="18" fill="#2a2320" />
        <ellipse cx="160" cy="24" rx="116" ry="13" fill={progress > 0 ? '#ff7a45' : '#3b322d'} className="transition-[fill] duration-700" />
        <path d="M32 22h256v86c0 30-36 50-128 50S32 138 32 108Z" fill={TOMATO} />
        <path d="M32 22h256v18c-40 12-216 12-256 0Z" fill="#000" opacity="0.12" />
        <path d="M60 60v60" stroke="#fff" strokeOpacity="0.35" strokeWidth="9" strokeLinecap="round" />
        <rect x="4" y="44" width="32" height="14" rx="7" fill="#0b0b10" />
        <rect x="284" y="44" width="32" height="14" rx="7" fill="#0b0b10" />
        <text x="160" y="110" textAnchor="middle" fontFamily="Anton, sans-serif" fontSize="30" fill="#fff" letterSpacing="2">GIVEUP</text>
      </svg>
      {/* stove */}
      <div aria-hidden="true" className="relative mx-auto -mt-1 h-[26px] w-[70%]">
        <div className="absolute inset-x-0 bottom-0 h-[10px] rounded-full bg-[#2a2320]" />
        <div className="absolute inset-x-[12%] bottom-[8px] flex justify-between">
          {[0, 1, 2, 3, 4].map((k) => (
            <span key={k} className="ck-flame block h-[18px] w-[12px] origin-bottom rounded-[50%_50%_40%_40%] bg-[linear-gradient(#ffd56b,#ff5a36)]" style={{ animationDelay: `${k * 0.13}s` }} />
          ))}
        </div>
      </div>
    </div>
  )
}

const PotIcon = ({ className = '' }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true" className={className}>
    <path d="M4 10h16v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5Z" />
    <path d="M2 10h2M20 10h2M9 6c0-1 1-1 1-2M14 6c0-1 1-1 1-2" />
  </svg>
)

/* ------------------------------------------------------------------ small parts */

function Choice({ on, onClick, title, hint, color = TOMATO, multi }: { on: boolean; onClick: () => void; title: string; hint: string; color?: string; multi?: boolean }) {
  return (
    <button
      type="button"
      role={multi ? undefined : 'radio'}
      aria-checked={multi ? undefined : on}
      aria-pressed={multi ? on : undefined}
      onClick={onClick}
      className={`ck-choice group relative flex min-h-[78px] flex-col items-start justify-between gap-2 rounded-[18px] border-2 border-ink p-3.5 text-left transition-[transform,box-shadow,background-color] duration-200 md:min-h-[92px] md:p-4 ${on ? 'translate-x-[2px] translate-y-[2px] shadow-[2px_2px_0_#0b0b10]' : 'bg-white shadow-[5px_5px_0_#0b0b10] hover:-translate-y-0.5 hover:shadow-[6px_7px_0_#0b0b10]'}`}
      style={on ? { background: color } : undefined}
    >
      <span className="flex w-full items-start justify-between gap-2">
        <span className="text-[16px] leading-tight font-bold tracking-[-0.01em] md:text-[17px]">{title}</span>
        <span className={`grid size-6 shrink-0 place-items-center rounded-full border-2 border-ink text-[12px] font-black transition-colors ${on ? 'bg-ink text-white' : 'bg-white text-transparent'}`}>✓</span>
      </span>
      <span className="text-[12.5px] leading-snug text-ink/65">{hint}</span>
    </button>
  )
}

function Field({ label, note, error, children }: { label: string; note?: string; error?: string | false; children: ReactNode }) {
  return (
    <label className="block">
      <span className="flex items-baseline justify-between gap-3">
        <span className="text-[15px] font-bold">{label}</span>
        {note && <span className="font-mono text-[10.5px] tracking-[0.12em] text-ink/50 uppercase">{note}</span>}
      </span>
      {children}
      {error && <span role="alert" className="mt-1.5 block text-[13px] font-semibold text-[#d43a1a]">{error}</span>}
    </label>
  )
}

const input = 'ck-input mt-2 block w-full rounded-[14px] border-2 border-ink bg-white px-4 py-3.5 text-[16px] outline-none transition-shadow placeholder:text-ink/35 focus:shadow-[4px_4px_0_#ff5a36]'

/* ------------------------------------------------------------------ page */

export function LetsCookPage({ footer }: { footer: ReactNode }) {
  const root = useRef<HTMLDivElement>(null)
  const card = useRef<HTMLDivElement>(null)
  const stepBox = useRef<HTMLDivElement>(null)
  const heading = useRef<HTMLHeadingElement>(null)
  const dir = useRef(1)
  const first = useRef(true)

  const [step, setStep] = useState(0)
  const [picked, setPicked] = useState<string[]>([])
  const [budget, setBudget] = useState<string | null>(null)
  const [timeline, setTimeline] = useState<string | null>(null)
  const [idea, setIdea] = useState('')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [tried, setTried] = useState<boolean[]>([false, false, false, false])
  const [status, setStatus] = useState<Status>('idle')
  const [order, setOrder] = useState('GU-······-·····')
  const [copied, setCopied] = useState(false)
  const ideaRef = useRef<HTMLTextAreaElement>(null)

  const pickedOk = picked.length > 0
  const nameOk = name.trim().length >= 2
  const emailOk = EMAIL_RE.test(email.trim())
  const phoneOk = !phone.trim() || PHONE_RE.test(phone.trim())
  const stepOk = [pickedOk, true, true, nameOk && emailOk && phoneOk]
  const progress = Math.round(([pickedOk, !!budget, !!timeline, idea.trim().length > 3, nameOk, emailOk].filter(Boolean).length / 6) * 100)
  const sent = status === 'sent'
  const brief: Brief = { order, name, email, phone, services: picked, budget, timeline, idea, from: 'giveupsoln.netlify.app/lets-cook/' }

  /* --- moves between steps */
  const go = (to: number) => {
    if (to === step) return
    if (to > step) {
      for (let k = step; k < to; k++) {
        if (!stepOk[k]) {
          setTried((t) => t.map((v, i) => (i === k ? true : v)))
          if (k !== step) setStep(k)
          nudge()
          return
        }
      }
    }
    dir.current = to > step ? 1 : -1
    setStep(to)
  }
  const nudge = () => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    gsap.fromTo(card.current, { x: -10 }, { x: 0, duration: 0.55, ease: 'elastic.out(1.4, 0.3)', clearProps: 'transform' })
  }

  // slide the new step in from the side you're heading to, then put focus on its question
  useLayoutEffect(() => {
    if (first.current) { first.current = false; return }
    const el = stepBox.current
    if (el && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      gsap.fromTo(el, { x: 46 * dir.current, autoAlpha: 0 }, { x: 0, autoAlpha: 1, duration: 0.55, ease: 'expo.out', clearProps: 'transform,opacity,visibility' })
    }
    heading.current?.focus({ preventScroll: true })
    const top = card.current?.getBoundingClientRect().top ?? 0
    if (top < 70) {
      if (scroller.lenis) scroller.lenis.scrollTo(card.current!, { duration: 0.9, offset: -100 })
      else window.scrollBy({ top: top - 100, behavior: 'smooth' })
    }
  }, [step, sent])

  /* --- picking a dish flies a chip into the pot */
  const toggle = (label: string, from: HTMLElement) => {
    const adding = !picked.includes(label)
    setPicked((p) => (adding ? [...p, label] : p.filter((x) => x !== label)))
    if (!adding || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const target = [...document.querySelectorAll<HTMLElement>('[data-pot], [data-pot-mini]')].find((t) => t.offsetParent !== null)
    if (!target) return
    const a = from.getBoundingClientRect()
    const b = target.getBoundingClientRect()
    if (b.bottom < 0 || b.top > window.innerHeight) return
    const s = SERVICES.find((x) => x.label === label)!
    const chip = document.createElement('span')
    chip.textContent = label
    chip.setAttribute('aria-hidden', 'true')
    chip.style.cssText = `position:fixed;left:${a.left + a.width / 2}px;top:${a.top + a.height / 2}px;z-index:70;pointer-events:none;translate:-50% -50%;padding:6px 12px;border-radius:999px;border:2px solid #0b0b10;background:${s.color};font:700 13px/1 var(--font-sans);color:#0b0b10;white-space:nowrap`
    document.body.appendChild(chip)
    const dx = b.left + b.width / 2 - (a.left + a.width / 2)
    const dy = b.top + b.height / 2 - (a.top + a.height / 2)
    const tl = gsap.timeline({ onComplete: () => chip.remove() })
    tl.to(chip, { x: dx, duration: 0.75, ease: 'power1.inOut' }, 0)
      .to(chip, { y: dy, duration: 0.75, ease: 'back.in(1.6)' }, 0)
      .to(chip, { rotation: gsap.utils.random(-200, 200), scale: 0.5, duration: 0.75, ease: 'power2.in' }, 0)
      .to(chip, { autoAlpha: 0, duration: 0.15 }, 0.62)
      .fromTo(target, { scale: 1 }, { scale: 1.07, duration: 0.14, yoyo: true, repeat: 1, ease: 'power2.out', clearProps: 'scale' }, 0.7)
  }

  const addNudge = (n: string) => {
    setIdea((v) => (v.trim() ? v.replace(/\s*$/, '') + '\n' + n : n))
    requestAnimationFrame(() => {
      const t = ideaRef.current
      if (!t) return
      t.focus()
      t.setSelectionRange(t.value.length, t.value.length)
    })
  }

  const submit = async (e: FormEvent) => {
    e.preventDefault()
    if (step < 3) { go(step + 1); return }
    if (!stepOk.every(Boolean)) {
      const bad = stepOk.findIndex((v) => !v)
      setTried((t) => t.map((v, i) => (i === bad ? true : v)))
      if (bad !== step) { dir.current = -1; setStep(bad) }
      nudge()
      return
    }
    if ((root.current?.querySelector('input[name="bot-field"]') as HTMLInputElement | null)?.value) return
    const id = newBriefId()
    setOrder(id)
    setStatus('sending')
    try {
      await sendBrief({ ...brief, order: id })
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }

  const restart = () => {
    setStatus('idle'); setStep(0); setPicked([]); setBudget(null); setTimeline(null); setIdea('')
    setTried([false, false, false, false]); setCopied(false)
  }

  /* --- page motion */
  useGSAP(
    () => {
      const q = gsap.utils.selector(root)
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      setNavTheme('light')
      q('[data-theme]').forEach((el: Element) => {
        const t = (el as HTMLElement).dataset.theme as 'light' | 'dark'
        ScrollTrigger.create({ trigger: el, start: 'top 48px', end: 'bottom 48px', onToggle: (s) => s.isActive && setNavTheme(t) })
      })
      const tl = gsap.timeline({ defaults: { ease: 'expo.out' }, delay: 0.1 })
      tl.set(q('[data-hero]'), { visibility: 'visible' })
        .from(q('[data-hl] > span > span'), { yPercent: 110, duration: 1.1, stagger: 0.09 }, 0)
        .from(q('[data-sub] > *'), { y: 18, autoAlpha: 0, duration: 0.8, stagger: 0.06 }, 0.3)
        .from(q('[data-card]'), { y: 70, rotation: -2, autoAlpha: 0, duration: 1.1 }, 0.35)
        .from(q('[data-potbox]'), { y: -120, rotation: 8, autoAlpha: 0, duration: 1.1, ease: 'bounce.out' }, 0.5)
      if (reduce) tl.progress(1)
      if (!reduce) {
        ScrollTrigger.batch(q('[data-rv]'), {
          start: 'top 90%', once: true,
          onEnter: (els) => gsap.from(els, { y: 30, autoAlpha: 0, duration: 0.9, ease: 'expo.out', stagger: 0.08, overwrite: true }),
        })
      }
      ScrollTrigger.refresh()
    },
    { scope: root },
  )

  const errs = {
    picked: tried[0] && !pickedOk && 'Pick at least one — even a rough guess is fine.',
    name: tried[3] && !nameOk && 'What should we call you?',
    email: tried[3] && !emailOk && 'We need a real email to reply to.',
    phone: tried[3] && !phoneOk && 'That number looks off — or leave it empty.',
  }

  const QA = (n: number, title: string, help: string) => (
    <div>
      <p className="font-mono text-[11px] font-bold tracking-[0.18em] text-ink/50 uppercase">Step {n} of 4</p>
      <h2 ref={heading} tabIndex={-1} className={`${anton} mt-1.5 text-[clamp(2rem,7.5vw,3rem)] leading-[0.95] outline-none`}>{title}</h2>
      <p className="mt-2 text-[15px] leading-snug text-ink/65">{help}</p>
    </div>
  )

  return (
    <div ref={root}>
      <main className="overflow-x-clip" style={{ background: CREAM }}>
        {/* ============================== HERO + FORM */}
        <section data-theme="light" className="relative px-[4%] pt-24 pb-16 text-ink md:px-[5%] md:pt-28 md:pb-24">
          <span aria-hidden="true" className="ck-check pointer-events-none absolute inset-0 opacity-60" />
          <div className="relative mx-auto max-w-[1300px]">
            <div className="grid items-start gap-8 lg:grid-cols-[1.3fr_0.7fr] lg:gap-10">
              <div className="min-w-0">
                <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
                  <h1 data-hero data-hl className={`${anton} text-[clamp(3rem,11vw,5.6rem)] leading-[0.9]`}>
                    <span className="block overflow-hidden pb-[0.03em]"><span className="block">Let’s cook</span></span>
                    <span className="block overflow-hidden pb-[0.1em]"><span className={`${serif} block`} style={{ color: TOMATO }}>something good.</span></span>
                  </h1>
                  <div data-hero data-sub className="max-w-[360px] pb-3">
                    <p className="text-[15.5px] leading-relaxed text-ink/70">Four quick steps, about two minutes. A real person from the crew replies within 24 hours.</p>
                    <ul className="mt-3 flex flex-wrap gap-2 font-mono text-[10.5px] font-bold tracking-[0.08em] uppercase">
                      <li className="rounded-full border-2 border-ink bg-white px-3 py-1.5">Reply in 24h</li>
                      <li className="rounded-full border-2 border-ink bg-white px-3 py-1.5">No middlemen</li>
                      <li className="rounded-full border-2 border-ink bg-white px-3 py-1.5">Never shared</li>
                    </ul>
                  </div>
                </div>

              {/* ---------- the form card */}
              <div data-hero data-card ref={card} className="relative mt-7 min-w-0 rounded-[28px] border-2 border-ink bg-white p-4 shadow-[8px_8px_0_#0b0b10] sm:p-6 md:p-9">
                <form name="order" noValidate onSubmit={submit}>
                  <input type="hidden" name="form-name" value="order" />
                  <p className="hidden" aria-hidden="true">
                    <label>Leave empty <input name="bot-field" tabIndex={-1} autoComplete="off" /></label>
                  </p>

                  {!sent && (
                    <>
                      {/* progress: tap a step to jump back */}
                      <ol className="grid grid-cols-4 gap-1.5 md:gap-2.5" aria-label="Steps">
                        {STEPS.map((s, k) => (
                          <li key={s}>
                            <button type="button" onClick={() => go(k)} aria-current={k === step ? 'step' : undefined} className="group block w-full text-left">
                              <span className="block h-2 overflow-hidden rounded-full bg-ink/10">
                                <span className="block h-full origin-left rounded-full transition-transform duration-500 ease-[var(--ease-out-expo)]" style={{ background: k <= step ? TOMATO : 'transparent', transform: `scaleX(${k < step ? 1 : k === step ? 0.5 : 0})` }} />
                              </span>
                              <span className={`mt-1.5 block font-mono text-[10.5px] font-bold tracking-[0.12em] uppercase transition-colors ${k === step ? 'text-ink' : 'text-ink/40 group-hover:text-ink/70'}`}>
                                {String(k + 1).padStart(2, '0')} {s}
                              </span>
                            </button>
                          </li>
                        ))}
                      </ol>
                      <div className="mt-4 lg:hidden"><Pot picked={picked} progress={progress} compact /></div>
                    </>
                  )}

                  <div ref={stepBox} className="mt-7 md:mt-9">
                    {sent ? (
                      <div className="text-center">
                        <div className="ck-pop mx-auto grid size-20 place-items-center rounded-full border-2 border-ink text-[34px] font-black shadow-[4px_4px_0_#0b0b10]" style={{ background: '#c4ff5a' }}>✓</div>
                        <h2 ref={heading} tabIndex={-1} className={`${anton} mt-5 text-[clamp(2.4rem,9vw,4rem)] leading-[0.92] outline-none`}>Order’s in.</h2>
                        <p className={`${serif} mt-1 text-[clamp(1.3rem,5vw,1.8rem)]`}>The kitchen is already reading it.</p>
                        <div className="mx-auto mt-6 flex w-fit items-center gap-2 rounded-full border-2 border-dashed border-ink px-2 py-1.5 pl-4">
                          <span className="font-mono text-[14px] font-bold tracking-[0.06em]">{order}</span>
                          <button type="button" onClick={() => { navigator.clipboard?.writeText(order).then(() => setCopied(true), () => {}) }} className="rounded-full bg-ink px-3 py-1.5 text-[12px] font-bold text-white">
                            {copied ? 'Copied' : 'Copy'}
                          </button>
                        </div>
                        <p className="mt-2 text-[13px] text-ink/55">Your brief ID — mention it when we reply.</p>
                        <ol className="mx-auto mt-8 grid max-w-[520px] gap-2.5 text-left">
                          {[
                            ['Now', 'We read every word of your brief.'],
                            ['Within 24h', `You hear back from us${phone.trim() ? ' on WhatsApp or' : ' by'} email.`],
                            ['Next', 'A short call to shape the idea together.'],
                            ['Then', 'A clear plan and quote. You decide, no pressure.'],
                          ].map(([k, v], i) => (
                            <li key={k} className="flex items-center gap-3 rounded-[14px] bg-ink/[0.05] px-4 py-3">
                              <span className="grid size-7 shrink-0 place-items-center rounded-full text-[12px] font-bold text-white" style={{ background: i ? '#0b0b10' : TOMATO }}>{i + 1}</span>
                              <span className="text-[14.5px]"><b>{k}:</b> {v}</span>
                            </li>
                          ))}
                        </ol>
                        <div className="mt-8 flex flex-wrap justify-center gap-3">
                          <a href={`${WHATSAPP}?text=${encodeURIComponent(`Hi GiveUp Solutions! I just sent brief ${order}.`)}`} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3.5 text-[15px] font-bold text-white transition-transform hover:scale-[1.03]">
                            Ping us on WhatsApp <Arrow className="size-4" />
                          </a>
                          <button type="button" onClick={restart} className="rounded-full border-2 border-ink px-6 py-3.5 text-[15px] font-bold transition-colors hover:bg-ink hover:text-white">Send another</button>
                        </div>
                      </div>
                    ) : step === 0 ? (
                      <>
                        {QA(1, "What are we cooking?", "Pick everything you need — as many as you like. Not sure? Pick the closest one; we’ll sort it out together.")}
                        <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4" role="group" aria-label="What do you need">
                          {SERVICES.map((s) => (
                            <span key={s.label} onClickCapture={(e) => toggle(s.label, e.currentTarget)} className="block">
                              <Choice multi on={picked.includes(s.label)} onClick={() => {}} title={s.label} hint={s.sub} color={s.color} />
                            </span>
                          ))}
                        </div>
                        {errs.picked && <p role="alert" className="mt-4 text-[13.5px] font-semibold text-[#d43a1a]">{errs.picked}</p>}
                      </>
                    ) : step === 1 ? (
                      <>
                        {QA(2, "How big, how soon?", "Both are optional — skip if you’re not sure yet. It just helps us plan our first reply.")}
                        <p className="mt-6 text-[15px] font-bold">Budget</p>
                        <div className="mt-2.5 grid grid-cols-2 gap-3 md:grid-cols-4" role="radiogroup" aria-label="Budget">
                          {BUDGETS.map((b) => <Choice key={b} on={budget === b} onClick={() => setBudget(budget === b ? null : b)} title={b} hint={BUDGET_HINT[b]} color="#fde68a" />)}
                        </div>
                        <p className="mt-6 text-[15px] font-bold">When do you need it?</p>
                        <div className="mt-2.5 grid grid-cols-2 gap-3 md:grid-cols-4" role="radiogroup" aria-label="Timeline">
                          {TIMELINES.map((t) => <Choice key={t} on={timeline === t} onClick={() => setTimeline(timeline === t ? null : t)} title={t} hint={TIME_HINT[t]} color="#99f6e4" />)}
                        </div>
                      </>
                    ) : step === 2 ? (
                      <>
                        {QA(3, "What’s the idea?", "A few lines is plenty. Messy is fine — we’ll ask the rest on the call.")}
                        <div className="mt-6" />
                        <Field label="Your idea" note="optional">
                          <textarea ref={ideaRef} name="idea" value={idea} onChange={(e) => setIdea(e.target.value)} rows={6} maxLength={2000} placeholder="e.g. A booking app for my salon. Customers pick a slot, pay online and get a WhatsApp reminder." className={`${input} resize-y leading-relaxed`} />
                        </Field>
                        <p className="mt-4 text-[13px] font-semibold text-ink/60">Stuck? Tap one to start a line:</p>
                        <div className="mt-2 flex flex-wrap gap-2">
                          {NUDGES.map((n) => (
                            <button key={n} type="button" onClick={() => addNudge(n)} className="rounded-full border-2 border-dashed border-ink/40 px-3.5 py-2 text-[13.5px] font-semibold transition-colors hover:border-ink hover:bg-[#fde68a]">
                              + {n.replace(/ $/, '…')}
                            </button>
                          ))}
                        </div>
                      </>
                    ) : (
                      <>
                        {QA(4, "Where do we reply?", "Last step. We only use this to get back to you — never for spam.")}
                        <div className="mt-6 grid gap-5 sm:grid-cols-2">
                          <Field label="Your name" error={errs.name}>
                            <input name="name" value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" placeholder="Priya Raman" aria-invalid={!!errs.name} className={input} />
                          </Field>
                          <Field label="Email" error={errs.email}>
                            <input name="email" type="email" inputMode="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" placeholder="you@business.com" aria-invalid={!!errs.email} className={input} />
                          </Field>
                          <div className="sm:col-span-2">
                            <Field label="WhatsApp number" note="optional · faster replies" error={errs.phone}>
                              <input name="phone" type="tel" inputMode="tel" value={phone} onChange={(e) => setPhone(e.target.value)} autoComplete="tel" maxLength={20} placeholder="+91 98765 43210" aria-invalid={!!errs.phone} className={input} />
                            </Field>
                          </div>
                        </div>

                        <div className="mt-7 rounded-[18px] bg-ink/[0.05] p-4 md:p-5">
                          <p className="font-mono text-[10.5px] font-bold tracking-[0.18em] text-ink/50 uppercase">Your order so far</p>
                          <dl className="mt-2 grid gap-1.5 text-[14px]">
                            {([
                              ['Dish', picked.join(', ') || '—', 0],
                              ['Size', [budget, timeline].filter(Boolean).join(' · ') || 'skipped', 1],
                              ['Idea', idea.trim() ? (idea.trim().length > 70 ? idea.trim().slice(0, 70) + '…' : idea.trim()) : 'skipped', 2],
                            ] as const).map(([k, v, s]) => (
                              <div key={k} className="flex items-baseline gap-3">
                                <dt className="w-12 shrink-0 font-bold">{k}</dt>
                                <dd className="min-w-0 flex-1 truncate text-ink/70">{v}</dd>
                                <button type="button" onClick={() => go(s)} className="shrink-0 text-[12.5px] font-bold underline underline-offset-2">Edit</button>
                              </div>
                            ))}
                          </dl>
                        </div>
                        <p className="mt-4 text-[12.5px] text-ink/55">
                          By sending this you’re okay with our <a href="/privacy/" className="font-semibold underline underline-offset-2">privacy policy</a> — short version: we never share it.
                        </p>
                        {status === 'error' && (
                          <div role="alert" className="mt-5 rounded-[16px] border-2 border-[#d43a1a] bg-[#fff1ec] p-4 text-[14px]">
                            <b>That didn’t go through.</b> Your answers are still here — try again, or send the same brief by{' '}
                            <a href={briefMailto(brief)} className="font-bold underline">email</a> or{' '}
                            <a href={`${WHATSAPP}?text=${encodeURIComponent(`Hi GiveUp Solutions! I want to build: ${picked.join(', ')}. ${idea.trim()}`)}`} target="_blank" rel="noreferrer" className="font-bold underline">WhatsApp</a>.
                          </div>
                        )}
                      </>
                    )}
                  </div>

                  {!sent && (
                    <div className="mt-8 flex items-center justify-between gap-3 border-t-2 border-dashed border-ink/15 pt-5 md:mt-10">
                      {step > 0 ? (
                        <button type="button" onClick={() => go(step - 1)} className="rounded-full px-4 py-3 text-[15px] font-bold text-ink/70 transition-colors hover:text-ink">← Back</button>
                      ) : (
                        <span className="text-[12.5px] text-ink/50">Takes about 2 minutes</span>
                      )}
                      <button
                        type="submit"
                        disabled={status === 'sending'}
                        className="group inline-flex items-center gap-3 rounded-full py-1.5 pr-1.5 pl-6 text-[15px] font-bold text-white transition-transform hover:scale-[1.03] disabled:opacity-70 md:text-[16px]"
                        style={{ background: step === 3 ? TOMATO : '#0b0b10' }}
                      >
                        {step === 3 ? (status === 'sending' ? 'Sending…' : status === 'error' ? 'Try again' : 'Send it to the kitchen') : step === 1 || step === 2 ? 'Next (or skip)' : 'Next'}
                        <span className="grid size-10 place-items-center rounded-full bg-white text-ink transition-transform duration-300 group-hover:translate-x-0.5">
                          {status === 'sending' ? <span className="ck-spin block size-4 rounded-full border-2 border-ink border-t-transparent" /> : <Arrow className="size-4" />}
                        </span>
                      </button>
                    </div>
                  )}
                </form>
              </div>
              </div>

              {/* ---------- the pot (desktop) */}
              <aside aria-label="Your order" className="hidden self-stretch lg:block">
                <div data-hero data-potbox className="sticky top-24 overflow-hidden rounded-[28px] border-2 border-ink bg-[#1a1412] p-6 text-white shadow-[8px_8px_0_#0b0b10]">
                  <p className="flex items-center justify-between font-mono text-[10.5px] font-bold tracking-[0.18em] uppercase">
                    <span className="text-white/60">Your pot</span>
                    <span style={{ color: '#ffd56b' }}>{sent ? 'Served' : `${progress}% cooked`}</span>
                  </p>
                  <Pot picked={picked} progress={sent ? 100 : progress} />
                  <dl className="mt-5 grid gap-2 border-t border-white/10 pt-4 text-[14px]">
                    {[
                      ['Dish', picked.length ? `${picked.length} picked` : '—'],
                      ['Budget', budget ?? '—'],
                      ['Ready by', timeline ?? '—'],
                      ['Chef’s note', idea.trim() ? 'Added' : '—'],
                      ['For', name.trim() || '—'],
                    ].map(([k, v]) => (
                      <div key={k} className="flex justify-between gap-4">
                        <dt className="text-white/55">{k}</dt>
                        <dd className="truncate font-semibold">{v}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </aside>
            </div>
          </div>
        </section>

        {/* ============================== RATHER TALK + FAQ */}
        <section data-theme="dark" className="relative bg-ink px-[4%] py-20 text-white md:px-[5%] md:py-28">
          <div className="mx-auto max-w-[1300px]">
            <h2 data-rv className={`${anton} text-[clamp(2.6rem,9vw,6rem)] leading-[0.92]`}>
              Rather <span className={serif} style={{ color: TOMATO }}>just talk?</span>
            </h2>
            <div className="mt-10 grid gap-4 md:grid-cols-3">
              {[
                { t: 'WhatsApp', d: 'Fastest. Say hi and tell us the idea.', v: PHONE, href: `${WHATSAPP}?text=${encodeURIComponent('Hi GiveUp Solutions! I want to build something.')}`, c: '#c4ff5a', ext: true },
                { t: 'Call us', d: 'Prefer a voice? Ring the crew directly.', v: PHONE, href: 'tel:+919962060337', c: '#fde68a' },
                { t: 'Email', d: 'Long brief or files to share? Send them over.', v: BRIEF_EMAIL, href: `mailto:${BRIEF_EMAIL}?subject=${encodeURIComponent('New project — GiveUp Solutions')}`, c: '#99f6e4' },
              ].map((x) => (
                <a key={x.t} data-rv href={x.href} {...(x.ext ? { target: '_blank', rel: 'noreferrer' } : {})} className="group flex flex-col justify-between gap-8 rounded-[24px] p-6 text-ink transition-transform duration-300 hover:-translate-y-1.5 md:min-h-[210px]" style={{ background: x.c }}>
                  <span className="flex items-start justify-between gap-4">
                    <span className={`${anton} text-[clamp(1.8rem,4vw,2.6rem)] leading-none`}>{x.t}</span>
                    <span className="grid size-11 shrink-0 place-items-center rounded-full bg-ink text-white transition-transform duration-300 group-hover:rotate-45"><Arrow className="size-4" /></span>
                  </span>
                  <span>
                    <span className="block text-[14.5px] text-ink/70">{x.d}</span>
                    <span className="mt-1 block truncate text-[16px] font-bold">{x.v}</span>
                  </span>
                </a>
              ))}
            </div>

            <div className="mt-20 grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-[6vw]">
              <h2 data-rv className={`${anton} text-[clamp(2.2rem,7vw,4.4rem)] leading-[0.95]`}>
                Before you <span className={serif} style={{ color: '#ffd56b' }}>ask…</span>
              </h2>
              <div>
                {COOK_FAQ.map((f, k) => (
                  <details key={f.q} data-rv className="ck-faq group border-t border-white/15 py-1 last:border-b" open={k === 0}>
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 text-[17px] font-bold md:text-[19px]">
                      {f.q}
                      <span className="grid size-8 shrink-0 place-items-center rounded-full border border-white/30 text-[18px] leading-none transition-transform duration-300 group-open:rotate-45">+</span>
                    </summary>
                    <p className="pb-5 text-[15.5px] leading-relaxed text-white/70">{f.a}</p>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>
      {footer}
    </div>
  )
}

