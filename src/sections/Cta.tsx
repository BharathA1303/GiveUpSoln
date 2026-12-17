import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { gsap, useGSAP } from '../lib/gsap'
import { bindNavTheme } from '../lib/navTheme'
import { Sparkle } from '../components/Sparkle'

const EMAIL = 'hello@giveup.solutions'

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

/** Three-bar heat meter (no emoji) */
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
 * "Let's cook" — pick dishes, a kitchen ticket prints the order live,
 * "Send the order" opens an email with it filled in.
 * Perf: no scroll-scrubbed paint work; looping CSS pauses off screen.
 */
export function Cta() {
  const root = useRef<HTMLElement>(null)
  const totalRef = useRef<HTMLDivElement>(null)
  const [picked, setPicked] = useState<string[]>(['web', 'ai'])
  const [heat, setHeat] = useState<(typeof HEAT)[number]>('spicy')
  const [serve, setServe] = useState<(typeof SERVE)[number]>('this quarter')
  const [sent, setSent] = useState(false)
  const [toast, setToast] = useState(0)

  const order = useMemo(() => {
    const d = new Date()
    const date = d.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: '2-digit' }).toUpperCase()
    const time = d.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })
    const no = `GU-${1000 + ((d.getDate() * 37 + d.getHours() * 11) % 9000)}`
    return { date, time, no }
  }, [])

  const dishes = MENU.filter((m) => picked.includes(m.id))

  // any change to the order "reopens" the ticket
  const edit = <T,>(fn: (v: T) => void) => (v: T) => {
    setSent(false)
    fn(v)
  }
  const toggle = edit((id: string) => setPicked((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id])))

  const mailto = useMemo(() => {
    const subject = dishes.length ? `New order: ${dishes.map((d) => d.name).join(' + ')}` : 'New order from the GiveUp site'
    const body = [`Order ${order.no}`, '', ...(dishes.length ? dishes.map((d) => `- ${d.name}`) : ['- (surprise me)']), '', `Heat: ${heat}`, `Serve: ${serve}`, '', 'About the idea:', ''].join('\n')
    return `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
  }, [dishes, heat, serve, order.no])

  // tick the total when it changes (no remounting)
  useEffect(() => {
    if (totalRef.current) gsap.fromTo(totalRef.current, { clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0% 0 0)', duration: 0.5, ease: 'steps(12)' })
  }, [dishes.length])

  // auto-hide toast
  useEffect(() => {
    if (!toast) return
    const id = window.setTimeout(() => setToast(0), 4200)
    return () => window.clearTimeout(id)
  }, [toast])

  useGSAP(
    () => {
      const q = gsap.utils.selector(root)
      const el = root.current!
      bindNavTheme(el, 'dark', 'dark')

      // pause every looping CSS animation while off screen
      const io = new IntersectionObserver(([e]) => el.classList.toggle('is-live', e.isIntersecting))
      io.observe(el)

      gsap
        .timeline({ defaults: { ease: 'expo.out' }, scrollTrigger: { trigger: el, start: 'top 65%', toggleActions: 'play none none reverse' } })
        .from(q('[data-k-line]'), { yPercent: 110, duration: 1.2, stagger: 0.08 })
        .from(q('[data-k-in]'), { y: 18, autoAlpha: 0, duration: 0.9, stagger: 0.06 }, 0.25)
        .from(q('[data-dish]'), { y: 18, autoAlpha: 0, duration: 0.8, stagger: 0.04 }, 0.35)
        .from(q('[data-ticket]'), { yPercent: -102, duration: 1.6, ease: 'steps(20)' }, 0.4)

      return () => io.disconnect()
    },
    { scope: root },
  )

  const send = () => {
    setSent(true)
    setToast((n) => n + 1)
    const bell = root.current?.querySelector('[data-bell]')
    if (bell) gsap.fromTo(bell, { rotation: -24 }, { rotation: 0, duration: 1.1, ease: 'elastic.out(1.4, 0.25)' })
  }

  return (
    <section ref={root} id="lets-cook" aria-labelledby="cta-title" className="kitchen relative bg-frame p-2.5 md:p-3">
      <div className="relative overflow-hidden rounded-[22px] bg-[#12081f] text-white md:rounded-[30px]">
        {/* static heat glow (no scroll-driven repaint) */}
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(70%_55%_at_50%_118%,rgb(255_90_54/0.38),rgb(219_39_119/0.2)_45%,transparent_75%),radial-gradient(40%_50%_at_0%_0%,rgb(124_58_237/0.3),transparent_70%)]" />

        {/* toast */}
        {toast > 0 && (
          <div key={toast} role="status" className="k-toast absolute top-5 right-5 z-30 flex items-center gap-3 rounded-2xl border border-white/10 bg-[#1d1030]/95 py-2.5 pr-4 pl-2.5 shadow-[0_20px_40px_-16px_rgb(0_0_0/0.8)] md:top-7 md:right-7">
            <span className="grid size-9 place-items-center rounded-xl bg-[#22c55e] text-ink">
              <svg viewBox="0 0 24 24" className="size-5" {...stroke} strokeWidth={2.4}><path d="m5 12 5 5 9-10" /></svg>
            </span>
            <span>
              <span className="block text-[13px] font-semibold">Order #{order.no} is up</span>
              <span className="block text-[11px] text-white/55">Opened in your mail app — just hit send</span>
            </span>
          </div>
        )}

        <div className="relative grid items-center gap-10 px-[6%] pt-20 pb-8 md:grid-cols-[1.25fr_1fr] md:gap-12 md:pt-24 md:pb-10">
          {/* ---------------- left ---------------- */}
          <div>
            <p data-k-in className="flex items-center gap-2.5 font-mono text-[11px] tracking-[0.25em] text-white/55 uppercase">
              <span className="animate-pulse-dot size-2 rounded-full bg-[#ff5a36]" />
              Let&apos;s cook · kitchen&apos;s open
            </p>

            <h2 id="cta-title" className="display mt-4 text-[clamp(2.4rem,5vw,5rem)]">
              <span className="block overflow-hidden pb-[0.06em]">
                <span data-k-line className="block">Bring the idea.</span>
              </span>
              <span className="block overflow-hidden pb-[0.1em]">
                <span data-k-line className="block">
                  We bring <span className="txt-grad">the heat.</span>
                </span>
              </span>
            </h2>

            {/* menu */}
            <p data-k-in className="mt-8 font-mono text-[10px] tracking-[0.25em] text-white/40 uppercase">The menu · tap to add</p>
            <ul className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3">
              {MENU.map((m) => {
                const on = picked.includes(m.id)
                return (
                  <li key={m.id} data-dish>
                    <button
                      type="button"
                      aria-pressed={on}
                      onClick={() => toggle(m.id)}
                      className={`group flex w-full items-center gap-2.5 rounded-xl border px-2.5 py-2 text-left transition-[background-color,border-color,color] duration-200 ${
                        on ? 'border-transparent bg-white text-ink' : 'border-white/10 bg-white/[0.03] text-white/85 hover:border-white/25'
                      }`}
                    >
                      <span
                        data-on={on}
                        className="dish-badge relative grid size-8 shrink-0 place-items-center rounded-[10px] [&_svg]:relative [&_svg]:size-[16px]"
                        style={{ ['--h1' as string]: HUE[m.id][0], ['--h2' as string]: HUE[m.id][1] }}
                      >
                        {m.icon}
                      </span>
                      <span className="min-w-0 flex-1 truncate text-[13px] font-medium">{m.name}</span>
                      <span
                        data-on={on}
                        className="dish-check grid size-[18px] shrink-0 place-items-center rounded-full"
                        style={{ ['--h2' as string]: HUE[m.id][1] }}
                      >
                        <svg viewBox="0 0 24 24" className="size-2.5" {...stroke} strokeWidth={3.5}>
                          <path d="m5 12 5 5 9-10" pathLength="1" />
                        </svg>
                      </span>
                    </button>
                  </li>
                )
              })}
            </ul>

            {/* heat + serve */}
            <div data-k-in className="mt-6 flex flex-col gap-4 sm:flex-row sm:gap-8">
              <fieldset>
                <legend className="font-mono text-[10px] tracking-[0.25em] text-white/40 uppercase">Heat</legend>
                <div className="mt-2 flex gap-1.5">
                  {HEAT.map((h, i) => (
                    <button
                      key={h}
                      type="button"
                      aria-pressed={heat === h}
                      onClick={() => edit(setHeat)(h)}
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
                      onClick={() => edit(setServe)(s)}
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
          </div>

          {/* ---------------- right: ticket ---------------- */}
          <div className="flex justify-center md:justify-end">
            <div className="w-full max-w-[330px]">
              <div className="relative z-20 mx-[-12px] h-3.5 rounded-full bg-[#05030a] shadow-[inset_0_2px_6px_rgb(0_0_0/0.9),0_1px_0_rgb(255_255_255/0.08)]" />
              <div className="relative -mt-1.5 overflow-hidden pb-6">
                <div data-ticket>
                  {/* sway lives on this plain wrapper; the masked ticket inside is never repainted */}
                  <div className="k-sway">
                    <article aria-live="polite" aria-label="Your order" className="ticket relative bg-[#fbfaf6] px-5 pt-6 pb-7 font-mono text-[11px] text-ink">
                      <p className="flex items-center justify-center gap-1.5 text-[12px] font-bold tracking-[0.2em]">
                        <Sparkle className="size-3 text-violet-600" /> GIVEUP KITCHEN
                      </p>
                      <div className="mt-3 flex justify-between text-[10px] text-ink/55">
                        <span>#{order.no}</span>
                        <span>{order.date} · {order.time}</span>
                      </div>

                      <Rule />
                      <ul className="min-h-[72px] space-y-1.5">
                        {dishes.length === 0 && <li className="py-5 text-center text-ink/40">pick from the menu</li>}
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

                      <div className="barcode-ink mt-4 h-7" />
                      <p className="mt-3 text-center text-[10px] font-semibold tracking-[0.15em]">THANK YOU FOR NOT GIVING UP</p>

                      {sent && (
                        <span className="stamp pointer-events-none absolute top-[42%] left-1/2 rounded-md border-[3px] border-[#ff5a36] px-3 py-1 text-[17px] font-bold tracking-[0.15em] whitespace-nowrap text-[#ff5a36]">
                          ORDER UP
                        </span>
                      )}
                    </article>
                  </div>
                </div>
              </div>

              {/* send */}
              <a
                href={mailto}
                onClick={send}
                data-sent={sent}
                className="k-send group relative -mt-1 flex items-center gap-3 overflow-hidden rounded-full bg-white p-1.5 pl-5 text-ink"
              >
                <span className="k-fill pointer-events-none absolute inset-0 rounded-full bg-[#22c55e]" />
                <span className="relative flex-1">
                  <span className="k-label block text-[14px] font-semibold">{sent ? 'Ticket’s up — resend?' : 'Send the order'}</span>
                  <span className="block text-[10.5px] text-ink/55">{sent ? `#${order.no} · check your mail app` : 'Free call · reply within 24h'}</span>
                </span>
                <span data-bell className="relative grid size-10 origin-top place-items-center rounded-full bg-ink text-white transition-colors group-hover:bg-[#ff5a36]">
                  {sent ? (
                    <svg viewBox="0 0 24 24" className="size-5" {...stroke} strokeWidth={2.4}><path d="m5 12 5 5 9-10" /></svg>
                  ) : (
                    <svg viewBox="0 0 24 24" className="size-[18px] transition-transform group-hover:-rotate-12" {...stroke} strokeWidth={1.9}>
                      <path d="M4 17h16M6 17a6 6 0 0 1 12 0M12 8V6M10 6h4" />
                    </svg>
                  )}
                </span>
              </a>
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

function Rule({ thick = false }: { thick?: boolean }) {
  return <div className={`my-3 border-ink/40 ${thick ? 'border-t-2 border-double' : 'border-t border-dashed'}`} />
}

function Line({ k, v }: { k: string; v: string }) {
  return (
    <div className="flex items-baseline gap-2 py-0.5 text-[10.5px]">
      <span className="text-ink/55">{k}</span>
      <span className="mx-1 flex-1 translate-y-[-3px] border-b border-dotted border-ink/25" />
      <span className="font-semibold uppercase">{v}</span>
    </div>
  )
}
