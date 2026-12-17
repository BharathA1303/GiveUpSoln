import type { ReactNode } from 'react'
import type { SimpleIcon } from 'simple-icons'
import {
  siDocker,
  siFramer,
  siGithub,
  siGraphql,
  siNextdotjs,
  siNodedotjs,
  siPostgresql,
  siPython,
  siReact,
  siRedis,
  siTailwindcss,
  siTypescript,
  siVite,
} from 'simple-icons'

/*
 * Live mini product UIs for the stack tunnel.
 * Everything is sized in `em`, so each tile scales with its own font-size
 * (set from the tile width). All motion is CSS keyframes (see index.css),
 * paused automatically while the section is off screen.
 */

/* ------------------------------------------------------------------ */
/* Shell                                                               */
/* ------------------------------------------------------------------ */

function Shell({
  label,
  accent,
  children,
  live = true,
}: {
  label: string
  accent: string
  children: ReactNode
  live?: boolean
}) {
  return (
    <div className="live-ui relative flex h-full w-full flex-col overflow-hidden rounded-[0.9em] border border-white/10 bg-[#0f0e16] p-[0.85em] text-white shadow-[0_1.5em_3em_-1.5em_rgb(0_0_0/0.8),inset_0_1px_0_rgb(255_255_255/0.08)]">
      <div
        className="pointer-events-none absolute -top-1/3 -right-1/4 h-[90%] w-[90%] rounded-full opacity-35"
        style={{ background: `radial-gradient(closest-side, ${accent}, transparent)` }}
      />
      <div className="relative z-10 flex items-center justify-between font-mono text-[0.56em] tracking-[0.14em] text-white/50 uppercase">
        <span>{label}</span>
        {live && (
          <span className="flex items-center gap-[0.5em] text-white/60">
            <span className="a-pulse size-[0.6em] rounded-full" style={{ background: accent }} />
            live
          </span>
        )}
      </div>
      <div className="relative z-10 mt-[0.7em] flex min-h-0 flex-1 flex-col">{children}</div>
    </div>
  )
}

const Glyph = ({ icon, color, className = 'size-[1em]' }: { icon: SimpleIcon; color?: string; className?: string }) => (
  <svg viewBox="0 0 24 24" className={className} fill={color ?? 'currentColor'} aria-hidden="true">
    <path d={icon.path} />
  </svg>
)

/* ------------------------------------------------------------------ */
/* Widgets                                                             */
/* ------------------------------------------------------------------ */

function Analytics() {
  const bars = [0.5, 0.7, 0.45, 0.85, 0.6, 0.95, 0.7, 0.8, 0.55, 1, 0.75, 0.9]
  return (
    <Shell label="Analytics" accent="#22c55e">
      <p className="text-[0.6em] text-white/50">Active users</p>
      <div className="flex items-baseline gap-[0.5em]">
        <span className="text-[1.5em] leading-none font-semibold tracking-tight">2,847</span>
        <span className="text-[0.62em] font-medium text-[#4ade80]">▲ 24.8%</span>
      </div>
      <div className="mt-auto flex h-[45%] items-end gap-[3%]">
        {bars.map((h, i) => (
          <span
            key={i}
            className="a-bar flex-1 rounded-t-[0.2em] bg-[linear-gradient(180deg,#86efac,#16a34a)]"
            style={{ height: `${h * 100}%`, animationDelay: `${i * -0.18}s` }}
          />
        ))}
      </div>
    </Shell>
  )
}

function Auth() {
  return (
    <Shell label="Auth kit" accent="#a78bfa">
      <p className="text-[0.95em] font-semibold tracking-tight">Sign in</p>
      <p className="text-[0.55em] text-white/45">to continue to your workspace</p>
      <div className="mt-[0.8em] space-y-[0.45em] font-mono text-[0.58em]">
        <div className="rounded-[0.5em] border border-white/10 bg-white/[0.04] px-[0.8em] py-[0.55em] text-white/80">
          you@startup.io<span className="a-blink ml-[0.1em] text-[#a78bfa]">|</span>
        </div>
        <div className="rounded-[0.5em] border border-white/10 bg-white/[0.04] px-[0.8em] py-[0.55em] tracking-[0.2em] text-white/60">
          ••••••••••
        </div>
      </div>
      <div className="mt-[0.7em] flex items-center justify-center gap-[0.5em] rounded-[0.5em] bg-white py-[0.55em] text-[0.6em] font-semibold text-ink">
        <Glyph icon={siGithub} /> Continue with GitHub
      </div>
      <div className="mt-auto flex items-center gap-[0.5em] text-[0.56em] text-white/60">
        <span className="a-check grid size-[1.4em] place-items-center rounded-full bg-[#22c55e] text-[0.9em] text-ink">✓</span>
        Passkey verified
      </div>
    </Shell>
  )
}

function Payments() {
  const rows = [
    ['Stripe', '$49.00'],
    ['Apple Pay', '$129.00'],
    ['Visa •• 4242', '$18.50'],
    ['Google Pay', '$240.00'],
    ['Mastercard', '$62.90'],
  ]
  return (
    <Shell label="Payments" accent="#f43f5e">
      <p className="text-[0.6em] text-white/50">Revenue today</p>
      <p className="text-[1.45em] leading-none font-semibold tracking-tight">$12,480</p>
      <div className="relative mt-[0.8em] min-h-0 flex-1 overflow-hidden [mask-image:linear-gradient(180deg,transparent,#000_18%,#000_80%,transparent)]">
        <div className="a-ticker">
          {[...rows, ...rows].map(([n, v], i) => (
            <div key={i} className="flex items-center justify-between border-b border-white/[0.06] py-[0.45em] text-[0.58em]">
              <span className="flex items-center gap-[0.6em] text-white/75">
                <span className="size-[0.6em] rounded-full bg-[#4ade80]" />
                {n}
              </span>
              <span className="font-mono text-[#4ade80]">+{v}</span>
            </div>
          ))}
        </div>
      </div>
    </Shell>
  )
}

function AIAgent() {
  return (
    <Shell label="AI agent" accent="#8b5cf6">
      <div className="ml-auto max-w-[85%] rounded-[0.8em] rounded-br-[0.2em] bg-[#7c3aed] px-[0.8em] py-[0.55em] text-[0.6em] leading-snug">
        Summarise this week&apos;s support tickets
      </div>
      <div className="relative mt-[0.6em] max-w-[90%] overflow-hidden rounded-[0.8em] rounded-bl-[0.2em] border border-white/10 bg-white/[0.05] px-[0.8em] py-[0.6em] text-[0.6em] leading-snug text-white/85">
        42 tickets · 3 urgent. Drafted replies for all and flagged the billing bug.
        <span className="a-shimmer pointer-events-none absolute inset-0 bg-[linear-gradient(100deg,transparent,rgb(255_255_255/0.14),transparent)]" />
      </div>
      <div className="mt-[0.6em] flex w-fit gap-[0.35em] rounded-full bg-white/[0.06] px-[0.7em] py-[0.55em]">
        {[0, 1, 2].map((i) => (
          <span key={i} className="a-dot size-[0.45em] rounded-full bg-white" style={{ animationDelay: `${i * 0.15}s` }} />
        ))}
      </div>
      <div className="mt-auto flex items-center gap-[0.5em] rounded-[0.6em] border border-white/10 bg-white/[0.03] px-[0.7em] py-[0.5em] text-[0.55em] text-white/40">
        Ask anything…<span className="ml-auto grid size-[1.6em] place-items-center rounded-full bg-white text-ink">↑</span>
      </div>
    </Shell>
  )
}

function FeatureFlags() {
  const flags = ['new-checkout', 'ai-search', 'dark-mode', 'beta-api']
  return (
    <Shell label="Feature flags" accent="#8b5cf6">
      <div className="flex flex-1 flex-col justify-around">
        {flags.map((f, i) => (
          <div key={f} className="flex items-center justify-between">
            <span className="font-mono text-[0.58em] text-white/80">{f}</span>
            <span
              className="a-track relative h-[1em] w-[1.9em] rounded-full p-[0.12em]"
              style={{ animationDelay: `${i * -1.3}s` }}
            >
              <span
                className="a-knob block size-[0.76em] rounded-full bg-white shadow"
                style={{ animationDelay: `${i * -1.3}s`, marginRight: 'auto' }}
              />
            </span>
          </div>
        ))}
      </div>
    </Shell>
  )
}

function Search() {
  const results = ['Deploy production', 'Deployment logs', 'Deploy preview']
  return (
    <Shell label="Search" accent="#38bdf8" live={false}>
      <div className="flex items-center gap-[0.6em] rounded-[0.6em] border border-white/12 bg-white/[0.05] px-[0.8em] py-[0.55em] text-[0.62em]">
        <svg viewBox="0 0 16 16" className="size-[1.1em] text-white/50" fill="none" stroke="currentColor" strokeWidth="1.6">
          <circle cx="7" cy="7" r="4.5" />
          <path d="m10.5 10.5 3 3" strokeLinecap="round" />
        </svg>
        <span>
          deploy<span className="a-blink text-[#38bdf8]">|</span>
        </span>
        <kbd className="ml-auto rounded-[0.35em] border border-white/15 px-[0.45em] font-mono text-[0.85em] text-white/50">⌘K</kbd>
      </div>
      <div className="relative mt-[0.6em]">
        <span className="a-hl absolute inset-x-0 top-0 h-1/3 rounded-[0.5em] bg-white/[0.09]" />
        {results.map((r) => (
          <div key={r} className="relative flex h-[1.9em] items-center justify-between px-[0.7em] text-[0.6em] text-white/80">
            {r}
            <span className="text-white/30">↵</span>
          </div>
        ))}
      </div>
    </Shell>
  )
}

function Realtime() {
  return (
    <Shell label="Realtime" accent="#f59e0b">
      <div className="relative flex-1">
        <div className="space-y-[0.5em] pt-[0.2em]">
          {[90, 70, 82, 55, 74].map((w, i) => (
            <span key={i} className="block h-[0.5em] rounded-full bg-white/12" style={{ width: `${w}%` }} />
          ))}
        </div>
        {[
          { cls: 'a-cur-a', color: '#f472b6', name: 'Ana' },
          { cls: 'a-cur-b', color: '#38bdf8', name: 'Raj' },
        ].map((c) => (
          <span key={c.name} className={`${c.cls} absolute top-0 left-0 flex items-start`}>
            <svg viewBox="0 0 12 12" className="size-[0.9em]" fill={c.color} aria-hidden="true">
              <path d="M1 1l9 4-4 1.2L4.8 10Z" />
            </svg>
            <span className="mt-[0.7em] rounded-[0.3em] px-[0.4em] py-[0.1em] text-[0.5em] font-semibold text-ink" style={{ background: c.color }}>
              {c.name}
            </span>
          </span>
        ))}
      </div>
      <div className="flex items-center gap-[0.5em] text-[0.55em] text-white/55">
        <div className="flex -space-x-[0.4em]">
          {['#f472b6', '#38bdf8', '#a3e635'].map((c) => (
            <span key={c} className="size-[1.5em] rounded-full border-[0.15em] border-[#0f0e16]" style={{ background: c }} />
          ))}
        </div>
        3 editing now
      </div>
    </Shell>
  )
}

function Notifications() {
  const items = [
    { c: '#a78bfa', t: 'New signup', s: 'Ava joined from Berlin' },
    { c: '#4ade80', t: 'Deploy succeeded', s: 'v2.4 is live' },
    { c: '#f472b6', t: 'Payment received', s: '$49.00 · Pro plan' },
    { c: '#38bdf8', t: 'New review', s: '★★★★★ on iOS' },
  ]
  return (
    <Shell label="Notifications" accent="#a78bfa">
      <div className="flex flex-1 flex-col justify-between gap-[0.45em]">
        {items.map((n, i) => (
          <div
            key={n.t}
            className="a-flash flex items-center gap-[0.6em] rounded-[0.6em] border border-white/[0.07] px-[0.6em] py-[0.5em]"
            style={{ animationDelay: `${i * 1.5}s` }}
          >
            <span className="size-[0.7em] shrink-0 rounded-full" style={{ background: n.c }} />
            <span className="min-w-0">
              <span className="block truncate text-[0.58em] font-medium">{n.t}</span>
              <span className="block truncate text-[0.5em] text-white/45">{n.s}</span>
            </span>
          </div>
        ))}
      </div>
    </Shell>
  )
}

function EdgeCache() {
  return (
    <Shell label="Edge cache" accent="#22d3ee">
      <div className="relative grid flex-1 place-items-center">
        {[0, 0.8, 1.6].map((d) => (
          <span key={d} className="a-ring absolute size-[2.2em] rounded-full border border-[#22d3ee]/70" style={{ animationDelay: `${d}s` }} />
        ))}
        <span className="size-[0.9em] rounded-full bg-[#22d3ee] shadow-[0_0_1em_#22d3ee]" />
      </div>
      <div className="flex items-end justify-between">
        <span className="text-[0.95em] leading-none font-semibold">
          HIT <span className="text-[0.62em] font-normal text-white/50">· 12ms</span>
        </span>
        <span className="font-mono text-[0.48em] text-white/40">fra · sfo · sin · bom</span>
      </div>
    </Shell>
  )
}

function Billing() {
  return (
    <Shell label="Billing" accent="#f472b6" live={false}>
      <div className="flex items-baseline justify-between">
        <span className="rounded-full bg-[#f472b6]/20 px-[0.6em] py-[0.15em] text-[0.55em] font-semibold text-[#f9a8d4]">PRO</span>
        <span className="text-[1.2em] font-semibold tracking-tight">
          $29<span className="text-[0.5em] font-normal text-white/50">/mo</span>
        </span>
      </div>
      <p className="mt-[0.9em] text-[0.55em] text-white/50">API usage</p>
      <div className="mt-[0.35em] h-[0.5em] overflow-hidden rounded-full bg-white/10">
        <span className="a-usage block h-full rounded-full bg-[linear-gradient(90deg,#f472b6,#a78bfa)]" />
      </div>
      <div className="mt-auto flex items-center justify-between rounded-[0.5em] bg-white/[0.05] px-[0.7em] py-[0.5em] text-[0.55em]">
        <span className="text-white/75">Invoice #1042</span>
        <span className="font-medium text-[#4ade80]">Paid ✓</span>
      </div>
    </Shell>
  )
}

function Onboarding() {
  const steps = ['Create workspace', 'Invite your team', 'Connect GitHub', 'Ship first feature']
  return (
    <Shell label="Onboarding" accent="#a3e635">
      <div className="flex flex-1 flex-col justify-around">
        {steps.map((s, i) => (
          <div key={s} className="flex items-center gap-[0.6em]">
            <span
              className="a-check grid size-[1.25em] shrink-0 place-items-center rounded-full bg-[#a3e635] text-[0.55em] font-bold text-ink"
              style={{ animationDelay: `${i * 0.9}s` }}
            >
              ✓
            </span>
            <span className="text-[0.6em] text-white/80">{s}</span>
          </div>
        ))}
      </div>
      <p className="font-mono text-[0.5em] text-white/40">4 of 4 · you&apos;re all set</p>
    </Shell>
  )
}

function DesignTokens() {
  const sw = ['#0b0b10', '#5b21b6', '#a78bfa', '#f472b6', '#c4ff5a', '#f3f3f6']
  return (
    <Shell label="Design tokens" accent="#c084fc" live={false}>
      <div className="flex gap-[0.4em]">
        {sw.map((c) => (
          <span key={c} className="aspect-square flex-1 rounded-[0.4em] border border-white/10" style={{ background: c }} />
        ))}
      </div>
      <div className="mt-auto flex items-end justify-between">
        <span className="text-[2.2em] leading-none font-semibold tracking-tighter">Aa</span>
        <div className="space-y-[0.2em] text-right font-mono text-[0.5em] text-white/45">
          <p>display / 96 · -4.5%</p>
          <p>body / 15 · 1.55</p>
          <p>radius / 12 · 22 · 30</p>
        </div>
      </div>
    </Shell>
  )
}

function StackTile({ label, accent, icons }: { label: string; accent: string; icons: { i: SimpleIcon; c: string }[] }) {
  return (
    <Shell label={label} accent={accent} live={false}>
      <div className="grid flex-1 grid-cols-3 gap-[0.45em]">
        {icons.map(({ i, c }) => (
          <span key={i.slug} title={i.title} className="grid place-items-center rounded-[0.55em] border border-white/[0.08] bg-white/[0.04]">
            <Glyph icon={i} color={c} className="size-[1.25em]" />
          </span>
        ))}
      </div>
    </Shell>
  )
}

function Media() {
  return (
    <Shell label="Media" accent="#fb7185" live={false}>
      <div className="relative flex-1 overflow-hidden rounded-[0.6em] bg-[radial-gradient(70%_80%_at_30%_30%,#7c3aed,transparent),radial-gradient(60%_70%_at_80%_80%,#db2777,transparent),#140a24]">
        <span className="absolute top-1/2 left-1/2 grid size-[2em] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-[0.7em] text-ink">
          ▶
        </span>
      </div>
      <div className="mt-[0.5em] h-[0.3em] overflow-hidden rounded-full bg-white/12">
        <span className="a-play block h-full bg-white" />
      </div>
      <div className="mt-[0.3em] flex justify-between font-mono text-[0.48em] text-white/45">
        <span>product-demo.mp4</span>
        <span>1080p · HLS</span>
      </div>
    </Shell>
  )
}

/* ------------------------------------------------------------------ */
/* Registry                                                            */
/* ------------------------------------------------------------------ */

export const liveTiles = {
  analytics: <Analytics />,
  auth: <Auth />,
  payments: <Payments />,
  ai: <AIAgent />,
  flags: <FeatureFlags />,
  search: <Search />,
  realtime: <Realtime />,
  notifications: <Notifications />,
  edge: <EdgeCache />,
  billing: <Billing />,
  onboarding: <Onboarding />,
  tokens: <DesignTokens />,
  frontend: (
    <StackTile
      label="Frontend"
      accent="#38bdf8"
      icons={[
        { i: siReact, c: '#61DAFB' },
        { i: siNextdotjs, c: '#ffffff' },
        { i: siTypescript, c: '#3178C6' },
        { i: siTailwindcss, c: '#38BDF8' },
        { i: siVite, c: '#A78BFA' },
        { i: siFramer, c: '#ffffff' },
      ]}
    />
  ),
  backend: (
    <StackTile
      label="Backend"
      accent="#22c55e"
      icons={[
        { i: siNodedotjs, c: '#5FA04E' },
        { i: siPython, c: '#FFD43B' },
        { i: siPostgresql, c: '#6B9BD1' },
        { i: siRedis, c: '#FF4438' },
        { i: siGraphql, c: '#E10098' },
        { i: siDocker, c: '#2496ED' },
      ]}
    />
  ),
  media: <Media />,
} satisfies Record<string, ReactNode>

export type LiveTileKey = keyof typeof liveTiles
