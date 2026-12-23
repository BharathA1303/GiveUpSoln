import type { CSSProperties } from 'react'

/**
 * Hand-built, CSS-only previews of each shipped project. Sized in container
 * units inside a 5:4 box so they scale from phone to 4K. All motion is CSS
 * keyframes; the page pauses them while a mock is off-screen (.wk-run).
 */

const v = (o: Record<string, string | number>) => o as CSSProperties
const box = 'wk-mock relative w-full aspect-[5/4] @container select-none'
const frame = 'absolute overflow-hidden rounded-[2.6cqw] border-[0.45cqw] border-ink shadow-[1.6cqw_1.6cqw_0_#0b0b10]'
const mono = 'font-mono'

/* ------------------------------------------------------------ Notes Dock */
export function NotesDockMock() {
  const opts = ['A. Normal forms', 'B. Indexing', 'C. Joins', 'D. Triggers']
  return (
    <div className={box}>
      {/* the scanned page */}
      <div className={`${frame} top-[4cqw] left-[3cqw] h-[66cqw] w-[44cqw] -rotate-[5deg] bg-white`}>
        <div className="p-[3cqw]">
          <div className={`${mono} text-[2.1cqw] font-bold text-ink/70`}>UNIT 3 · DBMS.pdf</div>
          {[92, 80, 86, 60, 90, 74, 84, 52, 88, 70].map((w, i) => (
            <div key={i} className="mt-[2cqw] h-[1.5cqw] rounded-full bg-ink/15" style={{ width: `${w}%` }} />
          ))}
          <div className="mt-[3cqw] h-[12cqw] rounded-[1.6cqw] border-[0.35cqw] border-dashed border-ink/25" />
        </div>
        <div className="wk-beam absolute inset-x-0 h-[7cqw] bg-[linear-gradient(180deg,transparent,rgb(29_78_216/0.35),transparent)]">
          <div className="absolute inset-x-0 top-1/2 h-[0.45cqw] bg-[#1d4ed8]" />
        </div>
      </div>
      {/* the quiz it becomes */}
      <div className={`${frame} sp-bob top-[16cqw] right-[3cqw] w-[50cqw] bg-[#0b0b10] p-[3cqw] text-white`} style={v({ '--r': '3deg', '--t': '5s' })}>
        <div className={`${mono} flex justify-between text-[1.9cqw] text-white/55 uppercase`}>
          <span>Practice quiz</span>
          <span className="text-[#fbbf24]">Q 3/10</span>
        </div>
        <p className="mt-[2cqw] text-[2.9cqw] leading-snug font-semibold">What removes redundancy from tables?</p>
        <div className="mt-[2.4cqw] flex flex-col gap-[1.4cqw]">
          {opts.map((o, i) => (
            <span key={o} className={`rounded-[1.4cqw] border-[0.35cqw] border-white/20 px-[2cqw] py-[1.4cqw] text-[2.3cqw] ${i === 0 ? 'wk-right' : ''}`}>
              {o}
            </span>
          ))}
        </div>
      </div>
      <span className={`${mono} sp-bob absolute bottom-[2cqw] left-[8cqw] rounded-full bg-[#1d4ed8] px-[2.2cqw] py-[1cqw] text-[2.2cqw] font-bold text-white`} style={v({ '--r': '-4deg' })}>
        PDF → QUIZ IN ONE TAP
      </span>
    </div>
  )
}

/* ------------------------------------------------------------------ Hive */
export function HiveMock() {
  const feed = [
    ['HOD', 'New project review · Fri'],
    ['Faculty', 'Unit 4 notes uploaded'],
    ['Student', 'Resume score updated'],
    ['HOD', 'Lab moved to 2 pm'],
    ['Faculty', 'Class 3B · attendance'],
    ['Student', 'Team synced to project'],
  ]
  return (
    <div className={box}>
      <div className={`${frame} inset-[3cqw_3cqw_7cqw_3cqw] flex bg-[#f6f3ff] text-ink`}>
        <div className="flex w-[22cqw] flex-col gap-[1.4cqw] border-r-[0.45cqw] border-ink bg-[#6d28d9] p-[2.4cqw] text-white">
          <span className="text-[3.4cqw] font-black tracking-tight">hive</span>
          {['HOD', 'Faculty', 'Student'].map((r, i) => (
            <span key={r} className={`wk-tab rounded-[1.2cqw] px-[1.6cqw] py-[1.2cqw] ${mono} text-[2cqw] font-bold`} style={v({ '--d': `${i * 2}s` })}>
              {r}
            </span>
          ))}
        </div>
        <div className="relative flex-1 p-[2.4cqw]">
          <div className={`${mono} flex items-center justify-between text-[1.9cqw] text-ink/55 uppercase`}>
            <span>Live feed</span>
            <span className="flex items-center gap-[0.8cqw] text-[#16a34a]">
              <span className="relative flex size-[1.4cqw]"><span className="sp-ping absolute inset-0 rounded-full bg-[#16a34a]" /><span className="relative size-full rounded-full bg-[#16a34a]" /></span>
              real-time
            </span>
          </div>
          <div className="relative mt-[1.6cqw] h-[30cqw] overflow-hidden">
            <div className="wk-feed flex flex-col gap-[1.4cqw]">
              {[...feed, ...feed].map(([r, t], i) => (
                <div key={i} className="flex items-center gap-[1.6cqw] rounded-[1.4cqw] border-[0.35cqw] border-ink/10 bg-white px-[1.8cqw] py-[1.3cqw]">
                  <span className={`${mono} rounded-full bg-[#c4ff5a] px-[1.2cqw] py-[0.3cqw] text-[1.7cqw] font-bold`}>{r}</span>
                  <span className="truncate text-[2.2cqw]">{t}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="mt-[2cqw] flex items-center gap-[2cqw] rounded-[1.6cqw] bg-ink p-[2cqw] text-white">
            <span className="wk-ring grid size-[11cqw] shrink-0 place-items-center rounded-full" style={v({ '--c': '#c4ff5a' })}>
              <span className="grid size-[8cqw] place-items-center rounded-full bg-ink text-[2.2cqw] font-bold">AI</span>
            </span>
            <span className="leading-tight">
              <span className="block text-[2.4cqw] font-semibold">Resume coach</span>
              <span className="block text-[1.9cqw] text-white/60">How placement-ready are you?</span>
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}

/* ------------------------------------------------- Rani Thirumana Sevai */
export function RaniMock() {
  const card = (name: string, star: string, cls: string, d: string) => (
    <div className={`${frame} ${cls} h-[52cqw] w-[34cqw] bg-[#fff3d6] p-[2.4cqw] text-[#3b0a12]`} style={v({ '--d': d })}>
      <div className="grid h-[22cqw] place-items-center rounded-[1.8cqw] bg-[#5a0715]/10">
        <svg viewBox="0 0 24 24" className="size-[12cqw] text-[#5a0715]/45" fill="currentColor" aria-hidden="true"><circle cx="12" cy="8" r="4.2" /><path d="M3.5 21c.8-4.6 4.2-7 8.5-7s7.7 2.4 8.5 7z" /></svg>
      </div>
      <div className="mt-[2cqw] text-[3cqw] font-bold">{name}</div>
      <div className={`${mono} mt-[0.6cqw] text-[1.8cqw] uppercase opacity-70`}>Star · {star}</div>
      <div className="mt-[1.6cqw] flex items-center gap-[0.8cqw] rounded-full bg-[#5a0715] px-[1.6cqw] py-[0.8cqw] text-[1.8cqw] font-bold text-[#ffd56b]">
        <svg viewBox="0 0 16 16" className="size-[2.2cqw]" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true"><path d="m3.5 8.5 3 3 6-7" strokeLinecap="round" strokeLinejoin="round" /></svg>
        Profile reviewed
      </div>
    </div>
  )
  return (
    <div className={box}>
      {card('Profile A', 'Rohini', 'wk-swing-l top-[6cqw] left-[6cqw]', '0s')}
      {card('Profile B', 'Hastham', 'wk-swing-r top-[10cqw] right-[6cqw]', '0s')}
      <div className="wk-match absolute top-[30cqw] left-[42.5cqw] grid size-[15cqw] place-items-center rounded-full border-[0.45cqw] border-ink bg-[#ffd56b] text-center shadow-[1cqw_1cqw_0_#0b0b10]">
        <span className={`${mono} text-[1.8cqw] leading-tight font-bold text-[#3b0a12]`}>
          PORUTHAM
          <br />
          MATCH
        </span>
      </div>
      <span className={`${mono} sp-bob absolute bottom-[3cqw] left-1/2 -translate-x-1/2 rounded-full bg-[#ffd56b] px-[2.2cqw] py-[1cqw] text-[2.1cqw] font-bold whitespace-nowrap text-[#3b0a12]`}>
        HOROSCOPE-FIRST MATCHING
      </span>
    </div>
  )
}

/* --------------------------------------------------------------- LockBox */
export function LockBoxMock() {
  const rows = [
    ['github', 'ghp_9fK2…xQ', false],
    ['aws-prod', 'AKIA7Q…T3', false],
    ['bank-net', 'Summer2019!', true],
    ['ssh · server', 'ed25519 key', false],
  ] as const
  return (
    <div className={box}>
      <div className={`${frame} inset-[4cqw_4cqw_9cqw_3cqw] bg-[#0b1220] text-white`}>
        <div className="flex items-center gap-[1.4cqw] border-b-[0.35cqw] border-white/10 px-[2.6cqw] py-[2cqw]">
          <svg viewBox="0 0 24 24" className="wk-lock size-[4cqw] text-[#22c55e]" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
            <rect x="4.5" y="10.5" width="15" height="10" rx="2" />
            <path className="wk-shackle" d="M8 10.5V7.5a4 4 0 0 1 8 0v3" />
          </svg>
          <span className="text-[2.6cqw] font-bold">LockBox</span>
          <span className={`${mono} ml-auto rounded-full bg-[#22c55e]/15 px-[1.6cqw] py-[0.5cqw] text-[1.8cqw] text-[#22c55e]`}>OFFLINE · AES-256</span>
        </div>
        <div className="flex flex-col gap-[1.4cqw] p-[2.6cqw]">
          {rows.map(([k, val, bad], i) => (
            <div key={k} className={`flex items-center gap-[2cqw] rounded-[1.4cqw] border-[0.35cqw] px-[2cqw] py-[1.6cqw] ${bad ? 'wk-flash border-[#fbbf24]/60' : 'border-white/10'}`}>
              <span className="grid size-[4.4cqw] shrink-0 place-items-center rounded-[1cqw] bg-white/10 font-mono text-[2cqw] uppercase">{k[0]}</span>
              <span className="w-[16cqw] shrink-0 truncate text-[2.3cqw] font-semibold">{k}</span>
              <span className="relative h-[3cqw] flex-1 font-mono text-[2.2cqw]">
                <span className="wk-dots absolute inset-0 tracking-[0.3em] text-white/60" style={v({ '--d': `${i * 0.9}s` })}>••••••••••</span>
                <span className="wk-plain absolute inset-0 whitespace-nowrap text-[#22c55e]" style={v({ '--d': `${i * 0.9}s` })}>{val}</span>
              </span>
              {bad && <span className={`${mono} rounded-full bg-[#fbbf24] px-[1.2cqw] py-[0.3cqw] text-[1.6cqw] font-bold text-ink`}>BREACHED</span>}
            </div>
          ))}
        </div>
      </div>
      <span className={`${mono} sp-bob absolute right-[2cqw] bottom-[2cqw] rounded-full bg-[#22c55e] px-[2.2cqw] py-[1cqw] text-[2.2cqw] font-bold text-[#04210f]`} style={v({ '--r': '-5deg' })}>
        0 SERVERS · 0 TRACKING
      </span>
    </div>
  )
}

/* -------------------------------------------------------- DV Dream Homes */
export function DreamHomesMock() {
  return (
    <div className={box}>
      <div className={`${frame} inset-[3cqw_6cqw_8cqw_3cqw] bg-[#fffbea] text-ink`}>
        <div className="flex items-center justify-between border-b-[0.35cqw] border-ink/15 px-[2.6cqw] py-[1.8cqw]">
          <span className="text-[2.6cqw] font-black tracking-tight">DV<span className="text-[#c8102e]">.</span>Dream Homes</span>
          <span className={`${mono} hidden text-[1.8cqw] text-ink/50 uppercase @[300px]:inline`}>Projects · Story · Contact</span>
        </div>
        <div className="grid grid-cols-[1fr_1.1fr] gap-[2cqw] p-[2.6cqw]">
          <div>
            <div className="text-[4.4cqw] leading-[0.95] font-black tracking-tight">Homes built to be lived in.</div>
            <div className="mt-[2cqw] h-[1.4cqw] w-4/5 rounded-full bg-ink/15" />
            <div className="mt-[1.2cqw] h-[1.4cqw] w-3/5 rounded-full bg-ink/15" />
            <span className="wk-pulse mt-[3cqw] inline-block rounded-full bg-[#c8102e] px-[2.4cqw] py-[1.4cqw] text-[2.1cqw] font-bold text-white">Book a site visit</span>
          </div>
          <svg viewBox="0 0 120 100" className="h-full w-full" aria-hidden="true">
            <g fill="none" stroke="#0b0b10" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
              <path pathLength={1} className="sp-draw" d="M10 92H110M18 92V50L60 16l42 34v42M60 16v-8h10v16" />
              <path pathLength={1} className="sp-draw" style={{ animationDelay: '0.6s' }} d="M30 92V62h18v30M66 58h22v16H66zM77 58v16M66 66h22" />
            </g>
            <rect x="52" y="34" width="16" height="12" fill="#f5c400" stroke="#0b0b10" strokeWidth="1.4" />
          </svg>
        </div>
      </div>
      <div className={`${frame} wk-chat right-[2cqw] bottom-[2cqw] w-[40cqw] bg-white p-[2cqw] text-ink`}>
        <div className="flex items-center gap-[1.2cqw]">
          <span className="grid size-[4cqw] place-items-center rounded-full bg-[#c8102e] font-mono text-[1.8cqw] font-bold text-white">DV</span>
          <span className="text-[2cqw] font-bold">Assistant</span>
        </div>
        <p className="mt-[1.2cqw] rounded-[1.4cqw] rounded-tl-[0.4cqw] bg-ink/[0.06] px-[1.6cqw] py-[1.2cqw] text-[2.1cqw] leading-snug">Want to see the site this Saturday?</p>
      </div>
    </div>
  )
}

export const MOCKS = {
  'notes-dock': NotesDockMock,
  hive: HiveMock,
  rani: RaniMock,
  lockbox: LockBoxMock,
  'dv-dream-homes': DreamHomesMock,
} as const
