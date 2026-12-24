/** Every sub-page of the site. `ready: false` pages are listed in menus
 *  but link back to the homepage section until they are built. */
export type PageMeta = {
  slug: string
  path: string
  label: string
  title: string
  description: string
  ready: boolean
}

export const SITE = 'https://giveupsoln.netlify.app'

export const SERVICES: PageMeta[] = [
  {
    slug: 'web-app-development',
    path: '/services/web-app-development/',
    label: 'Web Apps & Platforms',
    title: 'Web App Development Company in Chennai — GiveUp Solutions',
    description:
      'GiveUp Solutions designs, builds and launches fast, secure web apps in Chennai — SaaS products, dashboards, customer portals, e-commerce and marketing websites. React, Node and Python, built by one senior crew.',
    ready: true,
  },
  {
    slug: 'mobile-app-development',
    path: '/services/mobile-app-development/',
    label: 'Mobile Apps',
    title: 'Mobile App Development Company in Chennai — GiveUp Solutions',
    description:
      'GiveUp Solutions builds iOS and Android apps in Chennai from one codebase with Flutter or React Native: ordering, booking, learning, team and loyalty apps, launched on the App Store and Play Store for you.',
    ready: true,
  },
  {
    slug: 'ai-agents-automation',
    path: '/services/ai-agents-automation/',
    label: 'AI Agents & Automation',
    title: 'AI Agents & Automation in Chennai — GiveUp Solutions',
    description:
      'GiveUp Solutions builds AI agents and automation in Chennai: WhatsApp and website chatbots, lead qualifiers, document search (RAG) and n8n or Zapier workflows that connect your tools, with humans in the loop.',
    ready: true,
  },
  {
    slug: 'business-growth-intelligence',
    path: '/services/business-growth-intelligence/',
    label: 'Growth Intelligence',
    title: 'Business Growth Intelligence in Chennai — GiveUp Solutions',
    description:
      'GiveUp Solutions sets up business growth intelligence in Chennai: GA4 and conversion tracking, KPI dashboards, Google and Meta ads measured to the sale, SEO and weekly plain-English AI insights.',
    ready: true,
  },
  {
    slug: 'ui-ux-design',
    path: '/services/ui-ux-design/',
    label: 'UI / UX Design',
    title: 'UI / UX Design Studio in Chennai — GiveUp Solutions',
    description:
      'GiveUp Solutions is a UI/UX design studio in Chennai: user research, wireframes, polished UI, clickable prototypes, design systems and brand creatives in Figma, designed by the same crew that builds the product.',
    ready: true,
  },
  {
    slug: 'cloud-devops',
    path: '/services/cloud-devops/',
    label: 'Cloud & DevOps',
    title: 'Cloud & DevOps Services in Chennai — GiveUp Solutions',
    description:
      'Cloud and DevOps in Chennai: AWS and Google Cloud setup, CI/CD pipelines, Docker, monitoring and tested backups by GiveUp Solutions.',
    ready: true,
  },
]

/** The "What we do" hub: every service on one page. */
export const HUB: PageMeta = {
  slug: 'services',
  path: '/services/',
  label: 'What we do',
  title: 'Services — Software Development & Growth Intelligence in Chennai | GiveUp Solutions',
  description:
    'Everything GiveUp Solutions builds, in one place: web apps, mobile apps, AI agents and automation, business growth intelligence, UI/UX design and cloud & DevOps. One Chennai crew from first sketch to scale.',
  ready: true,
}

/** "Our work": every shipped product as a case file. */
export const WORK_PAGE: PageMeta = {
  slug: 'work',
  path: '/work/',
  label: 'Our work',
  title: 'Our Work — Case Studies & Live Projects | GiveUp Solutions, Chennai',
  description:
    'Real products built end to end by GiveUp Solutions: Hive (academic department OS), Notes Dock (notes that turn into quizzes), Rani Thirumana Sevai Maiyam (matrimony), DV Dream Homes (real estate) and LockBox (offline password manager).',
  ready: true,
}

/** "Who's behind": the crew. */
export const TEAM_PAGE: PageMeta = {
  slug: 'team',
  path: '/team/',
  label: "Who's behind",
  title: "Who's Behind GiveUp Solutions — Meet the Crew | Chennai",
  description:
    'Meet the three people who build every GiveUp Solutions product: Bharath A (founder, system design & AI automation), Shyam V (co-founder, UI/UX design) and Sharathi M (applications developer). No middlemen — you talk to the people who build it.',
  ready: true,
}

/** Privacy policy (linked from the footer). */
export const PRIVACY_PAGE: PageMeta = {
  slug: 'privacy',
  path: '/privacy/',
  label: 'Privacy',
  title: 'Privacy Policy — GiveUp Solutions, Chennai',
  description:
    'How GiveUp Solutions handles your information, in plain English: what the Let’s Cook form collects, why, who it’s shared with, how long we keep it and your rights under India’s DPDP Act. No cookies, no trackers, never sold.',
  ready: true,
}

export const COOK_PAGE: PageMeta = {
  slug: 'lets-cook',
  path: '/lets-cook/',
  label: "Let's Cook",
  title: 'Start a Project — Let’s Cook | GiveUp Solutions, Chennai',
  description:
    'Tell GiveUp Solutions what you want built — web app, mobile app, AI agent, UI/UX, cloud, branding or growth. Four quick steps, about two minutes, and a real reply from the Chennai crew within 24 hours.',
  ready: true,
}

export const PAGES: PageMeta[] = [HUB, WORK_PAGE, TEAM_PAGE, COOK_PAGE, PRIVACY_PAGE, ...SERVICES]

export const findPage = (path: string) => {
  const p = path.endsWith('/') ? path : path + '/'
  return PAGES.find((x) => x.path === p)
}

/** Link target for a page: its own URL when built, otherwise its panel on the services hub. */
export const hrefOf = (p: PageMeta) => (p.ready ? p.path : `/services/#${p.slug}`)
