import type { CSSProperties } from 'react'

/**
 * Six animated scenes for the services reel. Each one lives in a 5:4 box and
 * is sized in container units (cqw), so it scales cleanly from phone to 4K.
 * Looping CSS covers the ambient motion; GSAP timelines in WhatWeDo drive the
 * sequenced bits (typing, chat, logs, cursors) via the data-* hooks below.
 */

const v = (o: Record<string, string | number>) => o as CSSProperties
const box = 'relative w-full aspect-[5/4] @container select-none'
const hard = 'shadow-[1.4cqw_1.4cqw_0_#0b0b10]'

function Cursor({ tag, tone }: { tag?: string; tone: string }) {
  return (
    <span className="absolute top-0 left-0 block">
      <svg viewBox="0 0 24 24" className="block size-[4.4cqw] drop-shadow-[0_0.4cqw_0.6cqw_rgb(0_0_0/0.35)]" aria-hidden="true">
        <path d="M4 2.5 20 11l-7 1.8L9.6 20Z" fill="#0b0b10" stroke="#fff" strokeWidth="1.6" strokeLinejoin="round" />
      </svg>
      {tag && (
        <span className="absolute top-[3.6cqw] left-[3cqw] rounded-full px-[1.4cqw] py-[0.4cqw] font-mono text-[1.9cqw] font-bold whitespace-nowrap text-ink" style={{ background: tone }}>
          {tag}
        </span>
      )}
    </span>
  )
}

/* ---------------------------------------------------------------- 01 web */
export function WebScene() {
  const blk = (c: string, d: number, cls: string) => <div className={`sp-blk rounded-[1.2cqw] ${cls}`} style={v({ '--c': c, '--d': `${d}s` })} />
  return (
    <div className={box} data-scene="web">
      <div className={`absolute inset-[3cqw_5cqw_9cqw_3cqw] overflow-hidden rounded-[2.4cqw] border-[0.45cqw] border-ink bg-white ${hard}`}>
        <div className="flex h-[7.5cqw] items-center gap-[1.1cqw] border-b-[0.45cqw] border-ink px-[2.4cqw]">
          <span className="size-[1.7cqw] rounded-full bg-[#ff5f57]" />
          <span className="size-[1.7cqw] rounded-full bg-[#febc2e]" />
          <span className="size-[1.7cqw] rounded-full bg-[#28c840]" />
          <span className="ml-[2cqw] flex h-[4.4cqw] flex-1 items-center rounded-full bg-black/[0.06] px-[2cqw] font-mono text-[2.3cqw] text-ink/80">
            yourbrand.in/<span data-type className="text-ink">launch</span>
            <span className="sp-caret ml-[0.2cqw] inline-block h-[2.6cqw] w-[0.35cqw] bg-ink" />
          </span>
        </div>
        <div className="grid h-[calc(100%-7.5cqw)] grid-cols-6 grid-rows-[1.3fr_1fr_1fr] gap-[1.6cqw] p-[2.4cqw]">
          {blk('#6d28d9', 0, 'col-span-6')}
          {blk('#ff4fa3', 0.5, 'col-span-2')}
          {blk('#fbbf24', 0.8, 'col-span-2')}
          {blk('#1d4ed8', 1.1, 'col-span-2')}
          <div className="col-span-4 rounded-[1.2cqw] border-[0.35cqw] border-ink/15 p-[1.2cqw]">
            <svg viewBox="0 0 100 40" preserveAspectRatio="none" className="h-full w-full" aria-hidden="true">
              <path pathLength={1} className="sp-draw" d="M2 34 18 26 32 30 48 16 62 20 78 8 98 4" fill="none" stroke="#0b0b10" strokeWidth="2.4" vectorEffect="non-scaling-stroke" strokeLinecap="round" />
            </svg>
          </div>
          <div data-buy className="col-span-2 grid place-items-center rounded-[1.2cqw] bg-ink font-mono text-[2.2cqw] font-bold text-[#c4ff5a]">
            BUY NOW
          </div>
        </div>
      </div>
      <div data-cur className="pointer-events-none absolute inset-0">
        <Cursor tone="#c4ff5a" />
        <span data-ripple className="absolute top-[-1.6cqw] left-[-1.6cqw] block size-[5cqw] rounded-full border-[0.5cqw] border-ink opacity-0" />
      </div>
      <span className="sp-bob absolute top-[0cqw] right-[0cqw] rounded-full bg-ink px-[2.2cqw] py-[1cqw] font-mono text-[2.2cqw] font-bold text-[#c4ff5a]" style={v({ '--r': '6deg' })}>
        ● LIVE
      </span>
      <span className="sp-bob absolute bottom-[2cqw] left-[6cqw] rounded-[1.4cqw] border-[0.45cqw] border-ink bg-white px-[2.2cqw] py-[1cqw] font-mono text-[2.2cqw] font-bold text-ink" style={v({ '--r': '-5deg', '--d': '-1.4s' })}>
        LIGHTHOUSE 98
      </span>
    </div>
  )
}

/* ------------------------------------------------------------- 02 mobile */
export function MobileScene() {
  const screens = [
    { top: '#6d28d9', a: '#c4ff5a', label: 'Home' },
    { top: '#0b0b10', a: '#ff4fa3', label: 'Shop' },
    { top: '#1d4ed8', a: '#fbbf24', label: 'Track' },
    { top: '#6d28d9', a: '#c4ff5a', label: 'Home' },
  ]
  return (
    <div className={box} data-scene="mobile">
      {/* back phone */}
      <div className="absolute top-[10cqw] left-[9cqw] h-[60cqw] w-[30cqw] -rotate-[11deg] rounded-[5cqw] border-[0.45cqw] border-ink bg-[#0b0b10] p-[1.1cqw]">
        <div className="relative h-full w-full overflow-hidden rounded-[4cqw] bg-[#c4ff5a]">
          <div className="sp-weave absolute inset-0" />
          <div className="absolute inset-x-[2.4cqw] top-[7cqw] h-[14cqw] rounded-[2.4cqw] bg-ink/85" />
          <div className="absolute inset-x-[2.4cqw] top-[24cqw] h-[1.6cqw] w-3/5 rounded-full bg-ink/40" />
          <div className="absolute inset-x-[2.4cqw] top-[28cqw] h-[1.6cqw] w-2/5 rounded-full bg-ink/40" />
        </div>
      </div>
      {/* front phone */}
      <div className={`absolute top-[3cqw] left-[38cqw] h-[72cqw] w-[35cqw] rotate-[4deg] rounded-[5.6cqw] border-[0.45cqw] border-ink bg-[#0b0b10] p-[1.2cqw] ${hard}`}>
        <div className="relative h-full w-full overflow-hidden rounded-[4.6cqw] bg-white">
          <div data-swipe className="flex h-full w-[400%]">
            {screens.map((s, i) => (
              <div key={i} className="flex h-full w-1/4 flex-col gap-[1.6cqw] p-[2cqw] pt-[6cqw]">
                <div className="h-[16cqw] rounded-[2.4cqw]" style={{ background: s.top }} />
                <div className="flex gap-[1.4cqw]">
                  <div className="h-[11cqw] flex-1 rounded-[2cqw]" style={{ background: s.a }} />
                  <div className="h-[11cqw] flex-1 rounded-[2cqw] bg-black/[0.07]" />
                </div>
                <div className="h-[1.6cqw] w-4/5 rounded-full bg-black/10" />
                <div className="h-[1.6cqw] w-3/5 rounded-full bg-black/10" />
                <div className="mt-auto grid h-[6.4cqw] place-items-center rounded-full bg-ink font-mono text-[2cqw] font-bold text-white">{s.label}</div>
              </div>
            ))}
          </div>
          <span className="absolute top-[1.6cqw] left-1/2 h-[2.6cqw] w-[11cqw] -translate-x-1/2 rounded-full bg-[#0b0b10]" />
          <div data-toast className="absolute inset-x-[1.6cqw] top-[1.4cqw] flex items-center gap-[1.4cqw] rounded-[2.6cqw] bg-[#0b0b10] p-[1.6cqw] text-white opacity-0">
            <span className="grid size-[5cqw] shrink-0 place-items-center rounded-[1.4cqw] bg-[#ff4fa3] font-mono text-[2.2cqw] font-bold text-ink">G</span>
            <span className="min-w-0 leading-tight">
              <span className="block text-[2.2cqw] font-semibold">Order shipped</span>
              <span className="block truncate text-[1.9cqw] text-white/60">Arriving today, 6 pm</span>
            </span>
          </div>
        </div>
      </div>
      <span className="sp-bob absolute top-[30cqw] right-[2cqw] rounded-[1.4cqw] border-[0.45cqw] border-ink bg-white px-[2cqw] py-[1cqw] font-mono text-[2.2cqw] font-bold text-ink" style={v({ '--r': '7deg' })}>
        iOS + ANDROID
      </span>
      <span className="sp-bob absolute bottom-[3cqw] left-[4cqw] rounded-full bg-ink px-[2.2cqw] py-[1cqw] font-mono text-[2.2cqw] font-bold text-[#ff4fa3]" style={v({ '--r': '-6deg', '--d': '-2s' })}>
        ONE CODEBASE
      </span>
    </div>
  )
}

/* ----------------------------------------------------------------- 03 ai */
export function AiScene() {
  const msgs = [
    { me: true, t: 'Do you deliver to Anna Nagar?' },
    { me: false, t: 'Yes! Today before 7 pm. Book a slot?' },
    { me: true, t: 'Yes pls' },
    { me: false, t: 'Booked. Details sent on WhatsApp.' },
  ]
  return (
    <div className={box} data-scene="ai">
      <div className={`absolute top-[3cqw] left-[2cqw] flex h-[72cqw] w-[60cqw] flex-col overflow-hidden rounded-[3cqw] border-[0.45cqw] border-ink bg-white text-ink ${hard}`}>
        <div className="flex items-center gap-[1.6cqw] border-b-[0.45cqw] border-ink px-[2.6cqw] py-[2cqw]">
          <span className="relative grid size-[5.4cqw] place-items-center rounded-full bg-[#c4ff5a] font-mono text-[2.2cqw] font-bold">AI</span>
          <span className="leading-tight">
            <span className="block text-[2.6cqw] font-semibold">GiveUp Agent</span>
            <span className="flex items-center gap-[0.8cqw] font-mono text-[1.8cqw] text-ink/55">
              <span className="size-[1.2cqw] rounded-full bg-[#28c840]" /> online 24/7
            </span>
          </span>
        </div>
        <div className="flex flex-1 flex-col justify-end gap-[1.6cqw] bg-[#f3f0ff] p-[2.4cqw]">
          {msgs.map((m, i) => (
            <span
              key={i}
              data-msg
              className={`max-w-[80%] rounded-[2.2cqw] px-[2.2cqw] py-[1.4cqw] text-[2.3cqw] leading-snug ${
                m.me ? 'self-end rounded-br-[0.6cqw] bg-ink text-white' : 'self-start rounded-bl-[0.6cqw] border-[0.35cqw] border-ink bg-white'
              }`}
            >
              {m.t}
            </span>
          ))}
          <span data-typing className="flex gap-[0.8cqw] self-start rounded-[2.2cqw] border-[0.35cqw] border-ink bg-white px-[2.2cqw] py-[1.8cqw] opacity-0">
            {[0, 1, 2].map((i) => (
              <span key={i} className="sp-bob size-[1.4cqw] rounded-full bg-ink" style={v({ '--t': '0.9s', '--d': `${i * 0.15}s` })} />
            ))}
          </span>
        </div>
      </div>
      {/* agent flow */}
      <div className="absolute top-[8cqw] right-[2cqw] flex w-[30cqw] flex-col items-stretch">
        {['New lead', 'AI qualifies', 'CRM + WhatsApp'].map((t, i) => (
          <div key={t} className="flex flex-col items-center">
            {i > 0 && (
              <span className="relative block h-[8cqw] w-[0.45cqw] bg-white/30">
                <span className="wd-drop absolute left-1/2 size-[1.8cqw] -translate-x-1/2 rounded-full bg-[#c4ff5a]" style={v({ '--d': `${i * 0.6}s` })} />
              </span>
            )}
            <span data-node className="w-full rounded-[1.8cqw] border-[0.45cqw] border-white/80 bg-white/10 px-[1.6cqw] py-[1.8cqw] text-center font-mono text-[2.2cqw] font-bold text-white">
              {t}
            </span>
          </div>
        ))}
      </div>
      <span className="sp-bob absolute right-[3cqw] bottom-[2cqw] rounded-full bg-[#c4ff5a] px-[2.2cqw] py-[1cqw] font-mono text-[2.2cqw] font-bold text-ink" style={v({ '--r': '-6deg' })}>
        ZERO BUSYWORK
      </span>
    </div>
  )
}

/* ------------------------------------------------------------- 04 growth */
export function GrowthScene() {
  const bars = [38, 52, 44, 66, 58, 78, 72, 92]
  return (
    <div className={box} data-scene="growth">
      <div className={`absolute inset-[3cqw_4cqw_8cqw_2cqw] flex flex-col rounded-[3cqw] border-[0.45cqw] border-ink bg-[#0b0b10] p-[3cqw] text-white ${hard}`}>
        <div className="flex items-center justify-between font-mono text-[2cqw] tracking-[0.12em] text-white/60 uppercase">
          <span>Growth · this month</span>
          <span className="flex items-center gap-[0.8cqw] text-[#c4ff5a]">
            <span className="relative flex size-[1.4cqw]">
              <span className="sp-ping absolute inset-0 rounded-full bg-[#c4ff5a]" />
              <span className="relative size-full rounded-full bg-[#c4ff5a]" />
            </span>
            live
          </span>
        </div>
        <div className="mt-[2.4cqw] grid grid-cols-3 gap-[1.6cqw]">
          {[
            ['Visitors', '#fbbf24'],
            ['Leads', '#c4ff5a'],
            ['Sales', '#ff4fa3'],
          ].map(([k, c]) => (
            <div key={k} className="rounded-[1.8cqw] bg-white/[0.07] p-[1.8cqw]">
              <span className="block font-mono text-[1.8cqw] text-white/55 uppercase">{k}</span>
              <span className="mt-[0.6cqw] flex items-baseline gap-[0.6cqw]">
                <span data-count className="text-[4.4cqw] leading-none font-semibold tracking-tight">0</span>
                <span className="text-[2.2cqw]" style={{ color: c }}>▲</span>
              </span>
            </div>
          ))}
        </div>
        <div className="relative mt-[2.4cqw] flex-1">
          <div className="absolute inset-0 flex items-end gap-[1.4cqw] opacity-80">
            {bars.map((h, i) => (
              <span key={i} className="sp-bar flex-1 rounded-t-[0.8cqw] bg-white/15" style={v({ height: `${h}%`, '--d': `${i * 0.18}s` })} />
            ))}
          </div>
          <svg viewBox="0 0 100 50" preserveAspectRatio="none" className="absolute inset-0 h-full w-full overflow-visible" aria-hidden="true">
            <path pathLength={1} className="sp-draw" d="M0 44 14 38 28 40 42 28 56 30 70 18 84 14 100 4" fill="none" stroke="#fbbf24" strokeWidth="3" vectorEffect="non-scaling-stroke" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      </div>
      <span className="sp-bob absolute top-[0cqw] right-[0cqw] rounded-[1.4cqw] border-[0.45cqw] border-ink bg-white px-[2cqw] py-[1cqw] font-mono text-[2.2cqw] font-bold text-ink" style={v({ '--r': '6deg' })}>
        TOP SOURCE: INSTAGRAM
      </span>
      <span className="sp-bob absolute bottom-[1cqw] left-[5cqw] rounded-full bg-ink px-[2.2cqw] py-[1cqw] font-mono text-[2.2cqw] font-bold text-[#fbbf24]" style={v({ '--r': '-5deg', '--d': '-1.8s' })}>
        DO MORE OF THIS ↑
      </span>
    </div>
  )
}

/* ------------------------------------------------------------- 05 design */
export function DesignScene() {
  return (
    <div className={box} data-scene="design">
      <div className="wd-dots absolute inset-[2cqw] rounded-[3cqw] border-[0.45cqw] border-white/30 bg-[#0b1a5c]/50" />
      <span className="absolute top-[4cqw] left-[6cqw] font-mono text-[1.9cqw] text-white/60"># Frame 1 — Checkout</span>
      {/* the component being designed */}
      <div className="absolute top-[9cqw] left-[6cqw] w-[46cqw]">
        <div data-frame className="relative rounded-[2.4cqw] bg-white p-[2.4cqw] text-ink">
          <div className="h-[16cqw] rounded-[1.6cqw] bg-[linear-gradient(135deg,#ff4fa3,#fbbf24)]" />
          <div className="mt-[2cqw] h-[2cqw] w-3/4 rounded-full bg-ink/80" />
          <div className="mt-[1.2cqw] h-[1.6cqw] w-1/2 rounded-full bg-ink/25" />
          <div data-btn className="mt-[2.4cqw] grid h-[6cqw] place-items-center rounded-full bg-[#1d4ed8] font-mono text-[2.1cqw] font-bold text-white">
            Pay now
          </div>
          {/* selection box */}
          <span className="pointer-events-none absolute -inset-[1cqw] rounded-[2.8cqw] border-[0.35cqw] border-[#c4ff5a]">
            {['-top-[1cqw] -left-[1cqw]', '-top-[1cqw] -right-[1cqw]', '-bottom-[1cqw] -left-[1cqw]', '-bottom-[1cqw] -right-[1cqw]'].map((p) => (
              <span key={p} className={`absolute size-[1.8cqw] border-[0.35cqw] border-[#c4ff5a] bg-[#0b1a5c] ${p}`} />
            ))}
          </span>
          <span className="absolute -top-[4.6cqw] right-0 rounded-[0.8cqw] bg-[#c4ff5a] px-[1cqw] py-[0.2cqw] font-mono text-[1.7cqw] font-bold text-ink">
            <span data-w>320</span> × 440
          </span>
        </div>
      </div>
      {/* pen tool */}
      <svg viewBox="0 0 100 80" className="absolute inset-0 h-full w-full overflow-visible" aria-hidden="true">
        <path pathLength={1} className="sp-draw" d="M58 66C66 30 80 70 94 22" fill="none" stroke="#c4ff5a" strokeWidth="0.7" strokeLinecap="round" />
        <path d="M58 66 64 52M94 22l-6 12" stroke="#fff" strokeWidth="0.3" opacity="0.7" />
        <rect x="56.8" y="64.8" width="2.4" height="2.4" fill="#fff" />
        <rect x="92.8" y="20.8" width="2.4" height="2.4" fill="#fff" />
        <circle cx="64" cy="52" r="0.9" fill="#c4ff5a" />
        <circle cx="88" cy="34" r="0.9" fill="#c4ff5a" />
      </svg>
      {/* swatches */}
      <div className="absolute top-[8cqw] right-[7cqw] flex flex-col gap-[1.6cqw] rounded-full bg-white/10 p-[1.4cqw]">
        {['#c4ff5a', '#ff4fa3', '#fbbf24', '#ffffff', '#0b0b10'].map((c, i) => (
          <span key={c} data-swatch className="block size-[4.4cqw] rounded-full border-[0.35cqw] border-white/50" style={{ background: c, outlineOffset: '0.5cqw' }} data-i={i} />
        ))}
      </div>
      <div data-cur className="pointer-events-none absolute inset-0">
        <Cursor tag="you" tone="#c4ff5a" />
      </div>
      <div data-cur2 className="pointer-events-none absolute inset-0">
        <Cursor tag="giveup crew" tone="#ff4fa3" />
      </div>
    </div>
  )
}

/* -------------------------------------------------------------- 06 cloud */
export function CloudScene() {
  const logs = [
    ['$', 'git push origin main', 'text-white'],
    ['✓', 'tests passed (128)', 'text-[#c4ff5a]'],
    ['✓', 'docker build · 41s', 'text-[#c4ff5a]'],
    ['→', 'deploy · ap-south-1', 'text-[#fbbf24]'],
    ['✓', 'health checks green', 'text-[#c4ff5a]'],
    ['●', 'LIVE · zero downtime', 'text-[#c4ff5a] font-bold'],
  ]
  return (
    <div className={box} data-scene="cloud">
      <div className="absolute top-[4cqw] left-[2cqw] flex h-[54cqw] w-[60cqw] flex-col overflow-hidden rounded-[2.6cqw] border-[0.45cqw] border-white/25 bg-black shadow-[1.4cqw_1.4cqw_0_#c4ff5a]">
        <div className="flex items-center gap-[1cqw] border-b-[0.35cqw] border-white/15 px-[2.2cqw] py-[1.6cqw]">
          <span className="size-[1.5cqw] rounded-full bg-white/25" />
          <span className="size-[1.5cqw] rounded-full bg-white/25" />
          <span className="size-[1.5cqw] rounded-full bg-white/25" />
          <span className="ml-[1.4cqw] font-mono text-[1.9cqw] text-white/45">deploy.sh</span>
        </div>
        <div className="flex flex-1 flex-col gap-[1.3cqw] p-[2.6cqw] font-mono text-[2.35cqw]">
          {logs.map(([s, t, c], i) => (
            <span key={i} data-log className={`flex gap-[1.4cqw] whitespace-nowrap ${c}`}>
              <span className="w-[2cqw] shrink-0">{s}</span>
              {t}
            </span>
          ))}
        </div>
      </div>
      {/* globe */}
      <div className="absolute top-[6cqw] right-[3cqw] size-[30cqw]">
        <svg viewBox="0 0 100 100" className="h-full w-full" aria-hidden="true">
          <circle cx="50" cy="50" r="40" fill="none" stroke="#fff" strokeOpacity="0.5" strokeWidth="1.2" />
          <path d="M10 50h80M18 30h64M18 70h64" stroke="#fff" strokeOpacity="0.25" strokeWidth="1" fill="none" />
          <g className="wd-meridian">
            <ellipse cx="50" cy="50" rx="16" ry="40" fill="none" stroke="#c4ff5a" strokeWidth="1.4" />
          </g>
          <g className="sp-spin" style={v({ '--t': '9s', transformOrigin: '50px 50px' })}>
            <ellipse cx="50" cy="50" rx="48" ry="14" fill="none" stroke="#fff" strokeOpacity="0.35" strokeWidth="1" transform="rotate(-18 50 50)" />
            <circle cx="96" cy="40" r="3.4" fill="#c4ff5a" />
          </g>
        </svg>
      </div>
      {/* pipeline */}
      <div className="absolute top-[39cqw] right-[3cqw] flex w-[30cqw] items-center justify-between">
        {['code', 'test', 'build', 'ship'].map((s, i) => (
          <span key={s} className="flex flex-col items-center gap-[1cqw]">
            <span data-stage className="grid size-[5cqw] place-items-center rounded-full border-[0.4cqw] border-white/40 font-mono text-[2cqw] font-bold text-ink">
              {i + 1}
            </span>
            <span className="font-mono text-[1.7cqw] text-white/60 uppercase">{s}</span>
          </span>
        ))}
      </div>
      {/* uptime strip */}
      <div className="absolute inset-x-[2cqw] bottom-[4cqw] rounded-[2cqw] border-[0.35cqw] border-white/15 p-[1.8cqw]">
        <div className="flex justify-between font-mono text-[1.8cqw] text-white/55 uppercase">
          <span>uptime · 30 days</span>
          <span className="text-[#c4ff5a]">all systems go</span>
        </div>
        <div className="wd-sweep relative mt-[1.2cqw] flex h-[4.4cqw] gap-[0.6cqw] overflow-hidden">
          {Array.from({ length: 30 }, (_, i) => (
            <span key={i} className={`flex-1 rounded-[0.5cqw] ${i === 17 ? 'bg-[#fbbf24]' : 'bg-[#c4ff5a]/80'}`} />
          ))}
        </div>
      </div>
    </div>
  )
}

export const SCENES = {
  web: WebScene,
  mobile: MobileScene,
  ai: AiScene,
  growth: GrowthScene,
  design: DesignScene,
  cloud: CloudScene,
} as const
