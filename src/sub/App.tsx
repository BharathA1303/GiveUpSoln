import type { ComponentType, ReactNode } from 'react'
import { useSmoothScroll } from '../lib/useSmoothScroll'
import { Footer } from '../sections/Footer'
import { SubNav } from './SubNav'
import { WebApps } from './services/WebApps'
import { WhatWeDo } from './services/WhatWeDo'
import { LetsCookPage } from './cook/LetsCookPage'
import { PrivacyPage } from './privacy/PrivacyPage'
import { TeamPage } from './team/TeamPage'
import { WorkPage } from './work/WorkPage'

/** Page components by slug. Pages without one fall back to the homepage. */
export const VIEWS: Record<string, ComponentType<{ footer: ReactNode }>> = {
  services: WhatWeDo,
  work: WorkPage,
  team: TeamPage,
  privacy: PrivacyPage,
  'lets-cook': LetsCookPage,
  'web-app-development': WebApps,
}

/** What the phone nav pill shows as "you are here". */
const HERE: Record<string, string> = { services: 'What we Do', work: 'Our Work', team: "Who's Behind", privacy: 'Privacy', 'lets-cook': "Let's Cook", 'web-app-development': 'Web Apps' }

export function SubApp({ slug }: { slug: string }) {
  useSmoothScroll()
  const View = VIEWS[slug]
  return (
    <>
      <SubNav active={slug === 'web-app-development' ? 'services' : slug} here={HERE[slug] ?? 'Menu'} />
      <View footer={<Footer onHome={false} />} />
    </>
  )
}
