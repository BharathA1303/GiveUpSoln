import type { ReactNode } from 'react'
import type { SimpleIcon } from 'simple-icons'
import {
  siDocker,
  siGoogleads,
  siGoogleanalytics,
  siMake,
  siMeta,
  siN8n,
  siZapier,
  siFigma,
  siFlutter,
  siFramer,
  siGithubactions,
  siGooglecloud,
  siKotlin,
  siKubernetes,
  siLangchain,
  siNodedotjs,
  siPostgresql,
  siPython,
  siPytorch,
  siReact,
  siSwift,
  siTailwindcss,
  siTerraform,
} from 'simple-icons'
import { StudioCard } from './StudioCard'
import { TechLogo } from './TechLogo'

/* ------------------------------------------------------------------ */
/* Card template                                                       */
/* ------------------------------------------------------------------ */

type Tech = { icon?: SimpleIcon; text?: string; color?: string }

type ServiceProps = {
  index: string
  label: string
  title: ReactNode
  body: string
  stack: Tech[]
  art: ReactNode
  surface: string
  light?: boolean
  glow?: ReactNode
}

function ServiceCard({ index, label, title, body, stack, art, surface, light = false, glow }: ServiceProps) {
  const ink = light ? 'text-ink' : 'text-white'
  const muted = light ? 'text-ink/55' : 'text-white/65'
  return (
    <div className={`relative flex h-full w-full flex-col overflow-hidden rounded-[24px] p-[7%] ${ink} ${surface}`}>
      {glow}
      {/* sheen */}
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgb(255_255_255/0.14),transparent_30%)]" />

      <div className="relative z-10 flex items-center justify-between">
        <span
          className={`rounded-full border px-3 py-1.5 text-[11px] font-medium ${
            light ? 'border-black/10 bg-white/50' : 'border-white/15 bg-white/10'
          }`}
        >
          {label}
        </span>
        <span className={`font-mono text-[11px] tracking-wider ${muted}`}>{index}</span>
      </div>

      <div className={`relative z-10 flex min-h-0 flex-1 items-center justify-center py-[6%] ${light ? 'text-ink/70' : 'text-white/85'}`}>
        {art}
      </div>

      <div className="relative z-10">
        <h3 className="text-[clamp(1.2rem,1.75vw,1.65rem)] leading-[1.06] font-semibold tracking-[-0.035em]">{title}</h3>
        <p className={`mt-2 max-w-[30ch] text-[clamp(10.5px,0.8vw,12px)] leading-[1.5] ${muted}`}>{body}</p>
      </div>

      <div className="relative z-10 mt-[6%] flex items-center justify-between">
        <div className="flex gap-1.5">
          {stack.map((t) => (
            <TechLogo key={t.icon?.slug ?? t.text} {...t} size="sm" tone={light ? 'light' : 'dark'} />
          ))}
        </div>
        <span
          className={`grid size-8 place-items-center rounded-full ${light ? 'bg-ink text-white' : 'bg-white text-ink'}`}
          aria-hidden="true"
        >
          <svg viewBox="0 0 16 16" className="size-3" fill="none" stroke="currentColor" strokeWidth="1.8">
            <path d="M4 12 12 4M6 4h6v6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* Line-art illustrations (currentColor strokes)                       */
/* ------------------------------------------------------------------ */

const line = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.2, strokeLinecap: 'round', strokeLinejoin: 'round' } as const
const artCls = 'h-full max-h-[130px] w-auto max-w-[86%] overflow-visible'

/** Browser window with layout blocks */
function WebArt() {
  return (
    <svg viewBox="0 0 160 110" className={artCls} {...line}>
      <rect x="8" y="8" width="144" height="94" rx="10" />
      <path d="M8 24h144" />
      <circle cx="18" cy="16" r="2" fill="currentColor" />
      <circle cx="26" cy="16" r="2" fill="currentColor" opacity="0.6" />
      <circle cx="34" cy="16" r="2" fill="currentColor" opacity="0.3" />
      <rect x="18" y="34" width="36" height="58" rx="5" opacity="0.6" />
      <rect x="62" y="34" width="80" height="26" rx="5" />
      <rect x="62" y="66" width="38" height="26" rx="5" opacity="0.6" />
      <rect x="104" y="66" width="38" height="26" rx="5" opacity="0.6" />
      <path d="M74 47h30M74 53h18" opacity="0.7" />
    </svg>
  )
}

/** Neural network with pulsing nodes */
function NeuralArt() {
  const L1 = [22, 55, 88]
  const L2 = [14, 41, 69, 96]
  const L3 = [35, 75]
  const edges: [number, number, number, number][] = []
  L1.forEach((a) => L2.forEach((b) => edges.push([24, a, 80, b])))
  L2.forEach((a) => L3.forEach((b) => edges.push([80, a, 136, b])))
  return (
    <svg viewBox="0 0 160 110" className={artCls} {...line}>
      {edges.map(([x1, y1, x2, y2], i) => (
        <path key={i} d={`M${x1} ${y1}L${x2} ${y2}`} opacity="0.28" />
      ))}
      {L1.map((y, i) => (
        <circle key={`a${i}`} cx="24" cy={y} r="5" fill="currentColor" className="node-pulse" style={{ animationDelay: `${i * 0.2}s` }} />
      ))}
      {L2.map((y, i) => (
        <circle key={`b${i}`} cx="80" cy={y} r="5" fill="currentColor" className="node-pulse" style={{ animationDelay: `${0.6 + i * 0.15}s` }} />
      ))}
      {L3.map((y, i) => (
        <circle key={`c${i}`} cx="136" cy={y} r="6" fill="currentColor" className="node-pulse" style={{ animationDelay: `${1.2 + i * 0.2}s` }} />
      ))}
    </svg>
  )
}

/** Pen tool bezier with handles + shapes */
function DesignArt() {
  return (
    <svg viewBox="0 0 160 110" className={artCls} {...line}>
      <circle cx="58" cy="52" r="30" opacity="0.5" />
      <rect x="72" y="30" width="56" height="56" rx="14" opacity="0.5" />
      <path d="M18 92C50 20 110 100 142 26" strokeWidth="1.6" />
      <path d="M18 92 40 66M142 26l-20 22" opacity="0.6" />
      <rect x="14" y="88" width="8" height="8" rx="1.5" fill="currentColor" />
      <rect x="138" y="22" width="8" height="8" rx="1.5" fill="currentColor" />
      <circle cx="40" cy="66" r="3" fill="currentColor" />
      <circle cx="122" cy="48" r="3" fill="currentColor" />
    </svg>
  )
}

/** Two phones */
function MobileArt() {
  return (
    <svg viewBox="0 0 160 110" className={artCls} {...line}>
      <rect x="44" y="6" width="46" height="98" rx="10" opacity="0.5" />
      <rect x="72" y="12" width="46" height="94" rx="10" strokeWidth="1.6" />
      <path d="M88 20h14" />
      <rect x="80" y="30" width="30" height="22" rx="4" />
      <path d="M80 60h30M80 67h20M80 74h26" opacity="0.7" />
      <rect x="80" y="84" width="30" height="12" rx="6" fill="currentColor" opacity="0.85" />
    </svg>
  )
}

/** Globe with orbiting data arcs */
function CloudArt() {
  return (
    <svg viewBox="0 0 160 110" className={artCls} {...line}>
      <circle cx="80" cy="55" r="40" />
      <ellipse cx="80" cy="55" rx="16" ry="40" opacity="0.6" />
      <path d="M40 55h80M46 35h68M46 75h68" opacity="0.5" />
      <ellipse cx="80" cy="55" rx="72" ry="18" className="dash-flow" transform="rotate(-14 80 55)" />
      <circle cx="146" cy="40" r="3.5" fill="currentColor" />
      <circle cx="14" cy="70" r="3.5" fill="currentColor" />
    </svg>
  )
}

/** Live release pipeline: stages light up in turn, a pulse travels the
 *  line, and a status-page style uptime strip ticks underneath. */
function PipelineArt() {
  const stages = ['commit', 'test', 'build', 'live']
  const xs = [18, 59, 100, 141]
  const bars = Array.from({ length: 26 })
  return (
    <svg viewBox="0 0 160 110" className={artCls} {...line}>
      {/* track */}
      <path d="M18 34H141" opacity="0.25" />
      <path d="M18 34H141" className="dash-flow" opacity="0.6" />
      {/* travelling pulse */}
      <circle r="3" fill="currentColor" stroke="none">
        <animateMotion dur="4.2s" repeatCount="indefinite" path="M18 34H141" />
      </circle>
      {xs.map((x, i) => (
        <g key={x}>
          <circle cx={x} cy="34" r="10" className="stage-node" fill="currentColor" style={{ animationDelay: `${i * 1.4}s` }} />
          <circle cx={x} cy="34" r="10" />
          <path
            d={`M${x - 4} 34l3 3 5-6`}
            className="stage-check"
            strokeWidth="1.8"
            style={{ animationDelay: `${i * 1.4}s` }}
          />
          <text x={x} y="58" fontSize="7.5" textAnchor="middle" fill="currentColor" stroke="none" opacity="0.7" fontFamily="var(--font-mono)">
            {stages[i]}
          </text>
        </g>
      ))}
      {/* uptime strip */}
      <text x="18" y="76" fontSize="7" fill="currentColor" stroke="none" opacity="0.55" fontFamily="var(--font-mono)">
        uptime
      </text>
      <text x="141" y="76" fontSize="7" textAnchor="end" fill="currentColor" stroke="none" opacity="0.8" fontFamily="var(--font-mono)">
        all systems go
      </text>
      {bars.map((_, i) => (
        <rect
          key={i}
          x={18 + i * 4.75}
          y="82"
          width="3"
          height="16"
          rx="1.2"
          fill="currentColor"
          stroke="none"
          className="uptime-bar"
          fillOpacity={i === 9 || i === 20 ? 0.35 : 0.9}
          style={{ animationDelay: `${(i * 0.11) % 2.6}s` }}
        />
      ))}
    </svg>
  )
}

/* ------------------------------------------------------------------ */
/* The deck                                                            */
/* ------------------------------------------------------------------ */

/** Ad creative (poster) + sponsored unit + campaign trend */
function AdsArt() {
  return (
    <svg viewBox="0 0 160 110" className={artCls} {...line}>
      {/* poster */}
      <g transform="rotate(-6 34 54)">
        <rect x="8" y="12" width="52" height="80" rx="6" strokeWidth="1.6" />
        <circle cx="34" cy="38" r="12" fill="currentColor" opacity="0.18" />
        <path d="M22 44l8-10 6 7 4-4 8 9" />
        <path d="M16 62h36M16 69h24" opacity="0.7" />
        <rect x="16" y="76" width="22" height="8" rx="4" fill="currentColor" opacity="0.85" stroke="none" />
      </g>
      {/* sponsored ad unit */}
      <rect x="72" y="10" width="80" height="44" rx="7" />
      <text x="79" y="21" fontSize="6.5" fill="currentColor" stroke="none" opacity="0.6" fontFamily="var(--font-mono)">
        Sponsored · ad
      </text>
      <path d="M79 30h48M79 37h34" opacity="0.7" />
      <rect x="118" y="40" width="28" height="9" rx="4.5" fill="currentColor" stroke="none" />
      {/* campaign trend */}
      <path d="M74 100h80M74 100V64" opacity="0.35" />
      <path d="M76 96L90 90L102 92L114 80L126 82L138 70L152 66" strokeWidth="1.8" pathLength="1" className="svc-draw" />
      <g className="node-pulse">
        <rect x="118" y="58" width="36" height="12" rx="6" fill="currentColor" stroke="none" />
        <text x="136" y="66.5" textAnchor="middle" fontSize="6.5" fontWeight="700" fill="#fff7ed" stroke="none" fontFamily="var(--font-mono)">
          CTR 4.8%
        </text>
      </g>
    </svg>
  )
}

/** n8n-style workflow: trigger → AI agent → three actions, packets flowing */
function FlowArt() {
  const outs = [
    { y: 18, label: 'gmail' },
    { y: 55, label: 'sheets' },
    { y: 92, label: 'crm' },
  ]
  const edgeIn = 'M30 55C42 55 46 55 58 55'
  const edge = (y: number) => `M86 55C102 55 104 ${y} 122 ${y}`
  return (
    <svg viewBox="0 0 160 110" className={artCls} {...line}>
      {/* edges */}
      <path d={edgeIn} className="dash-flow" strokeWidth="1.6" />
      {outs.map((o) => (
        <path key={o.y} d={edge(o.y)} className="dash-flow" strokeWidth="1.6" />
      ))}
      {/* execution packets */}
      <circle r="2.6" fill="currentColor" stroke="none">
        <animateMotion dur="2.4s" repeatCount="indefinite" path={edgeIn} keyTimes="0;0.4;1" keyPoints="0;1;1" calcMode="linear" />
      </circle>
      {outs.map((o, i) => (
        <circle key={`p${o.y}`} r="2.6" fill="currentColor" stroke="none">
          <animateMotion
            dur="2.4s"
            begin={`${i * 0.12}s`}
            repeatCount="indefinite"
            path={edge(o.y)}
            keyTimes="0;0.45;1"
            keyPoints="0;0;1"
            calcMode="linear"
          />
        </circle>
      ))}
      {/* trigger */}
      <rect x="6" y="43" width="24" height="24" rx="7" strokeWidth="1.6" />
      <path d="M15 50l6 5-6 5" strokeWidth="1.6" />
      {/* AI agent */}
      <rect x="58" y="39" width="28" height="32" rx="8" strokeWidth="1.8" className="node-pulse" />
      <text x="72" y="58" textAnchor="middle" fontSize="8" fontWeight="700" fill="currentColor" stroke="none" fontFamily="var(--font-mono)">
        AI
      </text>
      {/* actions */}
      {outs.map((o, i) => (
        <g key={`n${o.y}`}>
          <rect x="122" y={o.y - 9} width="18" height="18" rx="5" strokeWidth="1.5" />
          <circle cx="131" cy={o.y} r="3" fill="currentColor" stroke="none" className="node-pulse" style={{ animationDelay: `${0.9 + i * 0.15}s` }} />
          <text x="144" y={o.y + 2.5} fontSize="6.5" fill="currentColor" stroke="none" opacity="0.7" fontFamily="var(--font-mono)">
            {o.label}
          </text>
        </g>
      ))}
      <text x="6" y="104" fontSize="6.5" fill="currentColor" stroke="none" opacity="0.6" fontFamily="var(--font-mono)">
        ✓ executed · 1.2s
      </text>
    </svg>
  )
}

const glowBlob = (cls: string) => <div className={`blob animate-drift ${cls}`} />

/** Order matters: index 0 is the hero card, the rest follow round the ring. */
export const serviceCards: { id: string; node: ReactNode }[] = [
  { id: 'studio', node: <StudioCard /> },
  {
    id: 'web',
    node: (
      <ServiceCard
        index="01"
        label="Web & Platforms"
        title={<>Full-stack,<br />end to end</>}
        body="Web apps, APIs and platforms engineered to last well past launch day."
        stack={[{ icon: siReact, color: '#087EA4' }, { icon: siNodedotjs, color: '#3C873A' }, { icon: siPostgresql, color: '#336791' }]}
        art={<WebArt />}
        light
        surface="bg-[conic-gradient(from_210deg_at_62%_42%,#f7f7f9,#a3a5ad_12%,#ececf0_24%,#8a8c94_38%,#f4f4f7_52%,#b0b2b9_66%,#e9e9ee_80%,#94969e_90%,#f7f7f9)] border border-white/70"
      />
    ),
  },
  {
    id: 'ai',
    node: (
      <ServiceCard
        index="02"
        label="AI & Automation"
        title={<>Intelligence,<br />wired in</>}
        body="LLM agents and workflows that read, decide and do the busywork for your team."
        stack={[{ icon: siPython, color: '#FFD43B' }, { icon: siLangchain, color: '#ffffff' }, { icon: siPytorch, color: '#FF7A59' }]}
        art={<NeuralArt />}
        surface="bg-[linear-gradient(170deg,#b07af2_0%,#7a34d8_35%,#3d0f8f_75%,#24075c_100%)] border border-white/20"
        glow={glowBlob('top-[4%] left-[18%] h-[42%] w-[70%] bg-[#f0dcff]/45')}
      />
    ),
  },
  {
    id: 'design',
    node: (
      <ServiceCard
        index="03"
        label="Product Design"
        title={<>Interfaces people<br />actually love</>}
        body="Research, UX and design systems that hand off straight into production code."
        stack={[{ icon: siFigma, color: '#F24E1E' }, { icon: siFramer, color: '#ffffff' }, { icon: siTailwindcss, color: '#38BDF8' }]}
        art={<DesignArt />}
        surface="bg-[#121512] border border-white/10"
        glow={
          <>
            {glowBlob('top-[0%] right-[-10%] h-[50%] w-[70%] bg-[#1f6b4a]/60')}
            <div className="blob animate-drift-rev bottom-[22%] left-[-6%] h-[28%] w-[44%] bg-[#c6f25a]/55" />
          </>
        }
      />
    ),
  },
  {
    id: 'mobile',
    node: (
      <ServiceCard
        index="04"
        label="Mobile Apps"
        title={<>One codebase,<br />every screen</>}
        body="iOS, Android and web — the same product follows your users everywhere."
        stack={[{ icon: siFlutter, color: '#54C5F8' }, { icon: siSwift, color: '#F05138' }, { icon: siKotlin, color: '#A97BFF' }]}
        art={<MobileArt />}
        surface="bg-[#120a24] border border-white/10"
        glow={glowBlob('bottom-[26%] left-[12%] h-[45%] w-[76%] bg-[#7b2fd6]/60')}
      />
    ),
  },
  {
    id: 'cloud',
    node: (
      <ServiceCard
        index="05"
        label="Cloud & Infra"
        title={<>Infra that scales<br />while you sleep</>}
        body="AWS, GCP and edge architecture with cost and uptime kept firmly in check."
        stack={[{ text: 'aws', color: '#FF9900' }, { icon: siGooglecloud, color: '#4285F4' }, { icon: siTerraform, color: '#7B42BC' }]}
        art={<CloudArt />}
        light
        surface="bg-[linear-gradient(160deg,#e4eafc_0%,#b4c4f2_35%,#7f9be3_70%,#5470cc_100%)] border border-white/60"
      />
    ),
  },
  {
    id: 'devops',
    node: (
      <ServiceCard
        index="06"
        label="DevOps"
        title={<>Deploy without<br />the drama</>}
        body="Automated pipelines, live monitoring and instant rollbacks — releases become routine, not risky."
        stack={[{ icon: siDocker, color: '#2496ED' }, { icon: siKubernetes, color: '#6D9BFF' }, { icon: siGithubactions, color: '#ffffff' }]}
        art={<PipelineArt />}
        surface="bg-[#0c221e] border border-white/10"
        glow={glowBlob('top-[2%] left-[14%] h-[48%] w-[72%] bg-[#2fae8f]/55')}
      />
    ),
  },
  {
    id: 'growth',
    node: (
      <ServiceCard
        index="07"
        label="Growth & Ads"
        title={<>Ads that run.<br />Posters that pop.</>}
        body="Google & Meta campaigns, scroll-stopping creatives and posters — tracked down to every click."
        stack={[{ icon: siGoogleads, color: '#4285F4' }, { icon: siMeta, color: '#0467DF' }, { icon: siGoogleanalytics, color: '#E37400' }]}
        art={<AdsArt />}
        light
        surface="bg-[linear-gradient(160deg,#fff7ed_0%,#fed7aa_42%,#fb923c_100%)] border border-white/60"
      />
    ),
  },
  {
    id: 'automation',
    node: (
      <ServiceCard
        index="08"
        label="Workflow Automation"
        title={<>Busywork,<br />on autopilot</>}
        body="n8n, Zapier and Make workflows wired to AI — leads, reports and follow-ups that run themselves."
        stack={[{ icon: siN8n, color: '#EA4B71' }, { icon: siZapier, color: '#FF4F00' }, { icon: siMake, color: '#B57BFF' }]}
        art={<FlowArt />}
        surface="bg-[#1a0d16] border border-white/10"
        glow={glowBlob('top-[4%] left-[16%] h-[46%] w-[70%] bg-[#ea4b71]/45')}
      />
    ),
  },
]
