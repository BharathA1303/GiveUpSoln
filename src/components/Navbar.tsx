import { useEffect, useRef, useState } from 'react'
import type { MouseEvent } from 'react'
import { gsap, ScrollTrigger, useGSAP } from '../lib/gsap'
import { scroller } from '../lib/useSmoothScroll'

const links = [
  { label: 'What we Do', href: '/services/' },
  { label: 'Our Work', href: '/work/' },
  { label: "Who's Behind", href: '/team/' },
]

/**
 * Floating pill nav. Its theme follows `data-nav` on <html>
 * ("dark" over violet/black sections, "light" over the paper stage).
 */
/** Smooth-scroll nav. "What we Do" lands mid-way into the pinned hero,
 *  where the service carousel is in full view. */
export function go(e: MouseEvent<HTMLAnchorElement>) {
  const href = e.currentTarget.getAttribute('href') ?? ''
  if (!href.startsWith('#')) return
  e.preventDefault()
  scrollToHash(href)
}

/** Smooth-scroll to a homepage section by hash (also used when arriving from a sub-page). */
export function scrollToHash(href: string, duration = 1.6) {
  let target: number | HTMLElement | null = null
  if (href === '#what-we-do') {
    const st = ScrollTrigger.getById('hero')
    if (st) target = st.start + (st.end - st.start) * 0.42
  } else {
    target = document.querySelector<HTMLElement>(href)
  }
  if (target == null) return
  if (scroller.lenis) scroller.lenis.scrollTo(target, { duration })
  else if (typeof target === 'number') window.scrollTo({ top: target, behavior: 'smooth' })
  else target.scrollIntoView({ behavior: 'smooth' })
}

/** Sections the phone pill can name, in page order. */
const SPOTS = [
  { id: 'top', label: 'Home' },
  { id: 'manifesto', label: 'Our Promise' },
  { id: 'our-work', label: 'Our Work' },
  { id: 'lets-cook', label: 'Let’s Cook' },
  { id: 'whos-behind', label: 'Who’s Behind' },
]

export function Navbar() {
  const ref = useRef<HTMLElement>(null)
  const [open, setOpen] = useState(false)
  const [here, setHere] = useState(0)

  // track which section is under the pill ("you are here" label) — always on,
  // so it also works after resizing into phone width (rAF-throttled, cheap)
  useEffect(() => {
    let raf = 0
    const measure = () => {
      raf = 0
      const line = window.innerHeight * 0.35
      let idx = 0
      SPOTS.forEach((s, i) => {
        const el = document.getElementById(s.id)
        if (!el) return
        // pinned sections live inside a pin-spacer — measure the spacer
        const box = (el.parentElement?.classList.contains('pin-spacer') ? el.parentElement : el).getBoundingClientRect()
        if (box.top <= line) idx = i
      })
      setHere(idx)
    }
    const onScroll = () => (raf ||= requestAnimationFrame(measure))
    measure()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      cancelAnimationFrame(raf)
    }
  }, [])

  // phone menu: close on outside tap, Escape or scroll
  useEffect(() => {
    if (!open) return
    const close = () => setOpen(false)
    const onDown = (e: PointerEvent) => {
      if (!ref.current?.contains(e.target as Node)) close()
    }
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && close()
    const y0 = window.scrollY
    const onScroll = () => Math.abs(window.scrollY - y0) > 40 && close()
    document.addEventListener('pointerdown', onDown)
    document.addEventListener('keydown', onKey)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      document.removeEventListener('pointerdown', onDown)
      document.removeEventListener('keydown', onKey)
      window.removeEventListener('scroll', onScroll)
    }
  }, [open])

  const pick = (e: MouseEvent<HTMLAnchorElement>) => {
    setOpen(false)
    go(e)
  }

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
      className="pointer-events-none fixed inset-x-0 top-0 z-50 flex flex-col items-center pt-5 md:pt-7"
    >
      <nav
        aria-label="Primary"
        className="nav-pill pointer-events-auto flex items-center gap-0.5 rounded-full p-1.5 text-[13px] font-medium backdrop-blur-xl md:text-sm"
      >
        {/* phones: menu toggle (desktop/tablet never see it) */}
        <button
          type="button"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((o) => !o)}
          className="flex items-center gap-2.5 rounded-full py-2 pr-4 pl-3 outline-none focus-visible:ring-2 focus-visible:ring-white/60 sm:hidden"
        >
          <span className="burger relative block h-[10px] w-4" data-open={open}>
            <span className="absolute inset-x-0 top-0 h-[1.5px] rounded-full bg-current" />
            <span className="absolute inset-x-0 bottom-0 h-[1.5px] rounded-full bg-current" />
          </span>
          <span className="h-3.5 w-px bg-current opacity-25" />
          <span className="relative flex h-[18px] min-w-[96px] items-center overflow-hidden font-mono text-[11px] font-medium tracking-[0.16em] uppercase">
            <span key={open ? 'menu' : here} className="here-roll whitespace-nowrap">
              {open ? 'Close' : SPOTS[here].label}
            </span>
          </span>
        </button>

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
          className="nav-cta ml-1 hidden rounded-full px-4 py-2 transition-transform duration-300 hover:scale-[1.03] sm:block md:px-5"
        >
          Let&apos;s Cook
        </a>
      </nav>

      {/* phones: drop-down sheet */}
      <div
        id="mobile-menu"
        data-open={open}
        className="nav-sheet pointer-events-auto mt-2 w-[min(320px,calc(100vw-2rem))] overflow-hidden rounded-[22px] p-2 sm:hidden"
        aria-hidden={!open}
      >
        {links.map((l, i) => {
          const active = (l.href === '/work/' && SPOTS[here].id === 'our-work') || (l.href === '/team/' && SPOTS[here].id === 'whos-behind')
          return (
            <a
              key={l.href}
              href={l.href}
              onClick={pick}
              tabIndex={open ? 0 : -1}
              className="nav-sheet-item flex items-center justify-between rounded-2xl px-4 py-3.5 text-[17px] font-medium tracking-[-0.01em]"
              style={{ transitionDelay: open ? `${0.06 + i * 0.05}s` : '0s' }}
            >
              <span className="flex items-baseline gap-3">
                <span className="font-mono text-[10px] opacity-50">0{i + 1}</span>
                {l.label}
              </span>
              {active ? (
                <span className="font-mono text-[9px] tracking-[0.15em] text-[#ff5a36] uppercase">you’re here</span>
              ) : (
                <span className="opacity-40">→</span>
              )}
            </a>
          )
        })}

        {/* the one CTA */}
        <a
          href="#lets-cook"
          onClick={pick}
          tabIndex={open ? 0 : -1}
          className="nav-sheet-item nav-sheet-cta mt-1.5 flex items-center justify-between rounded-2xl px-4 py-4 text-white"
          style={{ transitionDelay: open ? '0.22s' : '0s' }}
        >
          <span>
            <span className="block text-[18px] font-semibold tracking-[-0.02em]">Let’s Cook</span>
            <span className="block text-[11px] text-white/75">Start a project · reply within 24h</span>
          </span>
          <span className="grid size-10 place-items-center rounded-full bg-white text-[16px] text-[#ff5a36]">→</span>
        </a>
      </div>
    </header>
  )
}
