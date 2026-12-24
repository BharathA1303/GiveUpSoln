import { useRef, useState, type ReactNode } from 'react'
import { siFigma, siFramer, siMiro, siStorybook, siTailwindcss, siLottiefiles, siNotion, siReact, siRive } from 'simple-icons'
import { gsap, ScrollTrigger, useGSAP } from '../../lib/gsap'
import { Chars, Line, Marquee } from '../kit'
import { anton, baseMotion, CtaSection, Crumb, FaqSection, HeroButtons, PROJECTS, ProofGrid, settle, Tag, TechTile, type QA, type Tech } from './svc'

const BLUE = '#1d4ed8'
const PINK = '#ff4fa3'
const LIME = '#c4ff5a'
const CANVAS = '#f4f4f6'
const INK = '#0b0b10'

/* ------------------------------------------------------------------ content */

const BOARDS = [
  { n: '01', t: 'Research', hook: 'Talk to real users first.', d: 'Interviews, competitor teardown and a clear map of what your users actually need, before anyone opens Figma.', art: 'research' },
  { n: '02', t: 'Wireframes', hook: 'Get the bones right.', d: 'Low-detail layouts for every screen, so we agree on flow and content before colours and polish.', art: 'wire' },
  { n: '03', t: 'UI design', hook: 'Looks good. Feels better.', d: 'Pixel-tidy screens with clear hierarchy, big tap targets and colours that pass accessibility checks.', art: 'ui' },
  { n: '04', t: 'Prototypes', hook: 'Tap it before we build it.', d: 'Clickable prototypes you can try on your own phone and show to investors or customers.', art: 'proto' },
  { n: '05', t: 'Design systems', hook: 'One set of parts. Every screen.', d: 'Colours, type, buttons, forms and components in one library, so new screens stay consistent and fast to make.', art: 'system' },
  { n: '06', t: 'Brand & creatives', hook: 'Look like you mean it.', d: 'Logos, brand kits, social posts and ad creatives that match the product, not fight it.', art: 'brand' },
]

const STICKIES = [
  { t: 'Listen', d: 'A call about your users, goals and must-haves.', c: '#fde047', r: -3 },
  { t: 'Sketch', d: 'Wireframes for the key screens and flows.', c: '#fbcfe8', r: 2 },
  { t: 'Design', d: 'Full UI with your brand, reviewed together every week.', c: '#bfdbfe', r: -1.5 },
  { t: 'Test', d: 'A clickable prototype tried with real people.', c: '#d9f99d', r: 3 },
  { t: 'Hand off', d: 'Clean Figma files and a design system. Our own developers build it, so nothing gets lost.', c: '#fed7aa', r: -2 },
]

const TECH: Tech[] = [
  { icon: siFigma, name: 'Figma', color: '#F24E1E' },
  { icon: siFramer, name: 'Framer', color: '#0055FF' },
  { icon: siMiro, name: 'Miro', color: '#050038' },
  { icon: siRive, name: 'Rive', color: '#1D1D1D' },
  { icon: siLottiefiles, name: 'Lottie', color: '#00DDB3' },
  { icon: siStorybook, name: 'Storybook', color: '#FF4785' },
  { icon: siTailwindcss, name: 'Tailwind', color: '#06B6D4' },
  { icon: siReact, name: 'React', color: '#087EA4' },
  { icon: siNotion, name: 'Notion', color: '#000000' },
]

export const FAQ: QA[] = [
  { q: 'What do I get at the end of a design project?', a: 'Organised Figma files for every screen, a clickable prototype, and a design system with your colours, type and components. Everything is yours to keep.' },
  { q: 'How long does UI/UX design take?', a: 'A focused app or website design usually takes two to six weeks, depending on the number of screens and how much research is needed. You see progress every week.' },
  { q: 'Can you redesign my existing app or website?', a: 'Yes. We start by finding what confuses users today, then redesign the screens that matter most first, so you get improvements quickly without starting from zero.' },
  { q: 'Do you also build what you design?', a: 'Yes. The same crew designs and develops, so the final product looks exactly like the design and nothing gets lost in a hand-off between agencies.' },
  { q: 'Do you do user research?', a: 'Yes, as much as the project needs: quick user interviews, competitor reviews and testing prototypes with real people before anything is built.' },
  { q: 'Can you design a logo and brand kit too?', a: 'Yes. We design logos, brand colours, type and social media creatives that match your product.' },
]

/* ------------------------------------------------------------------ hero canvas */

function Cursor({ name, color, cls }: { name: string; color: string; cls: string }) {
  return (
    <span className={`ux-cur pointer-events-none absolute top-0 left-0 z-20 ${cls}`}>
      <svg viewBox="0 0 24 24" className="size-5 drop-shadow md:size-6" aria-hidden="true"><path d="M4 2l16 9.5-7 1.8L9.5 20 4 2Z" fill={color} stroke="#fff" strokeWidth="1.5" strokeLinejoin="round" /></svg>
      <span className="ml-4 -mt-1 block w-fit rounded-full px-2.5 py-0.5 text-[11px] font-semibold whitespace-nowrap" style={{ background: color, color: color === LIME ? INK : '#fff' }}>{name}</span>
    </span>
  )
}

function HeroCanvas() {
  return (
    <div data-canvas className="relative mx-auto aspect-[5/4] w-full max-w-[620px] overflow-hidden rounded-[24px] border border-ink/10 bg-white shadow-[0_40px_90px_-40px_rgb(29_78_216/0.45)] [container-type:size]">
      {/* toolbar */}
      <div className="flex h-[9%] items-center gap-[2%] border-b border-ink/8 px-[3%]">
        <span className="size-[1.6cqw] min-h-2 min-w-2 rounded-full bg-[#ff5f57]" /><span className="size-[1.6cqw] min-h-2 min-w-2 rounded-full bg-[#febc2e]" /><span className="size-[1.6cqw] min-h-2 min-w-2 rounded-full bg-[#28c840]" />
        <span className="ml-[3%] font-mono text-[max(9px,1.9cqw)] text-ink/50">checkout-v3.fig</span>
        <span className="ml-auto flex -space-x-1.5">
          <span className="grid size-[4.4cqw] place-items-center rounded-full border-2 border-white text-[max(8px,1.6cqw)] font-bold text-white" style={{ background: PINK }}>S</span>
          <span className="grid size-[4.4cqw] place-items-center rounded-full border-2 border-white text-[max(8px,1.6cqw)] font-bold text-ink" style={{ background: LIME }}>Y</span>
        </span>
      </div>
      <div className="flex h-[91%]">
        {/* layers */}
        <div className="hidden w-[22%] space-y-[6%] border-r border-ink/8 p-[3%] sm:block">
          {['Frame · Checkout', 'Header', 'Product card', 'Price', 'Pay button', 'Tab bar'].map((l, k) => (
            <p key={l} className={`truncate rounded px-[6%] py-[3%] text-[max(8px,1.7cqw)] ${k === 4 ? 'bg-[#dbe4ff] font-semibold text-[#1d4ed8]' : 'text-ink/55'}`} style={{ paddingLeft: k ? '14%' : undefined }}>{l}</p>
          ))}
        </div>
        {/* canvas */}
        <div className="ux-dots relative flex-1" style={{ background: CANVAS }}>
          <p className="absolute top-[5%] left-[22%] font-mono text-[max(8px,1.7cqw)] text-ink/45">Checkout</p>
          <div className="absolute top-[10%] left-[22%] h-[84%] w-[38%] overflow-hidden rounded-[8%/5%] bg-white shadow-sm">
            <div className="h-[34%] bg-[#ffe2ef]" />
            <div className="space-y-[6%] p-[8%]">
              <span className="block h-[1.8cqh] w-[70%] rounded-full bg-ink" />
              <span className="block h-[1.4cqh] w-[45%] rounded-full bg-ink/20" />
              <span className={`${anton} block text-[max(12px,4.4cqw)] leading-none`}>₹2,499</span>
            </div>
            <div className="absolute inset-x-[8%] bottom-[16%]">
              <div className="relative">
                <span className="ux-btn block rounded-full py-[9%] text-center text-[max(8px,1.9cqw)] font-bold text-white" style={{ background: BLUE }}>Pay with UPI</span>
                {/* selection box */}
                <span className="pointer-events-none absolute -inset-[6%] border-[1.5px]" style={{ borderColor: BLUE }}>
                  {['-top-1 -left-1', '-top-1 -right-1', '-bottom-1 -left-1', '-bottom-1 -right-1'].map((p) => <i key={p} className={`absolute size-2 border-[1.5px] bg-white ${p}`} style={{ borderColor: BLUE }} />)}
                </span>
              </div>
              <span className="mt-[8%] block w-fit rounded px-1.5 py-0.5 font-mono text-[max(7px,1.5cqw)] text-white" style={{ background: BLUE }}>W 220 · H 48</span>
            </div>
            <div className="absolute inset-x-0 bottom-0 flex h-[8%] items-center justify-around border-t border-ink/8">
              {[0, 1, 2, 3].map((k) => <i key={k} className="size-[2.4cqw] rounded-full bg-ink/15" />)}
            </div>
          </div>
          {/* comment */}
          <div className="ux-comment absolute top-[30%] right-[4%] w-[32%] rounded-[14px] rounded-tl-sm bg-white p-[3%] shadow-[0_12px_30px_-12px_rgb(0_0_0/0.3)]">
            <p className="text-[max(8px,1.7cqw)] font-semibold" style={{ color: PINK }}>Shyam</p>
            <p className="mt-0.5 text-[max(8px,1.7cqw)] leading-snug text-ink/75">Bigger button for thumbs? Moved it up 12px.</p>
          </div>
          {/* spacing redline */}
          <span className="absolute top-[63%] left-[61%] h-px w-[8%] bg-[#ef4444]" />
          <span className="absolute top-[59%] left-[62%] font-mono text-[max(7px,1.4cqw)] text-[#ef4444]">24</span>
          <Cursor name="Shyam" color={PINK} cls="ux-c1" />
          <Cursor name="You" color={LIME} cls="ux-c2" />
        </div>
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------ artboard art */

function Art({ kind }: { kind: string }) {
  const bar = (w: string, c = 'rgb(11 11 16 / 0.12)', h = 'h-2.5') => <span className={`block ${h} rounded-full`} style={{ width: w, background: c }} />
  switch (kind) {
    case 'research':
      return (
        <div className="grid h-full grid-cols-2 gap-3 p-5">
          {['“I just want to pay fast.”', '“Too many steps.”', '“Where is my order?”', '“Love the dark mode.”'].map((x, k) => (
            <p key={x} className="rounded-xl p-3 text-[13px] leading-snug font-medium" style={{ background: ['#fde047', '#fbcfe8', '#bfdbfe', '#d9f99d'][k], rotate: `${[-2, 1.5, 1, -1.5][k]}deg` }}>{x}</p>
          ))}
        </div>
      )
    case 'wire':
      return (
        <div className="flex h-full flex-col gap-3 p-5">
          <div className="flex h-[38%] items-center justify-center rounded-xl border-2 border-dashed border-ink/25"><svg viewBox="0 0 24 24" className="size-8 text-ink/25" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M3 5h18v14H3zM3 15l5-5 5 5 3-3 5 5" /></svg></div>
          {bar('80%')}{bar('55%')}
          <div className="mt-auto grid grid-cols-2 gap-3"><span className="h-10 rounded-lg border-2 border-ink/25" /><span className="h-10 rounded-lg bg-ink/25" /></div>
        </div>
      )
    case 'ui':
      return (
        <div className="flex h-full flex-col gap-3 p-5">
          <div className="h-[38%] rounded-xl bg-[linear-gradient(135deg,#ff4fa3,#1d4ed8)]" />
          {bar('80%', INK, 'h-3')}{bar('55%')}
          <div className="mt-auto grid grid-cols-2 gap-3"><span className="h-10 rounded-full border-2 border-ink" /><span className="h-10 rounded-full" style={{ background: BLUE }} /></div>
        </div>
      )
    case 'proto':
      return (
        <div className="relative grid h-full grid-cols-3 items-center gap-4 p-5">
          {[0, 1, 2].map((k) => <div key={k} className="aspect-[9/16] rounded-xl border-2 border-ink/15 bg-white" />)}
          <svg viewBox="0 0 300 100" className="pointer-events-none absolute inset-x-5 top-1/2 h-16 -translate-y-1/2" preserveAspectRatio="none" aria-hidden="true">
            <path d="M70 50 C 100 10 120 10 150 50 S 200 90 230 50" fill="none" stroke={BLUE} strokeWidth="2.5" strokeDasharray="6 6" className="ux-dash" />
          </svg>
          <span className="ux-tap absolute top-[46%] left-[22%] size-7 rounded-full border-2" style={{ borderColor: PINK, background: 'rgb(255 79 163 / 0.2)' }} />
        </div>
      )
    case 'system':
      return (
        <div className="grid h-full grid-cols-4 content-center gap-2.5 p-5">
          {[BLUE, PINK, LIME, INK, '#fde047', '#e4e4e7', '#22c55e', '#f97316'].map((c) => <span key={c} className="aspect-square rounded-xl" style={{ background: c }} />)}
          <span className="col-span-2 font-['Anton'] text-[34px] leading-none">Aa</span>
          <span className="col-span-2 self-center rounded-full py-2 text-center text-[12px] font-bold text-white" style={{ background: BLUE }}>Button</span>
        </div>
      )
    default:
      return (
        <div className="grid h-full place-items-center p-5">
          <div className="relative grid size-28 place-items-center rounded-[30%] text-white" style={{ background: INK }}>
            <span className={`${anton} text-[44px]`}>G</span>
            <span className="absolute -top-2 -right-2 size-7 rounded-full" style={{ background: LIME }} />
          </div>
        </div>
      )
  }
}

/* ------------------------------------------------------------------ wireframe → UI slider */

function Reveal() {
  const [x, setX] = useState(50)
  const screen = (wire: boolean) => (
    <div className="flex h-full flex-col gap-[4%] p-[7%]" style={{ background: wire ? '#fafafa' : '#fff' }}>
      <div className="flex items-center justify-between">
        <span className="block h-[0.9em] w-[34%] rounded-full" style={{ background: wire ? 'rgb(11 11 16 / 0.2)' : INK }} />
        <span className="size-[1.8em] rounded-full" style={{ background: wire ? 'transparent' : LIME, border: wire ? '2px dashed rgb(11 11 16 / 0.3)' : 'none' }} />
      </div>
      <div className="relative h-[38%] overflow-hidden rounded-[16px]" style={wire ? { border: '2px dashed rgb(11 11 16 / 0.3)' } : { background: 'linear-gradient(135deg,#ff4fa3,#1d4ed8)' }}>
        {!wire && <span className={`${anton} absolute bottom-[10%] left-[8%] text-[clamp(1.1rem,2.6vw,1.9rem)] leading-none whitespace-nowrap text-white`}>Summer drop</span>}
        {wire && <span className="absolute inset-0 grid place-items-center font-mono text-[12px] text-ink/40">hero image</span>}
      </div>
      <div className="grid grid-cols-2 gap-[5%]">
        {[0, 1].map((k) => (
          <div key={k} className="rounded-[14px] p-[8%]" style={wire ? { border: '2px dashed rgb(11 11 16 / 0.25)' } : { background: k ? '#ffe2ef' : '#dbe4ff' }}>
            <span className="block aspect-square rounded-[10px]" style={{ background: wire ? 'rgb(11 11 16 / 0.08)' : k ? PINK : BLUE }} />
            <span className="mt-[10%] block h-[0.7em] w-[70%] rounded-full" style={{ background: wire ? 'rgb(11 11 16 / 0.2)' : INK }} />
          </div>
        ))}
      </div>
      <span className="mt-auto block rounded-full py-[4%] text-center text-[clamp(11px,1.4vw,15px)] font-bold" style={wire ? { border: '2px dashed rgb(11 11 16 / 0.35)', color: 'rgb(11 11 16 / 0.4)' } : { background: INK, color: LIME }}>Shop now</span>
    </div>
  )
  return (
    <div data-rv className="relative mx-auto aspect-[4/5] w-full max-w-[420px] overflow-hidden rounded-[32px] border-[10px] border-ink bg-white shadow-[0_40px_80px_-40px_rgb(0_0_0/0.5)] select-none">
      <div className="absolute inset-0">{screen(false)}</div>
      <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - x}% 0 0)` }}>{screen(true)}</div>
      <div className="pointer-events-none absolute inset-y-0 w-[3px] -translate-x-1/2" style={{ left: `${x}%`, background: BLUE }}>
        <span className="absolute top-1/2 left-1/2 grid size-11 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full text-white shadow-lg" style={{ background: BLUE }}>
          <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true"><path d="M9 6l-5 6 5 6M15 6l5 6-5 6" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </span>
      </div>
      <span className="pointer-events-none absolute top-3 left-3 rounded-full bg-ink px-2.5 py-1 font-mono text-[10px] tracking-[0.14em] text-white uppercase">Wireframe</span>
      <span className="pointer-events-none absolute top-3 right-3 rounded-full px-2.5 py-1 font-mono text-[10px] tracking-[0.14em] text-white uppercase" style={{ background: BLUE }}>Final UI</span>
      <input
        type="range"
        min={0}
        max={100}
        value={x}
        onChange={(e) => setX(Number(e.target.value))}
        aria-label="Drag to compare the wireframe and the final design"
        className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
      />
    </div>
  )
}

/* ------------------------------------------------------------------ page */

export function UiUxDesign({ footer }: { footer: ReactNode }) {
  const root = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const q = gsap.utils.selector(root)
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      baseMotion(q, 'light')

      const tl = gsap.timeline({ defaults: { ease: 'expo.out' }, delay: 0.1 })
      tl.set(q('[data-hero]'), { visibility: 'visible' })
        .from(q('[data-hero-crumb]'), { y: 14, autoAlpha: 0, duration: 0.8 })
        .from(q('[data-hero-h1] [data-ch]'), { yPercent: 115, duration: 1.05, stagger: 0.025 }, 0.15)
        .from(q('[data-sel]'), { scale: 1.15, autoAlpha: 0, duration: 0.7, ease: 'back.out(2)' }, 0.95)
        .from(q('[data-hero-copy] > *'), { y: 24, autoAlpha: 0, duration: 1, stagger: 0.08 }, 0.8)
        .from(q('[data-canvas]'), { y: 70, rotate: -2, autoAlpha: 0, duration: 1.4 }, 0.4)

      const mm = gsap.matchMedia()
      if (!reduce) {
        /* pan across the canvas of artboards (desktop) */
        mm.add('(min-width: 900px)', () => {
          const sec = q('[data-sec=boards]')[0] as HTMLElement
          const track = q('[data-track]')[0] as HTMLElement
          const dist = () => track.scrollWidth - window.innerWidth + window.innerWidth * 0.06
          gsap.to(track, { x: () => -dist(), ease: 'none', scrollTrigger: { trigger: sec, start: 'top top', end: () => '+=' + dist(), pin: true, scrub: 0.6, invalidateOnRefresh: true } })
          ScrollTrigger.create({ trigger: sec, start: 'top top', end: () => '+=' + dist(), onUpdate: (st) => { const el = q('[data-zoom]')[0]; if (el) el.textContent = `Frame ${Math.min(6, 1 + Math.floor(st.progress * 6))} / 6` } })
        })
        /* design-system tokens snap into place */
        gsap.from(q('[data-token]'), { scale: 0.6, autoAlpha: 0, rotate: () => gsap.utils.random(-12, 12), duration: 0.8, ease: 'back.out(2)', stagger: { each: 0.04, from: 'random' }, scrollTrigger: { trigger: q('[data-sec=system]')[0], start: 'top 65%', once: true } })
        /* sticky notes slap onto the board */
        gsap.from(q('[data-sticky]'), { y: -40, scale: 1.2, autoAlpha: 0, duration: 0.7, ease: 'back.out(2.2)', stagger: 0.12, scrollTrigger: { trigger: q('[data-sec=process]')[0], start: 'top 65%', once: true } })
      }
      settle()
      return () => mm.revert()
    },
    { scope: root },
  )

  return (
    <div ref={root}>
      <main>
        {/* ============================== HERO */}
        <section data-sec="hero" data-theme="light" className="ux-dots relative overflow-hidden text-ink" style={{ background: CANVAS }}>
          <div className="relative grid min-h-svh items-center gap-16 px-[5%] pt-28 pb-24 md:pt-32 lg:grid-cols-[1fr_1fr] lg:gap-10">
            <div>
              <div data-hero data-hero-crumb className="invisible"><Crumb label="UI / UX design" color={BLUE} /></div>
              <h1 data-hero data-hero-h1 className={`${anton} invisible mt-6 text-[clamp(3.8rem,17vw,6.6rem)] leading-[0.9] md:text-[clamp(5rem,8.2vw,9.6rem)]`}>
                <span className="block overflow-hidden pt-[0.05em]"><Chars text="Looks good." /></span>
                <span className="relative inline-block pt-[0.05em]" style={{ color: BLUE }}>
                  <span className="block overflow-hidden"><Chars text="Feels better." /></span>
                  <span data-sel aria-hidden="true" className="pointer-events-none absolute -inset-x-[0.08em] -top-[0.02em] -bottom-[0.06em] border-2" style={{ borderColor: BLUE }}>
                    {['-top-[5px] -left-[5px]', '-top-[5px] -right-[5px]', '-bottom-[5px] -left-[5px]', '-bottom-[5px] -right-[5px]'].map((p) => <i key={p} className={`absolute size-2.5 border-2 bg-white ${p}`} style={{ borderColor: BLUE }} />)}
                    <span className="absolute -bottom-8 left-1/2 -translate-x-1/2 rounded px-2 py-0.5 font-mono text-[11px] tracking-normal whitespace-nowrap text-white normal-case" style={{ background: BLUE }}>Hug · Auto layout</span>
                  </span>
                </span>
              </h1>
              <div data-hero data-hero-copy className="invisible mt-12 max-w-[560px]">
                <p className="text-[clamp(1.02rem,1.25vw,1.2rem)] leading-relaxed text-ink/75">
                  We are a <strong className="font-semibold text-ink">UI/UX design studio in Chennai</strong> that designs apps, websites and dashboards people get on the first try. Research, wireframes, polished UI and design systems in Figma, built by the same crew that writes the code.
                </p>
                <HeroButtons label="Design with us" accent={BLUE} ink="#ffffff" secondary={{ label: 'Drag the slider', href: '#reveal' }} />
                <ul className="mt-9 flex flex-wrap gap-x-6 gap-y-2 font-mono text-[11px] tracking-[0.14em] text-ink/55 uppercase">
                  <li>Figma files you own</li><li>Accessible colours</li><li>Designers who ship</li>
                </ul>
              </div>
            </div>
            <div data-hero className="invisible">
              <HeroCanvas />
            </div>
          </div>
        </section>

        {/* ============================== ARTBOARDS (pinned pan on desktop) */}
        <section data-sec="boards" data-theme="dark" className="ux-dots-dark relative overflow-hidden bg-[#101014] text-white">
          <div className="flex min-h-svh flex-col justify-center py-24 min-[900px]:py-0">
            <div className="flex flex-wrap items-end justify-between gap-6 px-[5%]">
              <div>
                <Tag n="01" color={LIME}>What we design</Tag>
                <h2 data-title className={`${anton} mt-4 text-[clamp(3rem,8vw,7rem)] leading-[0.9] min-[900px]:text-[clamp(3rem,6vw,6.6rem)]`}>
                  <Line>Six frames.</Line>
                  <Line><span style={{ color: LIME }}>One clean file.</span></Line>
                </h2>
              </div>
              <span data-zoom className="hidden rounded-full border border-white/15 px-4 py-2 font-mono text-[12px] text-white/60 min-[900px]:inline">Frame 1 / 6</span>
            </div>
            <div className="mt-10 min-[900px]:mt-12">
              <div data-track className="flex flex-col gap-10 px-[5%] min-[900px]:w-max min-[900px]:flex-row min-[900px]:gap-8 min-[900px]:pr-[6vw]">
                {BOARDS.map((b) => (
                  <article key={b.n} data-rv className="min-[900px]:w-[min(30vw,420px)]">
                    <p className="mb-2 font-mono text-[11px] text-white/45">{b.n} — {b.t}</p>
                    <div className="overflow-hidden rounded-[22px] bg-white text-ink ring-1 ring-white/10 transition-shadow duration-300 hover:ring-4 hover:ring-[#c4ff5a]">
                      <div className="h-[220px] border-b border-ink/8 md:h-[240px]" style={{ background: '#f7f7f9' }}><Art kind={b.art} /></div>
                      <div className="p-6">
                        <h3 className={`${anton} text-[clamp(1.8rem,2.6vw,2.4rem)] leading-[0.95]`}>{b.hook}</h3>
                        <p className="mt-2.5 text-[15px] leading-relaxed text-ink/65">{b.d}</p>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ============================== WIREFRAME → UI */}
        <section id="reveal" data-theme="light" className="px-[5%] py-24 text-ink md:py-32" style={{ background: '#ffffff' }}>
          <div className="mx-auto grid max-w-[1400px] items-center gap-14 lg:grid-cols-[1fr_1fr] lg:gap-20">
            <div>
              <Tag n="02" color={PINK}>Before / after</Tag>
              <h2 data-title className={`${anton} mt-4 text-[clamp(3rem,8vw,6.8rem)] leading-[0.9]`}>
                <Line>From bones</Line>
                <Line><span style={{ color: PINK }}>to beautiful.</span></Line>
              </h2>
              <p data-rv className="mt-6 max-w-[460px] text-[17px] leading-relaxed text-ink/65">
                Every screen starts as a plain wireframe so we get the flow right. Then it becomes the real thing: colour, type, spacing and small details that make it feel premium. Drag the handle to see both.
              </p>
            </div>
            <Reveal />
          </div>
        </section>

        {/* ============================== DESIGN SYSTEM */}
        <section data-sec="system" data-theme="dark" className="relative overflow-hidden px-[5%] py-24 text-white md:py-32" style={{ background: BLUE }}>
          <div className="mx-auto max-w-[1400px]">
            <Tag n="03" color={LIME}>Design systems</Tag>
            <h2 data-title className={`${anton} mt-4 text-[clamp(3rem,8.5vw,7rem)] leading-[0.9]`}>
              <Line>Build once.</Line>
              <Line><span style={{ color: LIME }}>Reuse forever.</span></Line>
            </h2>
            <div className="mt-14 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-6 lg:gap-4">
              {[['Primary', BLUE, '#fff', true], ['Accent', PINK, '#fff'], ['Pop', LIME, INK], ['Ink', INK, '#fff'], ['Sun', '#fde047', INK], ['Mist', '#e4e4e7', INK]].map(([n, c, f, b]) => (
                <div key={String(n)} data-token className="rounded-[20px] p-4" style={{ background: String(c), color: String(f), boxShadow: b ? 'inset 0 0 0 2px rgb(255 255 255 / 0.5)' : undefined }}>
                  <div className="aspect-[4/3]" />
                  <p className="text-[14px] font-semibold">{String(n)}</p>
                  <p className="font-mono text-[11px] opacity-70">{String(c)}</p>
                </div>
              ))}
              <div data-token className="col-span-2 rounded-[20px] bg-white p-5 text-ink">
                <p className="font-mono text-[11px] text-ink/45">Type</p>
                <p className="mt-2 font-['Anton'] text-[44px] leading-none">Aa</p>
                <p className="mt-2 text-[14px]">Display · Heading · Body · Caption</p>
              </div>
              <div data-token className="col-span-2 space-y-2.5 rounded-[20px] bg-white p-5 text-ink">
                <p className="font-mono text-[11px] text-ink/45">Buttons</p>
                <div className="flex flex-wrap gap-2">
                  <span className="rounded-full px-4 py-2 text-[13px] font-bold text-white" style={{ background: BLUE }}>Primary</span>
                  <span className="rounded-full border-2 border-ink px-4 py-1.5 text-[13px] font-bold">Secondary</span>
                  <span className="rounded-full bg-ink/8 px-4 py-2 text-[13px] font-bold text-ink/40">Disabled</span>
                </div>
              </div>
              <div data-token className="col-span-2 rounded-[20px] bg-white p-5 text-ink">
                <p className="font-mono text-[11px] text-ink/45">Spacing · 4 / 8 / 16 / 24 / 32</p>
                <div className="mt-4 flex items-end gap-2">
                  {[4, 8, 16, 24, 32].map((s) => <span key={s} className="rounded" style={{ width: s * 1.4, height: s * 1.4, background: PINK }} />)}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ============================== PROCESS AS STICKIES */}
        <section data-sec="process" data-theme="light" className="ux-dots overflow-hidden px-[5%] py-24 text-ink md:py-32" style={{ background: CANVAS }}>
          <div className="mx-auto max-w-[1400px]">
            <Tag n="04" color={BLUE}>How we work</Tag>
            <h2 data-title className={`${anton} mt-4 text-[clamp(3rem,8.5vw,7rem)] leading-[0.9]`}>
              <Line>Designed by people</Line>
              <Line><span style={{ color: BLUE }}>who build it too.</span></Line>
            </h2>
            <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
              {STICKIES.map((s, k) => (
                <div key={s.t} data-sticky>
                <div className="relative min-h-[220px] p-6 shadow-[0_18px_30px_-18px_rgb(0_0_0/0.4)] transition-transform duration-300 hover:-translate-y-1 hover:rotate-0" style={{ background: s.c, transform: `rotate(${s.r}deg)` }}>
                  <span className="absolute -top-2.5 left-1/2 h-5 w-16 -translate-x-1/2 rotate-[-3deg] bg-white/60" />
                  <p className="font-mono text-[11px] text-ink/50">Step 0{k + 1}</p>
                  <h3 className={`${anton} mt-3 text-[34px] leading-none`}>{s.t}</h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-ink/75">{s.d}</p>
                </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ============================== TOOLS */}
        <section data-theme="light" className="overflow-hidden bg-white py-20 text-ink md:py-28">
          <div className="px-[5%]">
            <Tag n="05" color={PINK}>The toolkit</Tag>
            <h2 data-title className={`${anton} mt-4 text-[clamp(2.6rem,7vw,5.6rem)] leading-[0.92]`}>
              <Line>Figma first.</Line>
              <Line><span className="opacity-35">Code-ready</span> <span style={{ color: BLUE }}>always.</span></Line>
            </h2>
          </div>
          <div className="mt-12" data-rv>
            <Marquee dur={36}>{TECH.map((t) => <TechTile key={t.name} t={t} dark={false} />)}</Marquee>
          </div>
        </section>

        {/* ============================== PROOF */}
        <section data-theme="light" className="px-[5%] py-24 text-ink md:py-32" style={{ background: CANVAS }}>
          <div className="mx-auto max-w-[1400px]">
            <Tag n="06" color={BLUE}>Receipts</Tag>
            <h2 data-title className={`${anton} mt-4 text-[clamp(3rem,8.5vw,7rem)] leading-[0.9]`}>
              <Line>Designed by us.</Line>
              <Line><span style={{ color: BLUE }}>Used every day.</span></Line>
            </h2>
            <ProofGrid
              items={[
                { ...PROJECTS.rani, angle: 'A calm, guided registration flow designed for parents, with large text and one decision per screen.' },
                { ...PROJECTS.dv, angle: 'A cinematic scroll that tells a builder’s story, with call and visit buttons always one tap away.' },
                { ...PROJECTS.hive, angle: 'Three roles, one interface: HODs, faculty and students each see exactly what they need, nothing more.' },
              ]}
            />
          </div>
        </section>

        <FaqSection faq={FAQ} n="07" accent={BLUE} bg="#ffffff" title={['Asked a lot.', 'Answered here.']} />

        <CtaSection slug="ui-ux-design" lines={['Got a screen', 'to fix?', 'Let’s cook.']} accent={LIME} bg="#0d1a4a">
          <div aria-hidden="true" className="ux-dots-dark pointer-events-none absolute inset-0" />
        </CtaSection>
      </main>
      {footer}
    </div>
  )
}
