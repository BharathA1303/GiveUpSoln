import type { ComponentType, ReactNode } from 'react'
import { useSmoothScroll } from '../lib/useSmoothScroll'
import { Footer } from '../sections/Footer'
import { SubNav } from './SubNav'
import { WebApps } from './services/WebApps'
import { MobileApps } from './services/MobileApps'
import { CloudDevops } from './services/CloudDevops'
import { UiUxDesign } from './services/UiUxDesign'
import { GrowthIntel } from './services/GrowthIntel'
import { AiAgents } from './services/AiAgents'
import { WhatWeDo } from './services/WhatWeDo'
import { LetsCookPage } from './cook/LetsCookPage'
import { PrivacyPage } from './privacy/PrivacyPage'
import { TeamPage } from './team/TeamPage'
import { WorkPage } from './work/WorkPage'
import { SERVICES } from './pages'

const SERVICE_SLUGS = new Set(SERVICES.map((s) => s.slug))

/** Page components by slug. Pages without one fall back to the homepage. */
export const VIEWS: Record<string, ComponentType<{ footer: ReactNode }>> = {
  services: WhatWeDo,
  work: WorkPage,
  team: TeamPage,
  privacy: PrivacyPage,
  'lets-cook': LetsCookPage,
  'web-app-development': WebApps,
  'mobile-app-development': MobileApps,
  'cloud-devops': CloudDevops,
  'ui-ux-design': UiUxDesign,
  'business-growth-intelligence': GrowthIntel,
  'ai-agents-automation': AiAgents,
}

/** What the phone nav pill shows as "you are here". */
const HERE: Record<string, string> = { services: 'What we Do', work: 'Our Work', team: "Who's Behind", privacy: 'Privacy', 'lets-cook': "Let's Cook", 'web-app-development': 'Web Apps', 'mobile-app-development': 'Mobile Apps', 'cloud-devops': 'Cloud', 'ui-ux-design': 'Design', 'business-growth-intelligence': 'Growth', 'ai-agents-automation': 'AI Agents' }

export function SubApp({ slug }: { slug: string }) {
  useSmoothScroll()
  const View = VIEWS[slug]
  return (
    <>
      <SubNav active={SERVICE_SLUGS.has(slug) ? 'services' : slug} here={HERE[slug] ?? 'Menu'} />
      <View footer={<Footer onHome={false} />} />
    </>
  )
}
