/**
 * One source of truth for project briefs, shared by the homepage "Let's Cook"
 * section and the /lets-cook/ page. Briefs are delivered by Netlify Forms
 * (form name "order", registered in index.html + sub.html). Netlify → Site →
 * Forms → Form notifications → Email: devbharath2513@gmail.com.
 */
export const BRIEF_EMAIL = 'devbharath2513@gmail.com'
export const WHATSAPP = 'https://wa.me/919962060337'
export const PHONE = '+91 99620 60337'

export const SERVICES = [
  { key: 'W', label: 'Web app', sub: 'sites · SaaS · dashboards', color: '#7dd3fc' },
  { key: 'M', label: 'Mobile app', sub: 'iOS · Android', color: '#c4b5fd' },
  { key: 'A', label: 'AI agent', sub: 'chatbots · copilots · RAG', color: '#f9a8d4' },
  { key: 'D', label: 'UI / UX', sub: 'flows · prototypes', color: '#fde68a' },
  { key: 'C', label: 'Cloud & DevOps', sub: 'deploys · scaling', color: '#99f6e4' },
  { key: 'B', label: 'Brand & posters', sub: 'identity · creatives', color: '#fdba74' },
  { key: 'G', label: 'Growth & Ads', sub: 'Google · Meta ads', color: '#bef264' },
  { key: 'F', label: 'Automation', sub: 'n8n · workflows', color: '#fca5a5' },
] as const

export const BUDGETS = ['Tight', 'Comfy', 'Go big', 'Not sure']
export const TIMELINES = ['ASAP', 'This month', 'This quarter', 'Flexible']

export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
export const PHONE_RE = /^[+\d][\d\s()-]{6,18}$/

/** Unique per brief: GU-YYMMDD-XXXXX (date + 5 random base-32 chars ≈ 33M combos a day). */
export function newBriefId() {
  const d = new Date()
  const ymd = `${String(d.getFullYear()).slice(2)}${String(d.getMonth() + 1).padStart(2, '0')}${String(d.getDate()).padStart(2, '0')}`
  const abc = '23456789ABCDEFGHJKLMNPQRSTUVWXYZ'
  const rnd = Array.from(crypto.getRandomValues(new Uint8Array(5)), (b) => abc[b % 32]).join('')
  return `GU-${ymd}-${rnd}`
}

export type Brief = {
  order: string
  name: string
  email: string
  phone: string
  services: string[]
  budget: string | null
  timeline: string | null
  idea: string
  from?: string
}

export function briefSummary(b: Brief) {
  return [
    `Brief:     ${b.order}`,
    `Name:      ${b.name.trim()}`,
    `Email:     ${b.email.trim()}`,
    `WhatsApp:  ${b.phone.trim() || '—'}`,
    `Services:  ${b.services.join(', ')}`,
    `Budget:    ${b.budget ?? '—'}`,
    `Timeline:  ${b.timeline ?? '—'}`,
    `Idea:      ${b.idea.trim() || '—'}`,
    ...(b.from ? [`Sent from: ${b.from}`] : []),
  ].join('\n')
}

/** Posts the brief to Netlify Forms. In dev it only logs (nothing is sent). */
export async function sendBrief(b: Brief) {
  const body = new URLSearchParams({
    'form-name': 'order',
    order: b.order,
    name: b.name.trim(),
    email: b.email.trim(),
    phone: b.phone.trim() || '—',
    services: b.services.join(', '),
    budget: b.budget ?? '—',
    timeline: b.timeline ?? '—',
    idea: b.idea.trim() || '—',
    summary: briefSummary(b),
  })
  if (import.meta.env.DEV) {
    await new Promise((r) => setTimeout(r, 900))
    console.info('[GiveUp] Test mode — brief not sent. Payload:', Object.fromEntries(body))
    return
  }
  const res = await fetch('/', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: body.toString() })
  if (!res.ok) throw new Error(String(res.status))
}

export const briefMailto = (b: Brief) =>
  `mailto:${BRIEF_EMAIL}?subject=${encodeURIComponent(`New brief ${b.order} — ${b.name.trim()}`)}&body=${encodeURIComponent(briefSummary(b))}`
