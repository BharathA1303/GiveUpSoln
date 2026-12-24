import { renderToString } from 'react-dom/server'
import { SubApp, VIEWS } from './App'
import { PAGES, SERVICES, SITE, type PageMeta } from './pages'
import { FAQ as WEB_FAQ } from './services/WebApps'
import { FAQ as MOBILE_FAQ } from './services/MobileApps'
import { FAQ as CLOUD_FAQ } from './services/CloudDevops'
import { FAQ as UX_FAQ } from './services/UiUxDesign'
import { FAQ as GROWTH_FAQ } from './services/GrowthIntel'
import { FAQ as AI_FAQ } from './services/AiAgents'
import { FAQ as HUB_FAQ } from './services/WhatWeDo'
import { COOK_FAQ } from './cook/LetsCookPage'
import { CREW } from './team/TeamPage'
import { WORK } from './work/WorkPage'

const FAQS: Record<string, { q: string; a: string }[]> = {
  services: HUB_FAQ,
  'web-app-development': WEB_FAQ,
  'mobile-app-development': MOBILE_FAQ,
  'cloud-devops': CLOUD_FAQ,
  'ui-ux-design': UX_FAQ,
  'business-growth-intelligence': GROWTH_FAQ,
  'ai-agents-automation': AI_FAQ,
  'lets-cook': COOK_FAQ,
}

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

function jsonLd(p: PageMeta) {
  const url = SITE + p.path
  const hub = p.slug === 'services'
  const graph: object[] = p.slug === 'lets-cook'
    ? [
        {
          '@type': 'ContactPage',
          '@id': url + '#page',
          name: p.title,
          description: p.description,
          url,
          about: { '@id': SITE + '/#org' },
          mainEntity: {
            '@id': SITE + '/#org',
            contactPoint: {
              '@type': 'ContactPoint',
              contactType: 'sales',
              email: 'devbharath2513@gmail.com',
              telephone: '+91-99620-60337',
              areaServed: 'Worldwide',
              availableLanguage: ['English', 'Tamil'],
            },
          },
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: SITE + '/' },
            { '@type': 'ListItem', position: 2, name: "Let's Cook", item: url },
          ],
        },
      ]
    : p.slug === 'privacy'
    ? [
        {
          '@type': 'WebPage',
          '@id': url + '#page',
          name: p.title,
          description: p.description,
          url,
          dateModified: '2026-12-23',
          about: { '@id': SITE + '/#org' },
          publisher: { '@id': SITE + '/#org' },
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: SITE + '/' },
            { '@type': 'ListItem', position: 2, name: 'Privacy policy', item: url },
          ],
        },
      ]
    : p.slug === 'team'
    ? [
        {
          '@type': 'AboutPage',
          '@id': url + '#page',
          name: p.title,
          description: p.description,
          url,
          about: { '@id': SITE + '/#org' },
          mainEntity: {
            '@type': 'ItemList',
            itemListElement: CREW.map((c, i) => ({
              '@type': 'ListItem',
              position: i + 1,
              item: {
                '@type': 'Person',
                '@id': SITE + '/#' + c.slug,
                name: c.name,
                jobTitle: c.role,
                description: c.deck,
                knowsAbout: c.kit,
                worksFor: { '@id': SITE + '/#org' },
                homeLocation: { '@type': 'City', name: 'Chennai' },
                sameAs: c.links.map((l) => l.href),
              },
            })),
          },
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: SITE + '/' },
            { '@type': 'ListItem', position: 2, name: "Who's behind", item: url },
          ],
        },
      ]
    : p.slug === 'work'
    ? [
        {
          '@type': 'CollectionPage',
          '@id': url + '#page',
          name: p.title,
          description: p.description,
          url,
          about: { '@id': SITE + '/#org' },
          mainEntity: {
            '@type': 'ItemList',
            itemListElement: WORK.map((w, i) => ({
              '@type': 'ListItem',
              position: i + 1,
              item: {
                '@type': w.link ? 'WebApplication' : 'SoftwareApplication',
                name: w.name,
                description: `${w.hook} ${w.built}`,
                applicationCategory: w.kind,
                ...(w.link ? { url: w.link } : { operatingSystem: 'Windows' }),
                creator: { '@id': SITE + '/#org' },
              },
            })),
          },
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: SITE + '/' },
            { '@type': 'ListItem', position: 2, name: 'Our work', item: url },
          ],
        },
      ]
    : hub
    ? [
        {
          '@type': 'CollectionPage',
          '@id': url + '#page',
          name: p.title,
          description: p.description,
          url,
          about: { '@id': SITE + '/#org' },
          mainEntity: {
            '@type': 'ItemList',
            itemListElement: SERVICES.map((s, i) => ({
              '@type': 'ListItem',
              position: i + 1,
              item: {
                '@type': 'Service',
                name: s.label,
                description: s.description,
                provider: { '@id': SITE + '/#org' },
                areaServed: [{ '@type': 'City', name: 'Chennai' }, { '@type': 'Country', name: 'India' }],
                ...(s.ready ? { url: SITE + s.path } : {}),
              },
            })),
          },
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: SITE + '/' },
            { '@type': 'ListItem', position: 2, name: 'Services', item: url },
          ],
        },
      ]
    : [
    {
      '@type': 'Service',
      '@id': url + '#service',
      name: p.label,
      serviceType: p.label,
      description: p.description,
      url,
      provider: { '@id': SITE + '/#org' },
      areaServed: [
        { '@type': 'City', name: 'Chennai' },
        { '@type': 'Country', name: 'India' },
      ],
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: SITE + '/' },
        { '@type': 'ListItem', position: 2, name: 'Services', item: SITE + '/services/' },
        { '@type': 'ListItem', position: 3, name: p.label, item: url },
      ],
    },
  ]
  const faq = FAQS[p.slug]
  if (faq) {
    graph.push({
      '@type': 'FAQPage',
      mainEntity: faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
    })
  }
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c')
}

/** Everything the prerender script needs: one entry per built page. */
export function render() {
  return PAGES.filter((p) => p.ready && VIEWS[p.slug]).map((p) => {
    const url = SITE + p.path
    const head = [
      `<title>${esc(p.title)}</title>`,
      `<meta name="description" content="${esc(p.description)}" />`,
      `<link rel="canonical" href="${url}" />`,
      `<meta property="og:title" content="${esc(p.title)}" />`,
      `<meta property="og:description" content="${esc(p.description)}" />`,
      `<meta property="og:url" content="${url}" />`,
      `<meta name="twitter:title" content="${esc(p.title)}" />`,
      `<meta name="twitter:description" content="${esc(p.description)}" />`,
      `<script type="application/ld+json">${jsonLd(p)}</script>`,
    ].join('\n    ')
    return { path: p.path, head, html: renderToString(<SubApp slug={p.slug} />) }
  })
}
