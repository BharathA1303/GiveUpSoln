import { useEffect, useRef, useState, type ReactNode } from 'react'
import { siLangchain, siN8n, siZapier, siWhatsapp, siPython, siFastapi, siHuggingface, siGooglegemini, siAnthropic, siOllama, siPostgresql, siMake, siSupabase, siGooglesheets } from 'simple-icons'
import { gsap, useGSAP } from '../../lib/gsap'
import { Chars, Line, Marquee } from '../kit'
import { anton, baseMotion, CtaSection, Crumb, FaqSection, HeroButtons, PROJECTS, ProofGrid, Tag, TechTile, useLive, type QA, type Tech } from './svc'

const LIME = '#c4ff5a'
const VIO = '#8b5cf6'
const BG = '#0c0818'

/* ------------------------------------------------------------------ content */

const AGENTS = [
  { name: 'Support bot', where: 'WhatsApp · website chat', you: '“Do you deliver to Velachery?”', it: 'Answers from your own price list and FAQs, day or night, in English or Tamil. Hands over to a person when it should.' },
  { name: 'Lead qualifier', where: 'Ads · forms · DMs', you: '“I need 200 T-shirts by Friday.”', it: 'Asks the right follow-up questions, scores the lead and drops it into your CRM with a summary for your sales team.' },
  { name: 'Document brain', where: 'PDFs · policies · manuals', you: '“What is our refund rule for damaged items?”', it: 'Searches your own documents and answers with the exact source, so your team stops digging through folders.' },
  { name: 'Ops autopilot', where: 'Sheets · email · CRM · billing', you: 'New order comes in.', it: 'Creates the invoice, updates the sheet, pings the warehouse and emails the customer. No copy-paste.' },
  { name: 'Report writer', where: 'Every morning, 9 AM', you: '“How did we do yesterday?”', it: 'Pulls numbers from your tools and sends a short, plain-English summary to WhatsApp or email.' },
  { name: 'Content helper', where: 'Posts · emails · replies', you: '“Draft this week’s offer post.”', it: 'Writes first drafts in your brand’s voice. A person always approves before anything goes out.' },
]

const RULES = [
  { t: 'A human in the loop', d: 'Anything risky waits for a person to approve: refunds, big orders, public posts.', icon: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm-7 8a7 7 0 0 1 14 0' },
  { t: 'Knows when to hand over', d: 'If it is unsure, it says so and passes the chat to your team with the full context.', icon: 'M4 12h12M12 6l6 6-6 6' },
  { t: 'Your data stays yours', d: 'We pick models and hosting that fit your privacy needs, including private and on-premise setups.', icon: 'M6 10V8a6 6 0 1 1 12 0v2M5 10h14v10H5z' },
  { t: 'Every action is logged', d: 'See what it answered, what it did and why. Easy to review, easy to improve.', icon: 'M5 5h14M5 10h14M5 15h9M5 20h6' },
]

const LOG = [
  { cmd: 'map --busywork', out: 'We sit with your team and list the repetitive jobs that eat the week.' },
  { cmd: 'pick --biggest-win', out: 'We start with the one task that saves the most hours, not ten at once.' },
  { cmd: 'build --pilot', out: 'A working pilot on your real data in a couple of weeks. You test it live.' },
  { cmd: 'tune --with-feedback', out: 'We read the logs together and fix what it gets wrong until it is reliable.' },
  { cmd: 'scale --next', out: 'Then we connect the next task, and the next. Hours saved keep stacking up.' },
]

const ROW_A: Tech[] = [
  { text: 'OpenAI', name: 'GPT models', color: '#ffffff' },
  { icon: siAnthropic, name: 'Claude', color: '#D97757' },
  { icon: siGooglegemini, name: 'Gemini', color: '#8E75B2' },
  { icon: siOllama, name: 'Ollama', color: '#ffffff' },
  { icon: siHuggingface, name: 'Hugging Face', color: '#FFD21E' },
  { icon: siLangchain, name: 'LangChain', color: '#1C3C3C' },
  { icon: siPython, name: 'Python', color: '#FFD43B' },
]
const ROW_B: Tech[] = [
  { icon: siN8n, name: 'n8n', color: '#EA4B71' },
  { icon: siZapier, name: 'Zapier', color: '#FF4F00' },
  { icon: siMake, name: 'Make', color: '#6D00CC' },
  { icon: siWhatsapp, name: 'WhatsApp API', color: '#25D366' },
  { icon: siFastapi, name: 'FastAPI', color: '#009688' },
  { icon: siPostgresql, name: 'pgvector', color: '#4169E1' },
  { icon: siSupabase, name: 'Supabase', color: '#3FCF8E' },
  { icon: siGooglesheets, name: 'Google Sheets', color: '#34A853' },
]

export const FAQ: QA[] = [
  { q: 'What kind of work can AI agents take over?', a: 'Repetitive jobs with clear rules: answering common questions, qualifying leads, reading documents, moving data between tools, writing first drafts and daily reports. If your team does it the same way every day, it is a good candidate.' },
  { q: 'What if the bot gives a wrong answer?', a: 'We keep it grounded in your own documents and data, tell it to admit when it is unsure and hand over to a person, and require human approval for anything risky. Every answer is logged so we can review and improve it.' },
  { q: 'Is my business data safe?', a: 'Yes. We only connect what the agent needs, use providers that do not train on your data, and can run models privately or on your own servers when privacy matters most.' },
  { q: 'Can you build a WhatsApp bot for my business?', a: 'Yes. We use the official WhatsApp Business API, so your bot can answer customers, send updates and pass chats to your team on the same number.' },
  { q: 'How long does it take?', a: 'A focused pilot for one task usually takes two to four weeks. Bigger setups that connect several tools are built step by step, so you see results early.' },
  { q: 'What does it cost to run?', a: 'There is the one-time build, plus a small running cost for the AI model and hosting that depends on how many chats or tasks it handles. We estimate both upfront so there are no surprises.' },
  { q: 'Will it work with the tools we already use?', a: 'Most likely. Google Sheets, Gmail, Zoho, HubSpot, Shopify, Razorpay and almost any tool with an API can be connected with n8n, Zapier, Make or custom code.' },
]

/* ------------------------------------------------------------------ hero chat */

type Msg = { who: 'them' | 'bot' | 'sys'; text: string }
const SCRIPT: Msg[] = [
  { who: 'them', text: 'Hi, do you deliver to Velachery?' },
  { who: 'bot', text: 'Yes! Same-day delivery before 6 PM. Want me to book a slot for you?' },
  { who: 'them', text: 'Tomorrow morning please' },
  { who: 'bot', text: 'Done. Tomorrow, 10–11 AM. Details sent to this chat.' },
  { who: 'sys', text: 'Order created · Sheet updated · Team notified' },
]

function HeroChat() {
  const ref = useRef<HTMLDivElement>(null)
  const live = useLive(ref)
  const [shown, setShown] = useState(SCRIPT.length) // render the full chat for no-JS / reduced motion
  const [typing, setTyping] = useState(false)

  useEffect(() => {
    if (!live) return
    let k = 0
    let t: number
    const step = () => {
      if (k === 0) setShown(0)
      if (k >= SCRIPT.length) {
        t = window.setTimeout(() => { k = 0; step() }, 3200)
        return
      }
      const m = SCRIPT[k]
      if (m.who === 'bot') {
        setTyping(true)
        t = window.setTimeout(() => { setTyping(false); setShown(++k); t = window.setTimeout(step, 1100) }, 1300)
      } else {
        t = window.setTimeout(() => { setShown(++k); step() }, k === 0 ? 700 : 1200)
      }
    }
    step()
    return () => window.clearTimeout(t)
  }, [live])

  return (
    <div ref={ref} className="relative mx-auto w-full max-w-[440px]">
      <div data-chat className="overflow-hidden rounded-[28px] border border-white/10 bg-[#141022] shadow-[0_50px_120px_-40px_rgb(139_92_246/0.6)]">
        <div className="flex items-center gap-3 border-b border-white/8 px-5 py-4">
          <span className="grid size-10 place-items-center rounded-full text-ink" style={{ background: LIME }}>
            <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M6 9h12v9H6zM12 5v4M9.5 13h.01M14.5 13h.01" strokeLinecap="round" /></svg>
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-[15px] font-semibold text-white">Your Store · Assistant</p>
            <p className="flex items-center gap-1.5 text-[12px] text-white/50"><span className="size-1.5 rounded-full bg-[#4ade80]" /> always online</p>
          </div>
          <span className="rounded-full bg-white/8 px-3 py-1 font-mono text-[11px] text-white/60">2:14 AM</span>
        </div>
        <div className="flex min-h-[340px] flex-col justify-end gap-2.5 p-4 md:min-h-[380px] md:p-5">
          {SCRIPT.slice(0, shown).map((m, k) =>
            m.who === 'sys' ? (
              <div key={k} className="ai-pop mt-1 flex items-center gap-2 self-center rounded-full px-3.5 py-2 text-[12px] font-semibold text-ink" style={{ background: LIME }}>
                <svg viewBox="0 0 16 16" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true"><path d="M3 8.5l3 3L13 4.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
                {m.text}
              </div>
            ) : (
              <p
                key={k}
                className={`ai-pop max-w-[82%] rounded-[18px] px-4 py-2.5 text-[14px] leading-snug ${m.who === 'them' ? 'self-end rounded-br-md bg-white text-ink' : 'self-start rounded-bl-md text-white'}`}
                style={m.who === 'bot' ? { background: VIO } : undefined}
              >
                {m.text}
              </p>
            ),
          )}
          {typing && (
            <span className="ai-pop flex w-fit gap-1 self-start rounded-[18px] rounded-bl-md px-4 py-3.5" style={{ background: VIO }}>
              {[0, 1, 2].map((d) => <i key={d} className="ai-dot size-1.5 rounded-full bg-white" style={{ animationDelay: `${d * 0.15}s` }} />)}
            </span>
          )}
        </div>
      </div>

      <span data-sticker className="sp-bob absolute -top-5 -right-2 flex items-center gap-2 rounded-2xl bg-white px-3.5 py-2 text-[12px] font-bold text-ink shadow-xl md:-right-10 md:text-[13px]" style={{ ['--r' as string]: '6deg' }}>
        <svg viewBox="0 0 24 24" className="size-4" fill="currentColor" aria-hidden="true"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z" /></svg>
        You’re asleep
      </span>
      <span data-sticker className="sp-bob absolute -bottom-5 -left-2 rounded-2xl px-3.5 py-2 font-mono text-[11px] font-bold text-ink shadow-xl md:-left-10 md:text-[12px]" style={{ background: LIME, ['--r' as string]: '-5deg', ['--d' as string]: '-2s' }}>
        replied in 3s
      </span>
    </div>
  )
}

/* ------------------------------------------------------------------ the flow (SVG + SMIL packets: cheap, scale-safe) */

function Node({ x, y, w, h, title, sub, fill, ink }: { x: number; y: number; w: number; h: number; title: string; sub: string; fill: string; ink: string }) {
  return (
    <g data-node>
      <rect x={x} y={y} width={w} height={h} rx={22} fill={fill} />
      <text x={x + 24} y={y + h / 2 - 6} fill={ink} fontSize="22" fontWeight="700" fontFamily="Inter, sans-serif">{title}</text>
      <text x={x + 24} y={y + h / 2 + 22} fill={ink} opacity="0.6" fontSize="15" fontFamily="var(--font-mono), monospace">{sub}</text>
    </g>
  )
}

function Flow({ vertical }: { vertical: boolean }) {
  if (vertical) {
    const W = 420
    const wires = ['M210 120 V 230', 'M210 330 C 210 390 80 390 80 450', 'M210 330 V 450', 'M210 330 C 210 390 340 390 340 450']
    return (
      <svg viewBox={`0 0 ${W} 560`} className="h-auto w-full" role="img" aria-label="A new message goes to the AI, which replies, updates the CRM and alerts the team">
        {wires.map((d, k) => (
          <g key={k}>
            <path d={d} fill="none" stroke="rgb(255 255 255 / 0.12)" strokeWidth="3" />
            <path data-wire id={`wv${k}`} d={d} fill="none" stroke={LIME} strokeWidth="3" pathLength={1} strokeDasharray="1" strokeDashoffset="0" strokeLinecap="round" />
            <circle r="6" fill={LIME}><animateMotion dur={`${1.6 + k * 0.2}s`} repeatCount="indefinite" begin={`${k * 0.4}s`}><mpath href={`#wv${k}`} /></animateMotion></circle>
          </g>
        ))}
        <Node x={60} y={20} w={300} h={100} title="New message" sub="WhatsApp · 2:14 AM" fill="#ffffff" ink="#0b0b10" />
        <Node x={60} y={230} w={300} h={100} title="AI agent" sub="reads · decides" fill={VIO} ink="#ffffff" />
        {[['Reply', 10], ['CRM', 145], ['Alert', 280]].map(([t, x]) => (
          <Node key={t} x={Number(x)} y={450} w={130} h={90} title={String(t)} sub="done" fill={LIME} ink="#0b0b10" />
        ))}
      </svg>
    )
  }
  const wires = ['M300 210 H 400', 'M640 210 C 720 210 720 70 800 70', 'M640 210 H 800', 'M640 210 C 720 210 720 350 800 350']
  return (
    <svg viewBox="0 0 1100 420" className="h-auto w-full" role="img" aria-label="A new message goes to the AI, which replies, updates the CRM and alerts the team">
      {wires.map((d, k) => (
        <g key={k}>
          <path d={d} fill="none" stroke="rgb(255 255 255 / 0.12)" strokeWidth="3" />
          <path data-wire id={`wh${k}`} d={d} fill="none" stroke={LIME} strokeWidth="3" pathLength={1} strokeDasharray="1" strokeDashoffset="0" strokeLinecap="round" />
          <circle r="6" fill={LIME}><animateMotion dur={`${1.4 + k * 0.2}s`} repeatCount="indefinite" begin={`${k * 0.35}s`}><mpath href={`#wh${k}`} /></animateMotion></circle>
        </g>
      ))}
      <Node x={20} y={160} w={280} h={100} title="New message" sub="WhatsApp · 2:14 AM" fill="#ffffff" ink="#0b0b10" />
      <Node x={400} y={160} w={240} h={100} title="AI agent" sub="reads · decides" fill={VIO} ink="#ffffff" />
      <Node x={800} y={20} w={280} h={100} title="Replies to customer" sub="in 3 seconds" fill={LIME} ink="#0b0b10" />
      <Node x={800} y={160} w={280} h={100} title="Updates the CRM" sub="lead + summary" fill={LIME} ink="#0b0b10" />
      <Node x={800} y={300} w={280} h={100} title="Alerts your team" sub="only if needed" fill={LIME} ink="#0b0b10" />
    </svg>
  )
}

/* ------------------------------------------------------------------ page */

export function AiAgents({ footer }: { footer: ReactNode }) {
  const root = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const q = gsap.utils.selector(root)
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      baseMotion(q, 'dark')

      const tl = gsap.timeline({ defaults: { ease: 'expo.out' }, delay: 0.1 })
      tl.set(q('[data-hero]'), { visibility: 'visible' })
        .from(q('[data-hero-crumb]'), { y: 14, autoAlpha: 0, duration: 0.8 })
        .from(q('[data-hero-h1] [data-ch]'), { yPercent: 115, duration: 1, stagger: 0.025 }, 0.15)
        .from(q('[data-hero-copy] > *'), { y: 24, autoAlpha: 0, duration: 1, stagger: 0.08 }, 0.75)
        .from(q('[data-chat]'), { y: 60, scale: 0.94, autoAlpha: 0, duration: 1.4 }, 0.4)
        .from(q('[data-sticker]'), { scale: 0, autoAlpha: 0, duration: 0.8, stagger: 0.15, ease: 'back.out(2.4)' }, 1.2)

      if (!reduce) {
        /* the flow: wires draw as you scroll, nodes pop in after them */
        const flow = q('[data-sec=flow]')[0]
        gsap.fromTo(q('[data-wire]'), { strokeDashoffset: 1 }, { strokeDashoffset: 0, ease: 'none', stagger: 0.12, scrollTrigger: { trigger: flow, start: 'top 70%', end: 'center 50%', scrub: 0.6 } })
        gsap.from(q('[data-node]'), { autoAlpha: 0, y: 20, duration: 0.8, ease: 'expo.out', stagger: 0.08, scrollTrigger: { trigger: flow, start: 'top 72%', once: true } })

        /* agents list: rows slide in from the left */
        gsap.from(q('[data-agent]'), { xPercent: -6, autoAlpha: 0, duration: 1, ease: 'expo.out', stagger: 0.07, scrollTrigger: { trigger: q('[data-sec=agents] ul')[0], start: 'top 80%', once: true } })

        /* the log: each line types itself in */
        q('[data-logline]').forEach((el) => {
          gsap.fromTo(el.querySelector('[data-cmd]'), { clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0% 0 0)', duration: 0.7, ease: 'steps(18)', scrollTrigger: { trigger: el, start: 'top 82%', once: true } })
          gsap.from(el.querySelector('[data-out]'), { autoAlpha: 0, y: 8, duration: 0.6, delay: 0.6, scrollTrigger: { trigger: el, start: 'top 82%', once: true } })
        })
      }
    },
    { scope: root },
  )

  return (
    <div ref={root}>
      <main>
        {/* ============================== HERO */}
        <section data-sec="hero" data-theme="dark" className="relative overflow-hidden text-white" style={{ background: BG }}>
          <div className="pointer-events-none absolute inset-0">
            <div className="sp-grid-bg absolute inset-0" />
            <div className="absolute -top-[20%] -left-[10%] size-[60vmax] rounded-full bg-[radial-gradient(closest-side,rgb(139_92_246/0.35),transparent)]" />
            <div className="absolute -right-[15%] bottom-[0%] size-[50vmax] rounded-full bg-[radial-gradient(closest-side,rgb(196_255_90/0.12),transparent)]" />
          </div>

          <div className="relative grid min-h-svh items-center gap-16 px-[5%] pt-28 pb-24 md:pt-32 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12">
            <div>
              <div data-hero data-hero-crumb className="invisible"><Crumb label="AI agents" color={LIME} /></div>
              <h1 data-hero data-hero-h1 className={`${anton} invisible mt-6 text-[clamp(3.8rem,17vw,6.6rem)] leading-[0.9] md:text-[clamp(5rem,8.6vw,10rem)]`}>
                <span className="block overflow-hidden pt-[0.05em]"><Chars text="Busywork?" /></span>
                <span className="block overflow-hidden pt-[0.05em]" style={{ color: LIME }}><Chars text="Bots got it." /></span>
              </h1>
              <div data-hero data-hero-copy className="invisible mt-7 max-w-[560px]">
                <p className="text-[clamp(1.02rem,1.25vw,1.2rem)] leading-relaxed text-white/72">
                  We build <strong className="font-semibold text-white">AI agents and automations in Chennai</strong> that answer customers, qualify leads, read your documents and move data between your tools. They work the night shift, so your team can do the work that needs people.
                </p>
                <HeroButtons label="Automate something" accent={LIME} ink="#0b0b10" secondary={{ label: 'See the flow', href: '#flow' }} onDark />
                <ul className="mt-9 flex flex-wrap gap-x-6 gap-y-2 font-mono text-[11px] tracking-[0.14em] text-white/45 uppercase">
                  <li>WhatsApp + web</li><li>Human in the loop</li><li>Your data stays yours</li>
                </ul>
              </div>
            </div>
            <div data-hero className="invisible">
              <HeroChat />
            </div>
          </div>
        </section>

        {/* ============================== AGENTS */}
        <section data-sec="agents" data-theme="light" className="relative bg-[#f4f1ff] px-[5%] py-24 text-ink md:py-32">
          <div className="mx-auto max-w-[1400px]">
            <Tag n="01" color={VIO}>What the bots do</Tag>
            <h2 data-title className={`${anton} mt-4 text-[clamp(3rem,9vw,7.6rem)] leading-[0.9]`}>
              <Line>Six jobs your team</Line>
              <Line><span style={{ color: VIO }}>can stop doing.</span></Line>
            </h2>
            <ul className="mt-14 border-t border-ink/12">
              {AGENTS.map((a, k) => (
                <li key={a.name} data-agent className="group relative overflow-hidden border-b border-ink/12">
                  <span className="pointer-events-none absolute inset-0 origin-left scale-x-0 bg-ink transition-transform duration-500 ease-[cubic-bezier(.7,0,.2,1)] group-hover:scale-x-100" />
                  <div className="relative grid gap-3 py-7 transition-colors duration-500 group-hover:text-white md:grid-cols-[80px_1fr_1.25fr] md:items-center md:gap-8 md:px-4 md:py-9">
                    <span className="font-mono text-[12px] opacity-50">{String(k + 1).padStart(2, '0')}</span>
                    <div>
                      <h3 className={`${anton} text-[clamp(2rem,4.2vw,3.6rem)] leading-none`}>{a.name}</h3>
                      <p className="mt-2 font-mono text-[11px] tracking-[0.16em] uppercase opacity-55">{a.where}</p>
                    </div>
                    <div className="space-y-2.5">
                      <p className="w-fit rounded-2xl rounded-br-md bg-white px-4 py-2 text-[14px] text-ink shadow-sm">{a.you}</p>
                      <p className="max-w-[560px] rounded-2xl rounded-bl-md px-4 py-2.5 text-[15px] leading-relaxed text-white" style={{ background: VIO }}>{a.it}</p>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ============================== THE FLOW */}
        <section id="flow" data-sec="flow" data-theme="dark" className="relative overflow-hidden px-[5%] py-24 text-white md:py-32" style={{ background: BG }}>
          <div className="pointer-events-none absolute top-1/3 left-1/2 size-[70vmax] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(139_92_246/0.18),transparent)]" />
          <div className="relative mx-auto max-w-[1400px]">
            <Tag n="02" color={LIME}>How it flows</Tag>
            <h2 data-title className={`${anton} mt-4 text-[clamp(3rem,8.5vw,7rem)] leading-[0.9]`}>
              <Line>One message in.</Line>
              <Line><span style={{ color: LIME }}>Three jobs done.</span></Line>
            </h2>
            <p data-rv className="mt-6 max-w-[560px] text-[17px] leading-relaxed text-white/65">
              A customer writes in at 2 AM. The agent reads it, answers from your own information, saves the lead and only wakes your team if a person is really needed.
            </p>
            <div className="mt-14 hidden md:block"><Flow vertical={false} /></div>
            <div className="mx-auto mt-12 max-w-[420px] md:hidden"><Flow vertical /></div>
          </div>
        </section>

        {/* ============================== GUARDRAILS */}
        <section data-theme="light" className="bg-white px-[5%] py-24 text-ink md:py-32">
          <div className="mx-auto max-w-[1400px]">
            <Tag n="03" color={VIO}>Guardrails</Tag>
            <h2 data-title className={`${anton} mt-4 text-[clamp(3rem,8.5vw,7rem)] leading-[0.9]`}>
              <Line>Smart, but</Line>
              <Line><span style={{ color: VIO }}>on a leash.</span></Line>
            </h2>
            <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {RULES.map((r) => (
                <div key={r.t} data-rv className="group rounded-[26px] border border-ink/10 bg-[#f4f1ff] p-7 transition-transform duration-500 hover:-translate-y-1.5">
                  <span className="grid size-12 place-items-center rounded-2xl text-white transition-transform duration-500 group-hover:rotate-[-8deg]" style={{ background: VIO }}>
                    <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={r.icon} /></svg>
                  </span>
                  <h3 className="mt-6 text-[22px] font-semibold tracking-[-0.03em]">{r.t}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-ink/65">{r.d}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ============================== PROCESS AS A TERMINAL LOG */}
        <section data-theme="dark" className="relative overflow-hidden bg-[#08060f] px-[5%] py-24 text-white md:py-32">
          <div className="mx-auto grid max-w-[1400px] gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <div>
              <Tag n="04" color={LIME}>How we ship</Tag>
              <h2 data-title className={`${anton} mt-4 text-[clamp(3rem,7.5vw,6.4rem)] leading-[0.9]`}>
                <Line>Small pilot.</Line>
                <Line><span style={{ color: LIME }}>Big hours back.</span></Line>
              </h2>
            </div>
            <div data-rv className="overflow-hidden rounded-[22px] border border-white/10 bg-[#110d1d]">
              <div className="flex items-center gap-2 border-b border-white/8 px-5 py-3.5">
                <i className="size-2.5 rounded-full bg-[#ff5f57]" /><i className="size-2.5 rounded-full bg-[#febc2e]" /><i className="size-2.5 rounded-full bg-[#28c840]" />
                <span className="ml-3 font-mono text-[12px] text-white/45">giveup@automate ~ </span>
              </div>
              <ol className="space-y-6 p-5 font-mono text-[13px] md:p-8 md:text-[15px]">
                {LOG.map((l, k) => (
                  <li key={l.cmd} data-logline>
                    <p data-cmd className="whitespace-nowrap">
                      <span className="text-white/35">{String(k + 1).padStart(2, '0')} </span>
                      <span style={{ color: LIME }}>$</span> {l.cmd}
                    </p>
                    <p data-out className="mt-1.5 pl-7 font-sans text-[15px] leading-relaxed text-white/65 md:text-[16px]">{l.out}</p>
                  </li>
                ))}
                <li className="flex items-center gap-2 text-white/35"><span style={{ color: LIME }}>$</span><span className="sp-caret h-4 w-2" style={{ background: LIME }} /></li>
              </ol>
            </div>
          </div>
        </section>

        {/* ============================== STACK */}
        <section data-theme="dark" className="relative overflow-hidden py-24 text-white md:py-32" style={{ background: BG }}>
          <div className="px-[5%]">
            <Tag n="05" color={LIME}>The stack</Tag>
            <h2 data-title className={`${anton} mt-4 text-[clamp(2.8rem,8vw,6.5rem)] leading-[0.92]`}>
              <Line>Best model</Line>
              <Line><span className="text-white/35">for the job.</span> <span style={{ color: LIME }}>Not the hype.</span></Line>
            </h2>
          </div>
          <div className="mt-14 space-y-4 md:space-y-5" data-rv>
            <Marquee dur={38}>{ROW_A.map((t) => <TechTile key={t.name} t={t.name === 'LangChain' ? { ...t, color: '#ffffff' } : t} />)}</Marquee>
            <Marquee dur={44} reverse>{ROW_B.map((t) => <TechTile key={t.name} t={t} />)}</Marquee>
          </div>
        </section>

        {/* ============================== PROOF */}
        <section data-theme="light" className="bg-[#f4f1ff] px-[5%] py-24 text-ink md:py-32">
          <div className="mx-auto max-w-[1400px]">
            <Tag n="06" color={VIO}>Receipts</Tag>
            <h2 data-title className={`${anton} mt-4 text-[clamp(3rem,8.5vw,7rem)] leading-[0.9]`}>
              <Line>AI we already</Line>
              <Line><span style={{ color: VIO }}>put to work.</span></Line>
            </h2>
            <ProofGrid
              items={[
                { ...PROJECTS.hive, angle: 'An AI coach reads each student’s resume and tells them, honestly, how placement-ready it is and what to fix.' },
                { ...PROJECTS.notes, angle: 'Upload a PDF, slide deck or even a photo of handwritten notes. AI reads it and turns it into a practice quiz.' },
                { ...PROJECTS.dv, angle: 'A built-in chat assistant answers buyer questions and books site visits, so browsers turn into real leads.' },
              ]}
            />
          </div>
        </section>

        <FaqSection faq={FAQ} n="07" accent={LIME} bg={BG} dark title={['Asked a lot.', 'Answered here.']} />

        <CtaSection slug="ai-agents-automation" lines={['What should', 'the bots do?', 'Let’s cook.']} accent={LIME} bg="#120a26">
          <div aria-hidden="true" className="pointer-events-none absolute top-1/2 left-1/2 -mt-[24vmax] -ml-[24vmax] size-[48vmax] rounded-full bg-[radial-gradient(closest-side,rgb(139_92_246/0.35),transparent)]" />
        </CtaSection>
      </main>
      {footer}
    </div>
  )
}
