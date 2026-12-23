import '@fontsource/anton/latin-400.css'
import '@fontsource/instrument-serif/latin-400-italic.css'
import { useRef, type MouseEvent, type ReactNode } from 'react'
import { gsap, ScrollTrigger, useGSAP } from '../../lib/gsap'
import { setNavTheme } from '../../lib/navTheme'
import { scroller } from '../../lib/useSmoothScroll'

const anton = "font-['Anton'] uppercase"
const serif = "font-['Instrument_Serif'] italic normal-case"
const EMAIL = 'devbharath2513@gmail.com'
const PHONE = '+91 99620 60337'
export const UPDATED = '23 December 2026'

const TLDR = [
  { k: 'No cookies', v: 'Not one. Nothing to accept.', c: '#c4ff5a' },
  { k: 'No trackers', v: 'No analytics, no ad pixels.', c: '#ff4fa3' },
  { k: 'Never sold', v: 'Your details are not a product.', c: '#fde047' },
  { k: 'Delete anytime', v: 'One email and it’s gone.', c: '#5eead4' },
]

const mail = <a href={`mailto:${EMAIL}`} className="font-semibold underline decoration-[#6d28d9] decoration-2 underline-offset-4">{EMAIL}</a>

const SECTIONS: { id: string; t: string; body: ReactNode }[] = [
  {
    id: 'who', t: 'Who we are',
    body: (
      <>
        <p>GiveUp Solutions is a software development and business growth intelligence company based in Chennai, Tamil Nadu, India. When this page says “we”, “us” or “the crew”, it means us. We decide how the information described here is used, so under India’s Digital Personal Data Protection Act, 2023 (DPDP Act) we are the “Data Fiduciary”.</p>
        <p>Questions about anything on this page: {mail} or {PHONE}.</p>
      </>
    ),
  },
  {
    id: 'collect', t: 'What we collect',
    body: (
      <>
        <p><b>When you send a brief through “Let’s Cook”:</b> your name, email address, WhatsApp number (optional), the services you picked, your budget and timeline, your project idea, and the brief ID we generate for it.</p>
        <p><b>When you email, call or WhatsApp us:</b> whatever you choose to send — usually your name, contact details and what you want built.</p>
        <p><b>Automatically, when you visit:</b> like every website, our hosting provider (Netlify) keeps short-lived technical logs — IP address, browser type, the page requested and the time — to deliver the site and keep it secure. We don’t use these logs to identify you or build a profile.</p>
        <p>That’s it. We don’t ask for anything we don’t need to reply to you and quote for your project.</p>
      </>
    ),
  },
  {
    id: 'why', t: 'Why we use it',
    body: (
      <>
        <ul>
          <li>To reply to your enquiry and talk through your idea.</li>
          <li>To prepare a proposal or quote.</li>
          <li>If you become a client: to build, deliver and support your project, and to send invoices.</li>
          <li>To meet legal, tax and accounting obligations.</li>
        </ul>
        <p>We use your details because you gave them to us for these purposes (your consent), or because we need them to do the work you asked for. We will never send you marketing you didn’t ask for.</p>
      </>
    ),
  },
  {
    id: 'share', t: 'Who we share it with',
    body: (
      <>
        <p><b>We never sell, rent or trade your personal data.</b> We only use a few services that help us run the site and talk to you:</p>
        <ul>
          <li><b>Netlify</b> — hosts this website and receives the “Let’s Cook” form.</li>
          <li><b>Google (Gmail)</b> — where your brief lands in our inbox, and where we reply from.</li>
          <li><b>WhatsApp (Meta)</b> — only if you choose to message us there.</li>
        </ul>
        <p>These providers handle data on our behalf under their own security and privacy terms, and some of them may process it outside India. Beyond that, we would only disclose your data if the law requires us to.</p>
      </>
    ),
  },
  {
    id: 'cookies', t: 'Cookies & tracking',
    body: (
      <>
        <p>This site uses <b>no cookies</b> and <b>no tracking</b>: no Google Analytics, no Meta Pixel, no ad networks, no heatmaps. Even our fonts are served from our own site, so your browser doesn’t call third parties just to show you text. That’s why there’s no cookie banner — there’s nothing to agree to.</p>
        <p>Some links take you elsewhere — our live project sites, Instagram, WhatsApp, LinkedIn and GitHub. Once you leave this site, that site’s own privacy policy applies.</p>
      </>
    ),
  },
  {
    id: 'keep', t: 'How long we keep it',
    body: (
      <ul>
        <li><b>Enquiries that don’t turn into a project:</b> deleted within 12 months.</li>
        <li><b>Client project records:</b> kept while we work together, and afterwards only as long as Indian tax and accounting law requires.</li>
        <li><b>Hosting logs:</b> kept by Netlify for a short period, then deleted automatically.</li>
      </ul>
    ),
  },
  {
    id: 'security', t: 'Keeping it safe',
    body: (
      <p>The whole site runs over HTTPS, so what you type into the form is encrypted on its way to us. Only the three people in the crew can see your brief, and we use strong passwords and two-factor login on the accounts that hold it. No system on the internet is 100% secure — but if something ever went wrong, we would tell you and the authorities as the law requires.</p>
    ),
  },
  {
    id: 'rights', t: 'Your rights',
    body: (
      <>
        <p>Under the DPDP Act you can ask us to:</p>
        <ul>
          <li>tell you what personal data we hold about you and how we’ve used it;</li>
          <li>correct or update it;</li>
          <li>delete it;</li>
          <li>stop using it, by withdrawing your consent at any time;</li>
          <li>let someone you nominate exercise these rights for you.</li>
        </ul>
        <p>Just email {mail}. We’ll reply within 7 days and finish within 30. If you’re not happy with how we handled it, you can complain to the Data Protection Board of India.</p>
      </>
    ),
  },
  {
    id: 'kids', t: 'Children',
    body: <p>This site is for businesses and adults. We don’t knowingly collect data from anyone under 18. If you think a child has sent us their details, tell us and we’ll delete them.</p>,
  },
  {
    id: 'changes', t: 'Changes to this page',
    body: <p>If we change how we handle your data, we’ll update this page and the date at the top. If a change is significant and we have your email because of an ongoing conversation or project, we’ll tell you directly.</p>,
  },
  {
    id: 'contact', t: 'Contact & grievances',
    body: (
      <>
        <p>For any privacy question, request or complaint, contact our grievance officer:</p>
        <p className="!mt-4 rounded-[18px] border-2 border-ink bg-white p-5 shadow-[6px_6px_0_#0b0b10]">
          <b>Bharath A</b>, Founder — GiveUp Solutions<br />
          Chennai, Tamil Nadu, India<br />
          Email: {mail}<br />
          Phone / WhatsApp: {PHONE}
        </p>
      </>
    ),
  },
]

function jump(e: MouseEvent<HTMLAnchorElement>) {
  const id = e.currentTarget.getAttribute('href')?.slice(1)
  const el = id ? document.getElementById(id) : null
  if (!el) return
  e.preventDefault()
  if (scroller.lenis) scroller.lenis.scrollTo(el, { duration: 1.2, offset: -110 })
  else el.scrollIntoView({ behavior: 'smooth' })
}

export function PrivacyPage({ footer }: { footer: ReactNode }) {
  const root = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const q = gsap.utils.selector(root)
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      setNavTheme('light')

      const tl = gsap.timeline({ defaults: { ease: 'expo.out' }, delay: 0.15 })
      tl.set(q('[data-hero]'), { visibility: 'visible' })
        .from(q('[data-hl] > span > span'), { yPercent: 110, duration: 1.1, stagger: 0.1 }, 0)
        .from(q('[data-hero-copy] > *'), { y: 20, autoAlpha: 0, duration: 0.9, stagger: 0.08 }, 0.4)
        .from(q('[data-tldr]'), { y: 40, rotation: () => gsap.utils.random(-12, 12), scale: 0.8, autoAlpha: 0, duration: 0.9, ease: 'back.out(1.8)', stagger: 0.1 }, 0.6)
      if (reduce) tl.progress(1)

      /* reading progress */
      gsap.fromTo(q('[data-progress]'), { scaleX: 0 }, { scaleX: 1, ease: 'none', scrollTrigger: { trigger: q('[data-body]')[0], start: 'top 60%', end: 'bottom bottom', scrub: true } })

      /* active section in the side index + highlighter on each heading */
      const links = q('[data-toc]') as HTMLAnchorElement[]
      ;(q('[data-sec]') as HTMLElement[]).forEach((sec, i) => {
        ScrollTrigger.create({
          trigger: sec, start: 'top 45%', end: 'bottom 45%',
          onToggle: (s) => s.isActive && links.forEach((l, k) => l.toggleAttribute('data-on', k === i)),
        })
        const mark = sec.querySelector('.tm-mark')
        if (mark) ScrollTrigger.create({ trigger: sec, start: 'top 80%', once: true, onEnter: () => mark.classList.add('is-on') })
        if (!reduce) gsap.from(sec, { y: 40, autoAlpha: 0, duration: 1, ease: 'expo.out', scrollTrigger: { trigger: sec, start: 'top 88%', once: true } })
      })

      ScrollTrigger.sort()
      ScrollTrigger.refresh()
    },
    { scope: root },
  )

  return (
    <div ref={root}>
      <div data-progress aria-hidden="true" className="fixed inset-x-0 top-0 z-[60] h-1 origin-left bg-[#6d28d9]" />
      <main className="overflow-x-clip bg-paper text-ink">
        {/* ============================== HERO */}
        <section data-theme="light" className="relative px-[5%] pt-32 pb-14 md:pt-40 md:pb-20">
          <div className="mx-auto max-w-[1300px]">
            <p data-hero data-hero-copy className="font-mono text-[11px] tracking-[0.2em] text-ink/55 uppercase">
              <span>Privacy policy · last updated {UPDATED}</span>
            </p>
            <h1 data-hero data-hl className={`${anton} mt-5 text-[clamp(3.2rem,12vw,9.5rem)] leading-[0.9]`}>
              <span className="block overflow-hidden pb-[0.04em]"><span className="block">Your data.</span></span>
              <span className="block overflow-hidden pb-[0.08em]"><span className={`${serif} block text-[#6d28d9]`}>not our business model.</span></span>
            </h1>
            <div data-hero data-hero-copy className="mt-7 max-w-[60ch]">
              <p className="text-[17px] leading-relaxed text-ink/70 md:text-[19px]">
                This is the plain-English version of how GiveUp Solutions handles your information. Short version: we only collect what you send us, we use it to reply and build your thing, and we never sell it.
              </p>
            </div>

            <ul data-hero className="mt-12 grid grid-cols-2 gap-3 md:mt-16 md:grid-cols-4 md:gap-5">
              {TLDR.map((t, k) => (
                <li key={t.k} data-tldr className="rounded-[22px] border-2 border-ink p-4 shadow-[5px_5px_0_#0b0b10] md:p-6" style={{ background: t.c, rotate: `${[-2, 1.5, -1, 2][k]}deg` }}>
                  <p className={`${anton} text-[clamp(1.5rem,5.4vw,2.4rem)] leading-[0.95]`}>{t.k}</p>
                  <p className="mt-2 text-[13px] leading-snug text-ink/75 md:text-[14px]">{t.v}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ============================== BODY */}
        <section data-theme="light" className="relative border-t-2 border-ink px-[5%] py-14 md:py-20">
          <div data-body className="mx-auto grid max-w-[1300px] gap-10 lg:grid-cols-[260px_1fr] lg:gap-[6vw]">
            <nav aria-label="On this page" className="hidden lg:block">
              <div className="sticky top-28">
                <p className="font-mono text-[10.5px] tracking-[0.2em] text-ink/50 uppercase">On this page</p>
                <ol className="mt-4 flex flex-col">
                  {SECTIONS.map((s, i) => (
                    <li key={s.id}>
                      <a href={`#${s.id}`} onClick={jump} data-toc className="pv-toc flex items-baseline gap-3 border-l-2 border-ink/10 py-2 pl-4 text-[14.5px] text-ink/55 transition-colors hover:text-ink">
                        <span className="font-mono text-[10.5px]">{String(i + 1).padStart(2, '0')}</span>
                        {s.t}
                      </a>
                    </li>
                  ))}
                </ol>
              </div>
            </nav>

            <div className="min-w-0 max-w-[760px]">
              {SECTIONS.map((s, i) => (
                <article key={s.id} id={s.id} data-sec className="scroll-mt-28 border-b border-ink/15 py-10 first:pt-0 last:border-b-0 md:py-12">
                  <p className="font-mono text-[11px] font-bold tracking-[0.2em] text-[#6d28d9] uppercase">{String(i + 1).padStart(2, '0')} / {String(SECTIONS.length).padStart(2, '0')}</p>
                  <h2 className={`${anton} mt-2 text-[clamp(2rem,7vw,3.4rem)] leading-[0.95]`} style={{ ['--mk' as string]: '#c4ff5a' }}>
                    <span className="tm-mark">{s.t}</span>
                  </h2>
                  <div className="pv-prose mt-5 text-[16px] leading-[1.75] text-ink/80 md:text-[17px]">{s.body}</div>
                </article>
              ))}
              <p className="mt-6 font-mono text-[11px] tracking-[0.16em] text-ink/45 uppercase">Last updated {UPDATED} · GiveUp Solutions, Chennai</p>
            </div>
          </div>
        </section>
      </main>
      {footer}
    </div>
  )
}
