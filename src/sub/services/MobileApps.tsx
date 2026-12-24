import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { siFlutter, siDart, siReact, siExpo, siKotlin, siSwift, siFirebase, siSupabase, siAndroid, siApple, siGoogleplay, siAppstore } from 'simple-icons'
import { gsap, useGSAP } from '../../lib/gsap'
import { Chars, Line, Marquee } from '../kit'
import { anton, baseMotion, CtaSection, Crumb, FaqSection, HeroButtons, PROJECTS, ProofGrid, Tag, TechTile, useLive, type QA, type Tech } from './svc'

const PINK = '#ff4fa3'
const LIME = '#c4ff5a'
const INK = '#0b0b10'

/* ------------------------------------------------------------------ content */

const APPS = [
  { name: 'Order', kind: 'Ordering & delivery', hook: 'Tap, pay, track. Done.', body: 'Menus, carts, UPI and card payments, live order tracking and repeat-order buttons that bring people back every week.', tags: ['Cart & checkout', 'UPI / cards', 'Live tracking'], bg: '#ffb020', glyph: 'bag' },
  { name: 'Book', kind: 'Bookings & appointments', hook: 'No more “call us to book”.', body: 'Slots, reminders and reschedules for clinics, salons, tutors and studios. Customers book in seconds, you stop chasing them on the phone.', tags: ['Slot picker', 'Reminders', 'Reschedule'], bg: '#5b8cff', glyph: 'cal' },
  { name: 'Learn', kind: 'Learning & courses', hook: 'Study mode, but fun.', body: 'Course apps with videos, notes, quizzes and progress streaks. Works on patchy networks, so students keep learning on the bus.', tags: ['Video & notes', 'Quizzes', 'Offline mode'], bg: LIME, glyph: 'cap' },
  { name: 'Crew', kind: 'Field & team apps', hook: 'Your team, out of the spreadsheet.', body: 'Attendance, tasks, photos, signatures and GPS check-ins for staff on the move, feeding one live dashboard for the office.', tags: ['Check-ins', 'Tasks & photos', 'Admin dashboard'], bg: '#ff7a59', glyph: 'pin' },
  { name: 'Club', kind: 'Communities & social', hook: 'Where your people hang out.', body: 'Profiles, feeds, chat and events for clubs, creators and brands. Push alerts that feel personal, not spammy.', tags: ['Profiles & feed', 'Chat', 'Events'], bg: '#a78bfa', glyph: 'chat' },
  { name: 'Pay', kind: 'Wallets & loyalty', hook: 'Points they actually use.', body: 'Loyalty cards, wallets, offers and QR scan-to-pay that turn first-time buyers into regulars.', tags: ['QR scan', 'Rewards', 'Offers'], bg: '#22c55e', glyph: 'card' },
] as const

const LAUNCH = [
  { t: 'Developer accounts', d: 'Apple and Google accounts set up in your name, so the app is yours from day one.' },
  { t: 'Signed builds', d: 'Release builds signed and versioned, ready for both stores.' },
  { t: 'Beta testers', d: 'TestFlight and Play internal testing so you try it on real phones first.' },
  { t: 'Store listing', d: 'Screenshots, description, keywords and privacy labels written for you.' },
  { t: 'Review submitted', d: 'We handle the review notes and fix anything Apple or Google asks for.' },
  { t: 'Live in both stores', d: 'Published on the App Store and Play Store. Updates ship the same way.' },
]

const STEPS = [
  { app: 'GiveUp', when: 'Week 1', t: 'Talk & scope', d: 'Who uses it, what it must do, what can wait. You get a clear plan and an itemised quote.' },
  { app: 'Figma', when: 'Week 1–2', t: 'Clickable prototype', d: 'Tap through the whole app on your own phone before a single line of code.' },
  { app: 'Build', when: 'Weekly', t: 'Test builds every week', d: 'A fresh build lands on your phone every week. You watch it grow.' },
  { app: 'Stores', when: 'Launch', t: 'Store launch', d: 'Listing, review and release on the App Store and Play Store.' },
  { app: 'Grow', when: 'After', t: 'Updates & insights', d: 'Crash reports, analytics and new features, shipped without breaking what works.' },
]

const ROW_A: Tech[] = [
  { icon: siFlutter, name: 'Flutter', color: '#54C5F8' },
  { icon: siDart, name: 'Dart', color: '#0175C2' },
  { icon: siReact, name: 'React Native', color: '#61DAFB' },
  { icon: siExpo, name: 'Expo', color: '#ffffff' },
  { icon: siKotlin, name: 'Kotlin', color: '#7F52FF' },
  { icon: siSwift, name: 'Swift', color: '#F05138' },
]
const ROW_B: Tech[] = [
  { icon: siFirebase, name: 'Firebase', color: '#FFCA28' },
  { icon: siSupabase, name: 'Supabase', color: '#3FCF8E' },
  { icon: siAndroid, name: 'Android', color: '#3DDC84' },
  { icon: siApple, name: 'iOS', color: '#ffffff' },
  { icon: siGoogleplay, name: 'Play Store', color: '#34A853' },
  { icon: siAppstore, name: 'App Store', color: '#0D96F6' },
]

export const FAQ: QA[] = [
  { q: 'How much does a mobile app cost?', a: 'It depends on the screens and features: logins, payments, maps, chat and admin panels all add up. Share the idea and we send a clear, itemised quote. No surprise add-ons later.' },
  { q: 'How long does it take to build an app?', a: 'A focused first version usually takes six to twelve weeks, including design and store review. You get a test build on your phone from the early weeks, not just at the end.' },
  { q: 'Do I need separate iOS and Android apps?', a: 'Usually not. We build with Flutter or React Native, so one codebase runs on both iPhone and Android. That keeps cost and updates lower. If you need something truly native, we use Swift or Kotlin.' },
  { q: 'Will you publish it on the App Store and Play Store?', a: 'Yes. We set up the developer accounts in your name, prepare the listing and screenshots, submit for review and handle any changes Apple or Google ask for.' },
  { q: 'Can the app work without internet?', a: 'Yes, where it makes sense. We cache data on the phone so key screens keep working on weak networks and sync once the connection is back.' },
  { q: 'Who owns the app and the code?', a: 'You do. The code, designs, store accounts and data belong to you, and we hand over everything at the end.' },
  { q: 'Do you maintain the app after launch?', a: 'We can. Phones and stores change every year, so we offer updates, crash fixes and new features after launch.' },
]

/* ------------------------------------------------------------------ hero phone */

function Glyph({ g, className = 'size-[46%]' }: { g: string; className?: string }) {
  const p: Record<string, ReactNode> = {
    bag: <path d="M6 8h12l-1 12H7L6 8Zm3 0a3 3 0 0 1 6 0" />,
    cal: <path d="M4 6h16v14H4zM4 10h16M8 3v4M16 3v4M8 14h2M12 14h2" />,
    cap: <path d="M2 9l10-5 10 5-10 5L2 9Zm4 2v5c2 2 10 2 12 0v-5" />,
    pin: <path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21Zm0-9a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z" />,
    chat: <path d="M4 5h16v11H9l-5 4V5Zm4 5h8M8 13h5" />,
    card: <path d="M3 6h18v12H3zM3 10h18M7 15h4" />,
  }
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {p[g]}
    </svg>
  )
}

const NOTES = [
  { app: 'Dosa Express', msg: 'Your order is on the way. 12 min.', c: '#ffb020' },
  { app: 'Streak', msg: 'Day 12 done. Keep it going.', c: LIME },
  { app: 'Slotly', msg: 'Booked: Tue, 11:30 AM. See you.', c: '#5b8cff' },
]

function ScreenOrder() {
  return (
    <div className="flex h-full flex-col bg-[#fff8ee] p-[7%] text-ink">
      <p className="text-[clamp(9px,2.6cqw,12px)] font-semibold opacity-50">Good evening, Priya</p>
      <p className={`${anton} mt-[2%] text-[clamp(18px,9cqw,40px)] leading-none`}>Hungry?</p>
      <div className="mt-[6%] grid grid-cols-2 gap-[5%]">
        {['Masala dosa', 'Filter coffee', 'Idli plate', 'Vada'].map((x, i) => (
          <div key={x} className="rounded-[10%] bg-white p-[8%] shadow-sm">
            <div className="aspect-[4/3] rounded-[12%]" style={{ background: ['#ffb020', '#7c4a2d', '#f5e6c8', '#e0a458'][i] }} />
            <p className="mt-[8%] text-[clamp(8px,2.8cqw,13px)] font-semibold">{x}</p>
            <p className="text-[clamp(7px,2.4cqw,11px)] opacity-50">₹{[90, 40, 60, 35][i]}</p>
          </div>
        ))}
      </div>
      <div className="mt-auto flex items-center justify-between rounded-full bg-ink px-[7%] py-[4%] text-white">
        <span className="text-[clamp(8px,2.8cqw,13px)] font-semibold">2 items</span>
        <span className="text-[clamp(8px,2.8cqw,13px)] font-bold" style={{ color: '#ffb020' }}>Pay ₹180</span>
      </div>
    </div>
  )
}

function ScreenStreak() {
  return (
    <div className="flex h-full flex-col items-center bg-ink p-[7%] text-white">
      <p className="self-start text-[clamp(9px,2.6cqw,12px)] font-semibold opacity-50">Today</p>
      <div className="relative mt-[8%] w-[70%]">
        <svg viewBox="0 0 100 100" className="w-full -rotate-90" aria-hidden="true">
          <circle cx="50" cy="50" r="42" fill="none" stroke="rgb(255 255 255 / 0.1)" strokeWidth="9" />
          <circle cx="50" cy="50" r="42" fill="none" stroke={LIME} strokeWidth="9" strokeLinecap="round" pathLength={1} strokeDasharray="0.78 1" />
        </svg>
        <div className="absolute inset-0 grid place-items-center text-center">
          <div>
            <p className={`${anton} text-[clamp(22px,12cqw,52px)] leading-none`}>12</p>
            <p className="text-[clamp(7px,2.4cqw,11px)] opacity-60">day streak</p>
          </div>
        </div>
      </div>
      <div className="mt-[10%] flex w-full justify-between gap-[3%]">
        {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((d, i) => (
          <div key={i} className="flex flex-1 flex-col items-center gap-[20%]">
            <span className="aspect-square w-full rounded-full" style={{ background: i < 5 ? LIME : 'rgb(255 255 255 / 0.12)' }} />
            <span className="text-[clamp(7px,2.2cqw,10px)] opacity-50">{d}</span>
          </div>
        ))}
      </div>
      <div className="mt-auto w-full rounded-[14%] bg-white/8 p-[6%]">
        <p className="text-[clamp(8px,2.6cqw,12px)] opacity-60">Next up</p>
        <p className="text-[clamp(9px,3.2cqw,15px)] font-semibold">20 min core workout</p>
      </div>
    </div>
  )
}

function ScreenBook() {
  return (
    <div className="flex h-full flex-col bg-[#eef2ff] p-[7%] text-ink">
      <p className="text-[clamp(9px,2.6cqw,12px)] font-semibold opacity-50">Dr. Kavya · Dental</p>
      <p className={`${anton} mt-[2%] text-[clamp(16px,8cqw,36px)] leading-none`}>Pick a slot</p>
      <div className="mt-[6%] grid grid-cols-7 gap-[3%] text-center">
        {Array.from({ length: 14 }, (_, i) => (
          <span key={i} className="grid aspect-square place-items-center rounded-full text-[clamp(7px,2.4cqw,11px)] font-semibold" style={i === 8 ? { background: '#5b8cff', color: '#fff' } : { background: 'rgb(11 11 16 / 0.05)' }}>
            {i + 10}
          </span>
        ))}
      </div>
      <div className="mt-[7%] grid grid-cols-3 gap-[4%]">
        {['9:00', '10:30', '11:30', '2:00', '4:15', '6:00'].map((t) => (
          <span key={t} className="rounded-full py-[8%] text-center text-[clamp(7px,2.4cqw,11px)] font-semibold" style={t === '11:30' ? { background: INK, color: '#fff' } : { background: '#fff' }}>{t}</span>
        ))}
      </div>
      <div className="mt-auto rounded-full bg-[#5b8cff] py-[4.5%] text-center text-[clamp(8px,2.8cqw,13px)] font-bold text-white">Confirm Tue, 11:30 AM</div>
    </div>
  )
}

function HeroPhone() {
  const ref = useRef<HTMLDivElement>(null)
  const live = useLive(ref)
  const [i, setI] = useState(0)
  useEffect(() => {
    if (!live) return
    const id = window.setInterval(() => setI((v) => (v + 1) % 3), 3400)
    return () => window.clearInterval(id)
  }, [live])

  return (
    <div ref={ref} className={`relative mx-auto w-[min(72vw,330px)] md:w-[min(30vw,360px)] ${live ? '' : 'mb-paused'}`}>
      {/* back phone */}
      <div data-back className="absolute top-[6%] -left-[34%] aspect-[9/19] w-[78%] -rotate-[12deg] rounded-[14%/7%] bg-ink p-[3%] shadow-[0_40px_80px_-30px_rgb(0_0_0/0.55)]">
        <div className="h-full rounded-[11%/5.5%] p-[9%]" style={{ background: LIME }}>
          <div className="grid grid-cols-3 gap-[12%]">
            {APPS.map((a) => (
              <span key={a.name} className="grid aspect-square place-items-center rounded-[28%] text-ink" style={{ background: a.bg === LIME ? '#fff' : a.bg }}>
                <Glyph g={a.glyph} />
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* front phone */}
      <div data-front className="@container relative aspect-[9/19] w-full rounded-[14%/6.6%] bg-ink p-[3.2%] shadow-[0_50px_100px_-30px_rgb(60_0_40/0.6)]">
        <div className="relative h-full overflow-hidden rounded-[11.5%/5.4%] bg-white">
          <div className="absolute top-[1.6%] left-1/2 z-20 h-[3.4%] w-[30%] -translate-x-1/2 rounded-full bg-ink" />
          <div className="flex h-full transition-transform duration-[900ms] ease-[cubic-bezier(.7,0,.2,1)]" style={{ width: '300%', transform: `translate3d(${-i * 33.3333}%,0,0)` }}>
            <div className="h-full w-1/3 pt-[12%]"><ScreenOrder /></div>
            <div className="h-full w-1/3 bg-ink pt-[12%]"><ScreenStreak /></div>
            <div className="h-full w-1/3 bg-[#eef2ff] pt-[12%]"><ScreenBook /></div>
          </div>
          {/* notification banner */}
          <div key={i} className="mb-note absolute inset-x-[4%] top-[6%] z-10 flex items-center gap-[4%] rounded-[16%/40%] bg-white/95 p-[3.5%] shadow-[0_12px_30px_-10px_rgb(0_0_0/0.35)] backdrop-blur">
            <span className="grid aspect-square w-[14%] shrink-0 place-items-center rounded-[28%] text-ink" style={{ background: NOTES[i].c }}><Glyph g={APPS[[0, 2, 1][i]].glyph} className="size-[60%]" /></span>
            <span className="min-w-0 text-ink">
              <b className="block text-[clamp(8px,2.8cqw,13px)]">{NOTES[i].app}</b>
              <span className="block truncate text-[clamp(7px,2.5cqw,12px)] opacity-70">{NOTES[i].msg}</span>
            </span>
          </div>
          {/* page dots */}
          <div className="absolute inset-x-0 bottom-[2.4%] z-10 flex justify-center gap-[2%]">
            {[0, 1, 2].map((k) => <span key={k} className="h-[5px] rounded-full transition-all duration-500" style={{ width: k === i ? 18 : 5, background: i === 1 ? '#fff' : INK, opacity: k === i ? 0.9 : 0.3 }} />)}
          </div>
        </div>
      </div>

      {/* stickers */}
      <span data-sticker className="sp-bob absolute top-[14%] -right-[16%] rounded-2xl bg-white px-3.5 py-2 font-mono text-[11px] font-bold text-ink shadow-xl md:-right-[30%] md:text-[13px]" style={{ ['--r' as string]: '7deg' } as CSSProperties}>
        iOS + Android
      </span>
      <span data-sticker className="sp-bob absolute top-[52%] -right-[12%] rounded-2xl px-3.5 py-2 text-[12px] font-extrabold text-ink shadow-xl md:-right-[26%] md:text-[14px]" style={{ background: LIME, ['--r' as string]: '-6deg', ['--d' as string]: '-1.6s' } as CSSProperties}>
        Works offline
      </span>
      <span data-sticker className="sp-bob absolute -bottom-[3%] -left-[10%] flex items-center gap-2 rounded-2xl bg-ink px-3.5 py-2 text-[12px] font-semibold text-white shadow-xl md:-left-[24%] md:text-[14px]" style={{ ['--r' as string]: '-4deg', ['--d' as string]: '-2.8s' } as CSSProperties}>
        <span className="relative flex size-2.5"><span className="sp-ping absolute inset-0 rounded-full" style={{ background: PINK }} /><span className="relative size-2.5 rounded-full" style={{ background: PINK }} /></span>
        One codebase
      </span>
    </div>
  )
}

/* ------------------------------------------------------------------ home screen picker */

function HomeScreen() {
  const [sel, setSel] = useState(0)
  const a = APPS[sel]
  return (
    <div className="mt-12 grid items-center gap-10 md:mt-16 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
      {/* the "home screen" */}
      <div data-rv className="mx-auto w-full max-w-[440px] rounded-[40px] bg-ink p-5 shadow-[0_40px_80px_-40px_rgb(0_0_0/0.6)] md:p-7">
        <div className="mb-5 flex items-center justify-between px-1 font-mono text-[11px] text-white/50">
          <span>9:41</span><span>GiveUp OS</span><span>100%</span>
        </div>
        <div role="tablist" aria-label="Kinds of apps we build" className="grid grid-cols-3 gap-x-4 gap-y-6">
          {APPS.map((x, k) => (
            <button
              key={x.name}
              type="button"
              role="tab"
              aria-selected={sel === k}
              onClick={() => setSel(k)}
              onMouseEnter={() => setSel(k)}
              data-icon
              className="group flex flex-col items-center gap-2 outline-none"
            >
              <span
                className={`grid aspect-square w-full place-items-center rounded-[28%] text-ink transition-transform duration-300 group-hover:scale-105 ${sel === k ? 'mb-jiggle ring-4 ring-white/80' : ''}`}
                style={{ background: x.bg }}
              >
                <Glyph g={x.glyph} className="size-[44%]" />
              </span>
              <span className={`text-[13px] font-medium transition-colors ${sel === k ? 'text-white' : 'text-white/55'}`}>{x.name}</span>
            </button>
          ))}
        </div>
        <div className="mt-7 flex justify-center gap-4 rounded-[24px] bg-white/8 p-3.5">
          {['#fff', PINK, LIME, '#5b8cff'].map((c) => <span key={c} className="size-11 rounded-[28%]" style={{ background: c, opacity: 0.9 }} />)}
        </div>
      </div>

      {/* the opened "app" */}
      <div role="tabpanel" className="relative min-h-[300px]">
        <div key={sel} className="mb-open">
          <div className="flex items-center gap-3 font-mono text-[11px] tracking-[0.2em] uppercase opacity-60">
            <span className="rounded-full border border-current/30 px-3 py-1">{String(sel + 1).padStart(2, '0')} / 06</span>
            {a.kind}
          </div>
          <h3 className={`${anton} mt-5 text-[clamp(2.6rem,6vw,5.4rem)] leading-[0.9]`}>{a.hook}</h3>
          <p className="mt-5 max-w-[520px] text-[17px] leading-relaxed opacity-75">{a.body}</p>
          <ul className="mt-7 flex flex-wrap gap-2">
            {a.tags.map((t) => <li key={t} className="rounded-full px-4 py-2 text-[13px] font-semibold text-ink" style={{ background: a.bg }}>{t}</li>)}
          </ul>
        </div>
        <p className="mt-8 font-mono text-[11px] tracking-[0.18em] uppercase opacity-45">Tap an app to open it</p>
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------ page */

export function MobileApps({ footer }: { footer: ReactNode }) {
  const root = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const q = gsap.utils.selector(root)
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      baseMotion(q, 'light')

      /* hero */
      const tl = gsap.timeline({ defaults: { ease: 'expo.out' }, delay: 0.1 })
      tl.set(q('[data-hero]'), { visibility: 'visible' })
        .from(q('[data-hero-crumb]'), { y: 14, autoAlpha: 0, duration: 0.8 })
        .from(q('[data-hero-h1] [data-ch]'), { yPercent: 115, rotate: 10, duration: 1.1, stagger: 0.03 }, 0.15)
        .from(q('[data-hero-copy] > *'), { y: 24, autoAlpha: 0, duration: 1, stagger: 0.08 }, 0.7)
        .from(q('[data-front]'), { yPercent: 40, rotate: 14, autoAlpha: 0, duration: 1.5, ease: 'expo.out' }, 0.35)
        .from(q('[data-back]'), { xPercent: 40, rotate: 10, autoAlpha: 0, duration: 1.4 }, 0.6)
        .from(q('[data-sticker]'), { scale: 0, autoAlpha: 0, duration: 0.8, stagger: 0.12, ease: 'back.out(2.4)' }, 1.2)

      if (reduce) gsap.set(q('[data-ct]'), { opacity: 1 })
      if (!reduce) {
        const hero = q('[data-sec=hero]')[0]
        gsap.to(q('[data-front]'), { yPercent: -10, rotate: -4, ease: 'none', scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true } })
        gsap.to(q('[data-back]'), { yPercent: 8, rotate: -18, ease: 'none', scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true } })

        /* home screen icons pop in like an unlocked phone */
        gsap.from(q('[data-icon]'), { scale: 0.2, autoAlpha: 0, duration: 0.7, ease: 'back.out(2)', stagger: { each: 0.06, from: 'center' }, scrollTrigger: { trigger: q('[data-sec=apps]')[0], start: 'top 65%', once: true } })

        /* launch checklist ticks as you scroll */
        q('[data-check]').forEach((el) => {
          gsap.timeline({ scrollTrigger: { trigger: el, start: 'top 72%', toggleActions: 'play none none reverse' } })
            .to(el.querySelector('[data-box]'), { backgroundColor: PINK, borderColor: PINK, duration: 0.25 })
            .fromTo(el.querySelector('[data-tick]'), { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.35, ease: 'power2.out' }, '<0.05')
            .to(el.querySelector('[data-ct]'), { opacity: 1, duration: 0.3 }, '<')
        })
        gsap.fromTo(q('[data-meter]'), { scaleX: 0 }, { scaleX: 1, ease: 'none', scrollTrigger: { trigger: q('[data-sec=launch] ol')[0], start: 'top 72%', end: 'bottom 72%', scrub: true } })

        /* process: notifications slide in one by one */
        q('[data-noti]').forEach((el, k) => {
          gsap.from(el, { x: k % 2 ? 60 : -60, autoAlpha: 0, rotate: k % 2 ? 3 : -3, duration: 1, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 85%', once: true } })
        })
      }
    },
    { scope: root },
  )

  return (
    <div ref={root}>
      <main>
        {/* ============================== HERO */}
        <section data-sec="hero" data-theme="light" className="relative overflow-hidden text-ink" style={{ background: PINK }}>
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_60%_at_80%_40%,rgb(255_255_255/0.35),transparent_70%)]" />
          <div aria-hidden="true" className={`${anton} pointer-events-none absolute -right-[4%] -bottom-[12%] text-[42vw] leading-none text-ink/[0.06] select-none md:text-[30vw]`}>APP</div>

          <div className="relative grid min-h-svh items-center gap-16 px-[5%] pt-28 pb-24 md:pt-32 lg:grid-cols-[1.1fr_0.9fr] lg:gap-8">
            <div>
              <div data-hero data-hero-crumb className="invisible"><Crumb label="Mobile apps" color={INK} /></div>
              <h1 data-hero data-hero-h1 className={`${anton} invisible mt-6 text-[clamp(4rem,19vw,7rem)] leading-[0.88] md:text-[clamp(5rem,9vw,10.5rem)]`}>
                <span className="block overflow-hidden pt-[0.05em]"><Chars text="Made for" /></span>
                <span className="block overflow-hidden pt-[0.05em] text-white"><Chars text="thumbs." /></span>
              </h1>
              <div data-hero data-hero-copy className="invisible mt-7 max-w-[560px]">
                <p className="text-[clamp(1.02rem,1.25vw,1.2rem)] leading-relaxed text-ink/80">
                  We design and build <strong className="font-semibold text-ink">iOS and Android apps in Chennai</strong> from one codebase. Smooth, fast, friendly on weak networks, and launched on the App Store and Play Store for you.
                </p>
                <HeroButtons label="Start an app" accent={INK} ink={PINK} secondary={{ label: 'What we build', href: '#apps' }} />
                <ul className="mt-9 flex flex-wrap gap-x-6 gap-y-2 font-mono text-[11px] tracking-[0.14em] text-ink/60 uppercase">
                  <li>One codebase</li><li>Store launch included</li><li>You own the code</li>
                </ul>
              </div>
            </div>
            <div data-hero className="invisible relative pb-6 lg:pb-0">
              <HeroPhone />
            </div>
          </div>

          <div className="relative -mb-2 rotate-[1.5deg] scale-[1.04] bg-ink py-3.5 text-white md:py-4.5">
            <Marquee dur={30}>
              {['Ordering apps', 'Booking apps', 'Learning apps', 'Team apps', 'Community apps', 'Loyalty apps', 'Push alerts', 'Offline mode'].map((w) => (
                <span key={w} className={`${anton} flex items-center gap-6 px-6 text-[clamp(1.3rem,2.8vw,2.2rem)]`}>
                  {w} <span className="size-2.5 rounded-full" style={{ background: PINK }} />
                </span>
              ))}
            </Marquee>
          </div>
        </section>

        {/* ============================== WHAT WE BUILD */}
        <section id="apps" data-sec="apps" data-theme="light" className="relative bg-[#fff3f9] px-[5%] pt-28 pb-24 text-ink md:pt-36 md:pb-32">
          <div className="mx-auto max-w-[1400px]">
            <Tag n="01" color={PINK}>What we build</Tag>
            <h2 data-title className={`${anton} mt-4 text-[clamp(3rem,9.5vw,8rem)] leading-[0.9]`}>
              <Line>Your home screen,</Line>
              <Line><span style={{ color: PINK }}>our work.</span></Line>
            </h2>
            <HomeScreen />
          </div>
        </section>

        {/* ============================== STORE LAUNCH */}
        <section data-sec="launch" data-theme="dark" className="relative overflow-hidden bg-ink px-[5%] py-24 text-white md:py-32">
          <div aria-hidden="true" className="pointer-events-none absolute -top-[20%] -right-[10%] size-[60vmax] rounded-full bg-[radial-gradient(closest-side,rgb(255_79_163/0.22),transparent)]" />
          <div className="relative mx-auto grid max-w-[1400px] gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
            <div className="lg:sticky lg:top-28 lg:self-start">
              <Tag n="02" color={PINK}>Store launch</Tag>
              <h2 data-title className={`${anton} mt-4 text-[clamp(3rem,8vw,6.8rem)] leading-[0.9]`}>
                <Line>The boring part?</Line>
                <Line><span style={{ color: PINK }}>We do it.</span></Line>
              </h2>
              <p data-rv className="mt-6 max-w-[440px] text-[17px] leading-relaxed text-white/65">
                Getting into the App Store and Play Store has a lot of small, fussy steps. We handle every one of them, so launch day is just a link you share.
              </p>
              <div data-rv className="mt-8 h-[3px] max-w-[440px] overflow-hidden rounded-full bg-white/10">
                <div data-meter className="h-full origin-left rounded-full" style={{ background: PINK }} />
              </div>
            </div>
            <ol className="space-y-3">
              {LAUNCH.map((s, k) => (
                <li key={s.t} data-check className="flex items-start gap-5 rounded-[22px] border border-white/10 bg-white/[0.03] p-5 md:p-7">
                  <span data-box className="mt-0.5 grid size-8 shrink-0 place-items-center rounded-full border-2 border-white/25">
                    <svg viewBox="0 0 16 16" className="size-4" fill="none" stroke={INK} strokeWidth="2.6" aria-hidden="true">
                      <path data-tick pathLength={1} strokeDasharray="1" strokeDashoffset={1} d="M3 8.5l3 3L13 4.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                  <div data-ct className="opacity-50">
                    <p className="font-mono text-[11px] tracking-[0.18em] text-white/50 uppercase">Step {String(k + 1).padStart(2, '0')}</p>
                    <h3 className="mt-1 text-[clamp(1.25rem,2vw,1.6rem)] font-semibold tracking-[-0.02em]">{s.t}</h3>
                    <p className="mt-1.5 text-[15px] leading-relaxed text-white/65">{s.d}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ============================== PROCESS */}
        <section data-theme="light" className="relative overflow-hidden px-[5%] py-24 text-ink md:py-32" style={{ background: LIME }}>
          <div className="mx-auto max-w-[1400px]">
            <Tag n="03" color={INK}>How we ship</Tag>
            <h2 data-title className={`${anton} mt-4 text-[clamp(3rem,9vw,7.5rem)] leading-[0.9]`}>
              <Line>Updates you’ll</Line>
              <Line>actually want.</Line>
            </h2>
            <div className="mx-auto mt-14 max-w-[760px] space-y-4">
              {STEPS.map((s, k) => (
                <div key={s.t} data-noti className={`flex items-start gap-4 rounded-[26px] bg-white/80 p-5 shadow-[0_20px_40px_-28px_rgb(0_0_0/0.45)] backdrop-blur md:p-6 ${k % 2 ? 'md:ml-16' : 'md:mr-16'}`}>
                  <span className={`${anton} grid size-12 shrink-0 place-items-center rounded-[28%] text-[18px] text-white`} style={{ background: [INK, PINK, '#5b8cff', '#22c55e', '#ffb020'][k] }}>{k + 1}</span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-3 text-[12px] text-ink/50">
                      <span className="font-semibold tracking-wide uppercase">{s.app}</span><span>{s.when}</span>
                    </div>
                    <h3 className="mt-0.5 text-[clamp(1.15rem,1.9vw,1.45rem)] font-semibold tracking-[-0.02em]">{s.t}</h3>
                    <p className="mt-1 text-[15px] leading-relaxed text-ink/70">{s.d}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ============================== STACK */}
        <section data-theme="dark" className="relative overflow-hidden bg-[#120a10] py-24 text-white md:py-32">
          <div className="px-[5%]">
            <Tag n="04" color={PINK}>The stack</Tag>
            <h2 data-title className={`${anton} mt-4 text-[clamp(2.8rem,8vw,6.5rem)] leading-[0.92]`}>
              <Line>One codebase.</Line>
              <Line><span className="text-white/35">Two stores.</span> <span style={{ color: PINK }}>Zero drama.</span></Line>
            </h2>
          </div>
          <div className="mt-14 space-y-4 md:space-y-5" data-rv>
            <Marquee dur={34}>{ROW_A.map((t) => <TechTile key={t.name} t={t} />)}</Marquee>
            <Marquee dur={40} reverse>{ROW_B.map((t) => <TechTile key={t.name} t={t} />)}</Marquee>
          </div>
          <p data-rv className="mx-[5%] mt-12 max-w-[640px] text-[16px] leading-relaxed text-white/60">
            Flutter or React Native for most apps, so iPhone and Android share one codebase. Swift or Kotlin when you need something truly native. Firebase or Supabase behind it for logins, data and push alerts.
          </p>
        </section>

        {/* ============================== PROOF */}
        <section data-theme="light" className="bg-[#fff3f9] px-[5%] py-24 text-ink md:py-32">
          <div className="mx-auto max-w-[1400px]">
            <Tag n="05" color={PINK}>Receipts</Tag>
            <h2 data-title className={`${anton} mt-4 text-[clamp(3rem,8.5vw,7rem)] leading-[0.9]`}>
              <Line>App-like.</Line>
              <Line><span style={{ color: PINK }}>Already in pockets.</span></Line>
            </h2>
            <ProofGrid
              items={[
                { ...PROJECTS.notes, angle: 'Installs to the home screen like an app and keeps working on patchy college Wi-Fi. One tap turns notes into a quiz.' },
                { ...PROJECTS.rani, angle: 'Families register through a guided, phone-first flow and add the site to their home screen like an app.' },
                { ...PROJECTS.hive, angle: 'Students and faculty check classes, notes and announcements on their phones, updated live.' },
              ]}
            />
          </div>
        </section>

        <FaqSection faq={FAQ} n="06" accent={PINK} bg="#ffffff" title={['Asked a lot.', 'Answered here.']} />

        <CtaSection slug="mobile-app-development" lines={['Got an', 'app idea?', 'Let’s cook.']} accent={PINK} bg="#14060f">
          <div aria-hidden="true" className="pointer-events-none absolute top-1/2 left-1/2 -mt-[24vmax] -ml-[24vmax] size-[48vmax] rounded-full bg-[radial-gradient(closest-side,rgb(255_79_163/0.25),transparent)]" />
        </CtaSection>
      </main>
      {footer}
    </div>
  )
}
