import { useRef } from 'react'
import type { MouseEvent } from 'react'
import { gsap, ScrollTrigger, useGSAP } from '../lib/gsap'
import { scroller } from '../lib/useSmoothScroll'

const links = [
  { label: 'What we Do', href: '#what-we-do' },
  { label: 'Our Work', href: '#our-work' },
  { label: "Who's Behind", href: '#whos-behind' },
]

/**
 * Floating pill nav. Its theme follows `data-nav` on <html>
 * ("dark" over violet/black sections, "light" over the paper stage).
 */
/** Smooth-scroll nav. "What we Do" lands mid-way into the pinned hero,
 *  where the service carousel is in full view. */
function go(e: MouseEvent<HTMLAnchorElement>) {
  const href = e.currentTarget.getAttribute('href') ?? ''
  if (!href.startsWith('#')) return
  e.preventDefault()
  let target: number | HTMLElement | null = null
  if (href === '#what-we-do') {
    const st = ScrollTrigger.getById('hero')
    if (st) target = st.start + (st.end - st.start) * 0.42
  } else {
    target = document.querySelector<HTMLElement>(href)
  }
  if (target == null) return
  if (scroller.lenis) scroller.lenis.scrollTo(target, { duration: 1.6 })
  else if (typeof target === 'number') window.scrollTo({ top: target, behavior: 'smooth' })
  else target.scrollIntoView({ behavior: 'smooth' })
}

export function Navbar() {
  const ref = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      gsap.from(ref.current, {
        y: -24,
        autoAlpha: 0,
        duration: 1.1,
        ease: 'expo.out',
        delay: 0.15,
      })
    },
    { scope: ref },
  )

  return (
    <header
      ref={ref}
      className="pointer-events-none fixed inset-x-0 top-0 z-50 flex justify-center pt-5 md:pt-7"
    >
      <nav
        aria-label="Primary"
        className="nav-pill pointer-events-auto flex items-center gap-0.5 rounded-full p-1.5 text-[13px] font-medium backdrop-blur-xl md:text-sm"
      >
        {links.map((l) => (
          <a
            key={l.href}
            href={l.href}
            onClick={go}
            className="hidden rounded-full px-4 py-2 opacity-90 transition-opacity hover:opacity-100 sm:block"
          >
            {l.label}
          </a>
        ))}
        <a
          href="#lets-cook"
          onClick={go}
          className="nav-cta ml-1 rounded-full px-4 py-2 transition-transform duration-300 hover:scale-[1.03] md:px-5"
        >
          Let&apos;s Cook
        </a>
      </nav>
    </header>
  )
}
