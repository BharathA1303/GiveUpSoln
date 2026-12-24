import { useRef, type CSSProperties, type ReactNode } from 'react'
import { siGoogleanalytics, siGoogletagmanager, siGoogleads, siMeta, siGooglesearchconsole, siLooker, siMetabase, siMixpanel, siHotjar, siPython, siPandas, siJupyter, siPostgresql, siGooglebigquery, siGooglesheets, siStreamlit } from 'simple-icons'
import { gsap, useGSAP } from '../../lib/gsap'
import { Chars, Line, Marquee } from '../kit'
import { anton, baseMotion, CtaSection, Crumb, FaqSection, HeroButtons, PROJECTS, ProofGrid, Tag, TechTile, type QA, type Tech } from './svc'

const PAPER = '#f6f1e6'
const INK = '#16140f'
const AMBER = '#f59e0b'
const GREEN = '#15803d'
const RED = '#dc2626'

/* ------------------------------------------------------------------ content */

const QUESTIONS = ['Which ad actually pays?', 'Where do people drop off?', 'Who buys twice?', 'What should we stop doing?', 'Which page loses leads?', 'Is Instagram worth it?', 'What sold best this month?']

const FUNNEL = [
  { label: 'Visitors', n: '10,000', w: 100, note: 'People who found you' },
  { label: 'Interested', n: '3,400', w: 66, note: 'Slow page: many leave here', leak: true },
  { label: 'Enquiries', n: '620', w: 40, note: 'Form too long: fixable' },
  { label: 'Customers', n: '148', w: 22, note: 'The number that matters' },
]

const LOOP = [
  { t: 'Measure', d: 'Clean tracking on your site, ads, WhatsApp and sales, so every lead has a source.' },
  { t: 'Learn', d: 'One dashboard and a weekly plain-English summary of what changed and why.' },
  { t: 'Act', d: 'Fix the leaks, shift budget to what works, test one idea at a time.' },
  { t: 'Repeat', d: 'Every month the numbers get a little better, and you know exactly why.' },
]

const ROW_A: Tech[] = [
  { icon: siGoogleanalytics, name: 'Google Analytics 4', color: '#E37400' },
  { icon: siGoogletagmanager, name: 'Tag Manager', color: '#246FDB' },
  { icon: siGoogleads, name: 'Google Ads', color: '#4285F4' },
  { icon: siMeta, name: 'Meta Ads', color: '#0467DF' },
  { icon: siGooglesearchconsole, name: 'Search Console', color: '#458CF5' },
  { icon: siLooker, name: 'Looker Studio', color: '#4285F4' },
  { icon: siMixpanel, name: 'Mixpanel', color: '#7856FF' },
  { icon: siHotjar, name: 'Hotjar', color: '#FF3C00' },
]
const ROW_B: Tech[] = [
  { icon: siMetabase, name: 'Metabase', color: '#509EE3' },
  { icon: siPython, name: 'Python', color: '#3776AB' },
  { icon: siPandas, name: 'pandas', color: '#150458' },
  { icon: siJupyter, name: 'Jupyter', color: '#F37626' },
  { icon: siPostgresql, name: 'PostgreSQL', color: '#4169E1' },
  { icon: siGooglebigquery, name: 'BigQuery', color: '#669DF6' },
  { icon: siGooglesheets, name: 'Google Sheets', color: '#34A853' },
  { icon: siStreamlit, name: 'Streamlit', color: '#FF4B4B' },
]

export const FAQ: QA[] = [
  { q: 'What is business growth intelligence?', a: 'It means setting up your business so every visit, lead and sale is tracked, then turning that data into clear dashboards and advice: what is working, what is leaking money and what to do next.' },
  { q: 'Do I need a lot of data to start?', a: 'No. Even a small business with a website, a WhatsApp number and a few ads has enough to learn from. We set up clean tracking first, and the insights get sharper every week.' },
  { q: 'Do you run Google and Meta ads too?', a: 'Yes. We plan and run Google and Meta campaigns and measure them down to the lead and sale, so budget moves to the ads that actually bring customers.' },
  { q: 'How soon will I see results?', a: 'Tracking and a first dashboard usually go live within one to two weeks. Clear patterns show up within the first month, and improvements build from there.' },
  { q: 'Will I understand the dashboards?', a: 'That is the whole point. We keep dashboards to the few numbers that matter for your business, and send a short plain-English summary so you never have to decode charts.' },
  { q: 'Is my customer data safe?', a: 'Yes. Your data stays in accounts you own, we only collect what is needed, and we follow India’s DPDP Act rules for consent and privacy.' },
]

/* ------------------------------------------------------------------ hero dashboard */

function Dashboard() {
  const kpi = (label: string, value: number, prefix: string, delta: string, up: boolean, k: number) => (
    <div className="rounded-2xl border border-ink/10 bg-white p-4">
      <p className="font-mono text-[10px] tracking-[0.14em] text-ink/50 uppercase">{label}</p>
      <p className={`${anton} mt-1.5 text-[clamp(1.6rem,3vw,2.4rem)] leading-none`}>
        {prefix}<span data-count={value} data-k={k}>{value.toLocaleString('en-IN')}</span>
      </p>
      <p className="mt-1.5 text-[12px] font-semibold" style={{ color: up ? GREEN : RED }}>{up ? '▲' : '▼'} {delta}</p>
    </div>
  )
  return (
    <div className="relative mx-auto w-full max-w-[560px]">
      <div data-dash className="rounded-[26px] border border-ink/12 bg-[#fffdf8] p-4 shadow-[0_40px_80px_-40px_rgb(22_20_15/0.45)] md:p-5">
        <div className="mb-4 flex items-center justify-between">
          <p className="text-[14px] font-semibold">This week</p>
          <span className="rounded-full bg-ink/5 px-3 py-1 font-mono text-[10px] tracking-[0.14em] text-ink/55 uppercase">Sample dashboard</span>
        </div>
        <div className="grid grid-cols-3 gap-2.5 md:gap-3">
          {kpi('Leads', 248, '', '18% vs last week', true, 0)}
          {kpi('Cost / lead', 212, '₹', '9% cheaper', true, 1)}
          {kpi('Sales', 61, '', '12% up', true, 2)}
        </div>
        <div className="mt-3 rounded-2xl border border-ink/10 bg-white p-4">
          <div className="flex items-center justify-between">
            <p className="font-mono text-[10px] tracking-[0.14em] text-ink/50 uppercase">Leads by day</p>
            <p className="text-[11px] font-semibold" style={{ color: GREEN }}>Best day: Thu</p>
          </div>
          <svg viewBox="0 0 300 110" className="mt-2 h-auto w-full" aria-hidden="true">
            {[25, 55, 85].map((y) => <line key={y} x1="0" x2="300" y1={y} y2={y} stroke="rgb(22 20 15 / 0.07)" />)}
            <path data-area d="M0 90 C30 85 50 70 80 72 S130 50 160 40 S220 52 250 30 S285 18 300 14 V110 H0Z" fill="rgb(245 158 11 / 0.14)" />
            <path data-chart pathLength={1} strokeDasharray="1" d="M0 90 C30 85 50 70 80 72 S130 50 160 40 S220 52 250 30 S285 18 300 14" fill="none" stroke={AMBER} strokeWidth="3" strokeLinecap="round" />
            <circle data-pt cx="250" cy="30" r="5" fill={INK} />
          </svg>
        </div>
        <div className="mt-3 grid grid-cols-[1fr_auto] items-center gap-4 rounded-2xl p-4 text-white" style={{ background: INK }}>
          <div>
            <p className="font-mono text-[10px] tracking-[0.14em] text-white/50 uppercase">Weekly insight</p>
            <p className="mt-1 text-[14px] leading-snug">Instagram leads buy 2x more often. Move ₹5,000 from search to Reels.</p>
          </div>
          <span className="grid size-10 place-items-center rounded-full text-ink" style={{ background: AMBER }}>
            <svg viewBox="0 0 16 16" className="size-4" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true"><path d="M4 12 12 4M6 4h6v6" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </span>
        </div>
      </div>
      <span data-sticker className="sp-bob absolute -top-4 -right-2 rounded-full px-4 py-2 text-[12px] font-extrabold text-ink shadow-xl md:-right-8 md:text-[13px]" style={{ background: AMBER, ['--r' as string]: '6deg' } as CSSProperties}>
        No more guessing
      </span>
    </div>
  )
}

/* ------------------------------------------------------------------ bento */

function Bento() {
  const card = 'relative overflow-hidden rounded-[26px] border border-ink/10 p-6 md:p-8'
  return (
    <div className="mt-14 grid gap-4 md:grid-cols-6 md:gap-5">
      <article data-rv className={`${card} bg-white md:col-span-4`}>
        <p className="font-mono text-[11px] tracking-[0.18em] text-ink/45 uppercase">01 · Analytics setup</p>
        <h3 className={`${anton} mt-4 text-[clamp(2rem,4.4vw,3.6rem)] leading-[0.92]`}>Every lead gets a source.</h3>
        <p className="mt-3 max-w-[520px] text-[16px] leading-relaxed text-ink/65">Google Analytics 4, Tag Manager and conversion tracking set up properly, so calls, WhatsApp clicks, forms and sales are all counted and credited to the right channel.</p>
        <div className="mt-6 flex flex-wrap gap-2">
          {['Website', 'WhatsApp', 'Calls', 'Forms', 'Sales'].map((x, k) => (
            <span key={x} className="rounded-full px-3.5 py-1.5 text-[13px] font-semibold" style={{ background: k === 4 ? INK : 'rgb(22 20 15 / 0.06)', color: k === 4 ? AMBER : INK }}>{x}</span>
          ))}
        </div>
      </article>
      <article data-rv className={`${card} md:col-span-2`} style={{ background: AMBER }}>
        <p className="font-mono text-[11px] tracking-[0.18em] text-ink/60 uppercase">02 · KPI dashboards</p>
        <h3 className={`${anton} mt-4 text-[clamp(2rem,3.4vw,2.8rem)] leading-[0.92]`}>One screen. The numbers that matter.</h3>
        <div className="mt-6 flex h-20 items-end gap-1.5">
          {[0.4, 0.65, 0.5, 0.85, 0.7, 1].map((h, i) => <i key={i} className="sp-bar block flex-1 rounded-t-md bg-ink" style={{ height: `${h * 100}%`, ['--d' as string]: `${-i * 0.3}s` } as CSSProperties} />)}
        </div>
      </article>
      <article data-rv className={`${card} md:col-span-2`} style={{ background: INK, color: '#fff' }}>
        <p className="font-mono text-[11px] tracking-[0.18em] text-white/50 uppercase">03 · Google & Meta ads</p>
        <h3 className={`${anton} mt-4 text-[clamp(2rem,3.4vw,2.8rem)] leading-[0.92]`}>Budget goes where buyers are.</h3>
        <p className="mt-3 text-[15px] leading-relaxed text-white/65">Campaigns planned, run and measured to the sale, not just the click.</p>
      </article>
      <article data-rv className={`${card} bg-white md:col-span-2`}>
        <p className="font-mono text-[11px] tracking-[0.18em] text-ink/45 uppercase">04 · SEO</p>
        <h3 className={`${anton} mt-4 text-[clamp(2rem,3.4vw,2.8rem)] leading-[0.92]`}>Found on Google. For free.</h3>
        <ol className="mt-5 space-y-2 text-[14px]">
          {['your business', 'competitor one', 'competitor two'].map((x, k) => (
            <li key={x} className="flex items-center gap-3 rounded-xl px-3 py-2" style={{ background: k === 0 ? 'rgb(21 128 61 / 0.1)' : 'rgb(22 20 15 / 0.04)' }}>
              <span className="font-mono text-[12px] opacity-50">#{k + 1}</span>
              <span className={k === 0 ? 'font-semibold' : 'opacity-60'}>{x}</span>
            </li>
          ))}
        </ol>
      </article>
      <article data-rv className={`${card} md:col-span-2`} style={{ background: '#e9e1cf' }}>
        <p className="font-mono text-[11px] tracking-[0.18em] text-ink/50 uppercase">05 · Sales & customer data</p>
        <h3 className={`${anton} mt-4 text-[clamp(2rem,3.4vw,2.8rem)] leading-[0.92]`}>Who buys, what, and how often.</h3>
        <p className="mt-3 text-[15px] leading-relaxed text-ink/65">We dig into your sales sheets and billing data to find best customers, best products and slow months.</p>
      </article>
      <article data-rv className={`${card} md:col-span-6`} style={{ background: GREEN, color: '#fff' }}>
        <div className="grid gap-6 md:grid-cols-[1fr_1.1fr] md:items-center">
          <div>
            <p className="font-mono text-[11px] tracking-[0.18em] text-white/60 uppercase">06 · AI insights</p>
            <h3 className={`${anton} mt-4 text-[clamp(2.2rem,5vw,4.2rem)] leading-[0.92]`}>A weekly note that tells you what to do.</h3>
          </div>
          <div className="rounded-2xl bg-white/10 p-5 text-[15px] leading-relaxed">
            <p className="font-mono text-[11px] tracking-[0.16em] text-white/60 uppercase">Monday, 9:00 AM</p>
            <p className="mt-2">Leads up 18% this week, mostly from Instagram Reels. The pricing page loses half its visitors on phones. Fix the slow image first, then test a shorter form.</p>
          </div>
        </div>
      </article>
    </div>
  )
}

/* ------------------------------------------------------------------ page */

export function GrowthIntel({ footer }: { footer: ReactNode }) {
  const root = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const q = gsap.utils.selector(root)
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      baseMotion(q, 'light')

      const tl = gsap.timeline({ defaults: { ease: 'expo.out' }, delay: 0.1 })
      tl.set(q('[data-hero]'), { visibility: 'visible' })
        .from(q('[data-mast] > *'), { y: -10, autoAlpha: 0, duration: 0.8, stagger: 0.06 })
        .from(q('[data-hero-h1] [data-ch]'), { yPercent: 115, duration: 1.05, stagger: 0.025 }, 0.15)
        .from(q('[data-under]'), { scaleX: 0, duration: 0.9, ease: 'power3.inOut' }, 0.9)
        .from(q('[data-hero-copy] > *'), { y: 24, autoAlpha: 0, duration: 1, stagger: 0.08 }, 0.75)
        .from(q('[data-dash]'), { y: 60, rotate: 2, autoAlpha: 0, duration: 1.4 }, 0.4)
        .fromTo(q('[data-chart]'), { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.6, ease: 'power2.inOut' }, 0.9)
        .from(q('[data-area]'), { autoAlpha: 0, duration: 1 }, 1.6)
        .from(q('[data-pt]'), { scale: 0, transformOrigin: '50% 50%', duration: 0.5, ease: 'back.out(3)' }, 2.2)
        .from(q('[data-sticker]'), { scale: 0, autoAlpha: 0, duration: 0.8, ease: 'back.out(2.4)' }, 1.5)
      if (!reduce) {
        q('[data-count]').forEach((el) => {
          const end = Number((el as HTMLElement).dataset.count)
          const o = { v: 0 }
          el.textContent = '0'
          tl.to(o, { v: end, duration: 1.6, ease: 'power2.out', onUpdate: () => { el.textContent = Math.round(o.v).toLocaleString('en-IN') } }, 0.9)
        })

        /* funnel builds as you scroll */
        const fun = q('[data-sec=funnel]')[0]
        gsap.fromTo(q('[data-bar]'), { scaleX: 0 }, { scaleX: 1, ease: 'power2.out', stagger: 0.25, scrollTrigger: { trigger: fun, start: 'top 70%', end: 'center 55%', scrub: 0.6 } })
        gsap.from(q('[data-note]'), { autoAlpha: 0, x: 20, duration: 0.8, ease: 'expo.out', stagger: 0.15, scrollTrigger: { trigger: fun, start: 'center 70%', once: true } })

        /* the loop: ring draws in, steps light up one after another */
        const loop = q('[data-sec=loop]')[0]
        gsap.fromTo(q('[data-ring]'), { strokeDashoffset: 1 }, { strokeDashoffset: 0, ease: 'none', scrollTrigger: { trigger: loop, start: 'top 70%', end: 'bottom 70%', scrub: 0.6 } })
        q('[data-step]').forEach((el) => {
          gsap.from(el, { autoAlpha: 0.2, y: 16, duration: 0.7, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 80%', toggleActions: 'play none none reverse' } })
        })
      }
    },
    { scope: root },
  )

  return (
    <div ref={root}>
      <main>
        {/* ============================== HERO */}
        <section data-sec="hero" data-theme="light" className="relative overflow-hidden" style={{ background: PAPER, color: INK }}>
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgb(22_20_15/0.045)_1px,transparent_1px)] bg-[size:100%_36px]" />
          <div className="relative min-h-svh px-[5%] pt-24 pb-20 md:pt-28">
            {/* masthead */}
            <div data-hero data-mast className="invisible flex flex-wrap items-center justify-between gap-3 border-y-2 border-ink py-2.5 font-mono text-[10px] tracking-[0.2em] uppercase md:text-[11px]">
              <span>The Growth Daily</span>
              <span className="hidden sm:inline">Chennai edition</span>
              <span>Vol. 01 · Know your numbers</span>
            </div>

            <div className="mt-10 grid items-center gap-14 lg:mt-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12">
              <div>
                <div data-hero className="invisible"><Crumb label="Growth intelligence" color="#b45309" /></div>
                <h1 data-hero data-hero-h1 className={`${anton} invisible mt-6 text-[clamp(3.8rem,17vw,6.6rem)] leading-[0.9] md:text-[clamp(5rem,8.4vw,10rem)]`}>
                  <span className="block overflow-hidden pt-[0.05em]"><Chars text="Guessing" /></span>
                  <span className="relative block w-fit overflow-hidden pt-[0.05em] pb-[0.08em]">
                    <Chars text="is expensive." />
                    <span data-under className="absolute right-0 bottom-0 left-0 h-[0.12em] origin-left" style={{ background: AMBER }} />
                  </span>
                </h1>
                <div data-hero data-hero-copy className="invisible mt-8 max-w-[560px]">
                  <p className="text-[clamp(1.02rem,1.25vw,1.2rem)] leading-relaxed text-ink/75">
                    We set up <strong className="font-semibold text-ink">analytics, dashboards and data-driven ads in Chennai</strong> that show where your customers come from, what they buy and where you lose them. Then we tell you, in plain words, what to do next.
                  </p>
                  <HeroButtons label="Get my numbers" accent={INK} ink={AMBER} secondary={{ label: 'See the funnel', href: '#funnel' }} />
                  <ul className="mt-9 flex flex-wrap gap-x-6 gap-y-2 font-mono text-[11px] tracking-[0.14em] text-ink/55 uppercase">
                    <li>GA4 + ads tracking</li><li>Weekly plain-English notes</li><li>DPDP friendly</li>
                  </ul>
                </div>
              </div>
              <div data-hero className="invisible">
                <Dashboard />
              </div>
            </div>
          </div>
        </section>

        {/* ============================== QUESTIONS TICKER */}
        <div className="overflow-hidden border-y-2 border-ink py-5" style={{ background: AMBER, color: INK }}>
          <Marquee dur={40}>
            {QUESTIONS.map((x) => (
              <span key={x} className={`${anton} flex items-center gap-8 px-8 text-[clamp(1.4rem,3vw,2.4rem)]`}>
                {x}<span className="size-3 rotate-45 bg-ink" />
              </span>
            ))}
          </Marquee>
        </div>

        {/* ============================== WHAT WE TRACK */}
        <section data-theme="light" className="px-[5%] py-24 md:py-32" style={{ background: PAPER, color: INK }}>
          <div className="mx-auto max-w-[1400px]">
            <Tag n="01" color={AMBER}>What we do</Tag>
            <h2 data-title className={`${anton} mt-4 text-[clamp(3rem,9vw,7.6rem)] leading-[0.9]`}>
              <Line>Data in.</Line>
              <Line><span style={{ color: GREEN }}>Decisions out.</span></Line>
            </h2>
            <Bento />
          </div>
        </section>

        {/* ============================== FUNNEL */}
        <section id="funnel" data-sec="funnel" data-theme="dark" className="relative overflow-hidden px-[5%] py-24 text-white md:py-32" style={{ background: INK }}>
          <div className="mx-auto max-w-[1400px]">
            <Tag n="02" color={AMBER}>Find the leaks</Tag>
            <h2 data-title className={`${anton} mt-4 text-[clamp(3rem,8.5vw,7rem)] leading-[0.9]`}>
              <Line>Every business</Line>
              <Line><span style={{ color: AMBER }}>leaks somewhere.</span></Line>
            </h2>
            <p data-rv className="mt-6 max-w-[560px] text-[17px] leading-relaxed text-white/60">
              We map the path from first visit to paying customer, find where people drop off, and fix the biggest leak first. An example:
            </p>
            <div className="mt-14 space-y-3 md:space-y-4">
              {FUNNEL.map((f) => (
                <div key={f.label} className="grid items-center gap-3 md:grid-cols-[1fr_260px] md:gap-8">
                  <div className="relative mx-auto h-16 w-full md:h-20" style={{ width: `calc(${f.w}% * 0.6 + 40%)` }}>
                    <div data-bar className="absolute inset-0 rounded-2xl" style={{ background: f.leak ? RED : f.label === 'Customers' ? AMBER : 'rgb(255 255 255 / 0.12)' }} />
                    <div className="relative flex h-full items-center justify-between px-5 md:px-7">
                      <span className="text-[15px] font-semibold md:text-[17px]" style={{ color: f.label === 'Customers' ? INK : '#fff' }}>{f.label}</span>
                      <span className={`${anton} text-[clamp(1.4rem,2.6vw,2.2rem)]`} style={{ color: f.label === 'Customers' ? INK : '#fff' }}>{f.n}</span>
                    </div>
                  </div>
                  <p data-note className="flex items-center gap-2 font-mono text-[11px] tracking-[0.12em] uppercase md:text-[12px]" style={{ color: f.leak ? '#fca5a5' : 'rgb(255 255 255 / 0.55)' }}>
                    <span className="size-1.5 rounded-full" style={{ background: f.leak ? RED : AMBER }} />
                    {f.note}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ============================== THE LOOP */}
        <section data-sec="loop" data-theme="light" className="overflow-hidden px-[5%] py-24 md:py-32" style={{ background: '#ece4d2', color: INK }}>
          <div className="mx-auto grid max-w-[1400px] items-center gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
            <div className="relative mx-auto aspect-square w-[78%] max-w-[460px] md:w-full">
              <svg viewBox="0 0 200 200" className="absolute inset-0 h-full w-full -rotate-90" aria-hidden="true">
                <circle cx="100" cy="100" r="86" fill="none" stroke="rgb(22 20 15 / 0.1)" strokeWidth="2" />
                <circle data-ring cx="100" cy="100" r="86" fill="none" stroke={INK} strokeWidth="2.5" pathLength={1} strokeDasharray="1" />
              </svg>
              <div className="sp-spin absolute inset-0" style={{ ['--t' as string]: '10s' } as CSSProperties}>
                <span className="absolute top-[4%] left-1/2 size-4 -translate-x-1/2 rounded-full" style={{ background: AMBER, boxShadow: `0 0 0 6px rgb(245 158 11 / 0.25)` }} />
              </div>
              {LOOP.map((l, k) => {
                const pos = [['50%', '4%'], ['96%', '50%'], ['50%', '96%'], ['4%', '50%']][k]
                return (
                  <span key={l.t} className={`${anton} absolute -translate-x-1/2 -translate-y-1/2 rounded-full px-4 py-2 text-[clamp(1rem,2vw,1.4rem)]`} style={{ left: pos[0], top: pos[1], background: k === 3 ? INK : '#fffdf8', color: k === 3 ? AMBER : INK }}>
                    {l.t}
                  </span>
                )
              })}
              <div className="absolute inset-[22%] grid place-items-center rounded-full text-center" style={{ background: INK, color: '#fff' }}>
                <p className={`${anton} text-[clamp(1.6rem,4vw,2.8rem)] leading-[0.95]`}>Every<br />month,<br /><span style={{ color: AMBER }}>better.</span></p>
              </div>
            </div>
            <div>
              <Tag n="03" color={GREEN}>How we work</Tag>
              <h2 data-title className={`${anton} mt-4 text-[clamp(3rem,7.5vw,6.4rem)] leading-[0.9]`}>
                <Line>Not a report.</Line>
                <Line><span style={{ color: GREEN }}>A habit.</span></Line>
              </h2>
              <ol className="mt-10 space-y-6">
                {LOOP.map((l, k) => (
                  <li key={l.t} data-step className="grid grid-cols-[48px_1fr] gap-4 border-t border-ink/15 pt-5">
                    <span className="font-mono text-[12px] text-ink/45">0{k + 1}</span>
                    <div>
                      <h3 className="text-[clamp(1.3rem,2vw,1.6rem)] font-semibold tracking-[-0.02em]">{l.t}</h3>
                      <p className="mt-1 text-[15px] leading-relaxed text-ink/65">{l.d}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        {/* ============================== STACK */}
        <section data-theme="light" className="overflow-hidden py-24 md:py-32" style={{ background: PAPER, color: INK }}>
          <div className="px-[5%]">
            <Tag n="04" color={AMBER}>The toolkit</Tag>
            <h2 data-title className={`${anton} mt-4 text-[clamp(2.8rem,8vw,6.5rem)] leading-[0.92]`}>
              <Line>Tools you trust.</Line>
              <Line><span className="opacity-35">Accounts</span> <span style={{ color: GREEN }}>you own.</span></Line>
            </h2>
          </div>
          <div className="mt-14 space-y-4 md:space-y-5" data-rv>
            <Marquee dur={42}>{ROW_A.map((t) => <TechTile key={t.name} t={t} dark={false} />)}</Marquee>
            <Marquee dur={48} reverse>{ROW_B.map((t) => <TechTile key={t.name} t={t} dark={false} />)}</Marquee>
          </div>
        </section>

        {/* ============================== PROOF */}
        <section data-theme="light" className="bg-white px-[5%] py-24 text-ink md:py-32">
          <div className="mx-auto max-w-[1400px]">
            <Tag n="05" color={AMBER}>Receipts</Tag>
            <h2 data-title className={`${anton} mt-4 text-[clamp(3rem,8.5vw,7rem)] leading-[0.9]`}>
              <Line>Built to be</Line>
              <Line><span style={{ color: GREEN }}>measured.</span></Line>
            </h2>
            <ProofGrid
              items={[
                { ...PROJECTS.dv, angle: 'One-tap calls, site-visit bookings and a chat assistant, so every enquiry is a lead you can count and follow up.' },
                { ...PROJECTS.hive, angle: 'Live views of projects, classes and activity give HODs real numbers instead of chasing updates on WhatsApp.' },
                { ...PROJECTS.rani, angle: 'A guided, step-by-step registration flow, so it is clear exactly where families pause and what to improve.' },
              ]}
            />
          </div>
        </section>

        <FaqSection faq={FAQ} n="06" accent={AMBER} bg={PAPER} title={['Asked a lot.', 'Answered here.']} />

        <CtaSection slug="business-growth-intelligence" lines={['Want to know', 'what works?', 'Let’s cook.']} accent={AMBER} bg={INK}>
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgb(255_255_255/0.04)_1px,transparent_1px)] bg-[size:100%_36px]" />
        </CtaSection>
      </main>
      {footer}
    </div>
  )
}
