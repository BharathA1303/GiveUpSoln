import type { ReactNode } from 'react'
import { Sparkle } from '../components/Sparkle'

/** Text split into characters for staggered reveals. Words never break mid-word. */
export function Chars({ text, className = '' }: { text: string; className?: string }) {
  const words = text.split(' ')
  return (
    <span className={className}>
      {words.map((w, wi) => (
        <span key={wi} className="inline-block whitespace-nowrap">
          {[...w].map((c, i) => (
            <span key={i} data-ch className="inline-block will-change-transform">
              {c}
            </span>
          ))}
          {wi < words.length - 1 && <span data-ch className="inline-block">{'\u00a0'}</span>}
        </span>
      ))}
    </span>
  )
}

/** One masked line: children slide up out of an overflow-hidden box. */
export function Line({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <span className={`block overflow-hidden pt-[0.06em] pb-[0.02em] ${className}`}>
      <span data-line className="block">
        {children}
      </span>
    </span>
  )
}

/** Small mono eyebrow, e.g. "(02) What we build". */
export function Eyebrow({ n, children, tone = 'dark' }: { n?: string; children: ReactNode; tone?: 'dark' | 'light' }) {
  return (
    <p
      data-rv
      className={`flex items-center gap-2 font-mono text-[11px] tracking-[0.2em] uppercase ${tone === 'dark' ? 'text-white/55' : 'text-ink/50'}`}
    >
      <Sparkle className={`size-3 ${tone === 'dark' ? 'text-[#c4ff5a]' : 'text-violet-600'}`} />
      {n && <span>({n})</span>}
      {children}
    </p>
  )
}

/** Endless CSS marquee (content is doubled so the loop is seamless). */
export function Marquee({ children, dur = 32, reverse = false, className = '' }: { children: ReactNode; dur?: number; reverse?: boolean; className?: string }) {
  return (
    <div className={`overflow-hidden ${className}`}>
      <div className={`sp-marquee ${reverse ? 'rev' : ''}`} style={{ ['--dur' as string]: `${dur}s` }}>
        <div className="flex shrink-0 items-center">{children}</div>
        <div className="flex shrink-0 items-center" aria-hidden="true">
          {children}
        </div>
      </div>
    </div>
  )
}

export function Arrow({ className = 'size-3.5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" className={className} fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <path d="M4 12 12 4M6 4h6v6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}
