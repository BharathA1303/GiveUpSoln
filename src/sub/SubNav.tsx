import { Mark } from '../components/Mark'
import { useEffect, useRef, useState } from 'react'
import { gsap, useGSAP } from '../lib/gsap'

const LINKS = [
  { id: 'services', href: '/services/', label: 'What we Do' },
  { id: 'work', href: '/work/', label: 'Our Work' },
  { id: 'team', href: '/team/', label: "Who's Behind" },
]

/**
 * Floating pill nav for sub-pages. Same links and labels as the homepage nav;
 * on phones it becomes the same burger + drop-down sheet the homepage uses.
 */
export function SubNav({ active, here = 'Menu' }: { active?: string; here?: string }) {
  const ref = useRef<HTMLElement>(null)
  const [open, setOpen] = useState(false)

  useGSAP(() => {
    gsap.from(ref.current, { y: -24, autoAlpha: 0, duration: 1.1, ease: 'expo.out', delay: 0.1 })
  })

  // close on outside tap, Escape or scroll
  useEffect(() => {
    if (!open) return
    const close = () => setOpen(false)
    const onDown = (e: PointerEvent) => { if (!ref.current?.contains(e.target as Node)) close() }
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

  return (
    <header ref={ref} className="pointer-events-none fixed inset-x-0 top-0 z-50 flex flex-col items-center pt-4 md:pt-6">
      <nav
        aria-label="Primary"
        className="nav-pill pointer-events-auto flex items-center gap-0.5 rounded-full p-1.5 text-[13px] font-medium backdrop-blur-xl md:text-sm"
      >
        <a href="/" aria-label="GiveUp Solutions home" className="group flex items-center gap-2 rounded-full py-1 pr-2 pl-2 sm:pr-3">
          <Mark className="h-[26px] transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:-translate-y-0.5 group-hover:rotate-[-6deg]" />
          <span className="hidden font-semibold tracking-[-0.02em] lg:inline">GiveUp</span>
        </a>
        <span className="mx-1 h-4 w-px bg-current opacity-20" />

        {/* phones: menu toggle, same as the homepage */}
        <button
          type="button"
          aria-expanded={open}
          aria-controls="sub-menu"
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
            <span key={open ? 'menu' : 'here'} className="here-roll whitespace-nowrap">{open ? 'Close' : here}</span>
          </span>
        </button>

        {LINKS.map((l) => (
          <a
            key={l.id}
            href={l.href}
            aria-current={active === l.id ? 'page' : undefined}
            className={`relative hidden rounded-full px-4 py-2 transition-opacity hover:opacity-100 sm:block ${active === l.id ? 'opacity-100' : 'opacity-80'}`}
          >
            {l.label}
            {active === l.id && <span className="absolute bottom-1 left-1/2 size-1 -translate-x-1/2 rounded-full bg-current" />}
          </a>
        ))}
        <a
          href="/lets-cook/"
          className="nav-cta ml-1 hidden rounded-full px-4 py-2 whitespace-nowrap transition-transform duration-300 hover:scale-[1.03] sm:block md:px-5"
        >
          Let&apos;s Cook
        </a>
      </nav>

      {/* phones: drop-down sheet */}
      <div
        id="sub-menu"
        data-open={open}
        aria-hidden={!open}
        className="nav-sheet pointer-events-auto mt-2 w-[min(320px,calc(100vw-2rem))] overflow-hidden rounded-[22px] p-2 sm:hidden"
      >
        {LINKS.map((l, i) => (
          <a
            key={l.id}
            href={l.href}
            tabIndex={open ? 0 : -1}
            onClick={() => setOpen(false)}
            className="nav-sheet-item flex items-center justify-between rounded-2xl px-4 py-3.5 text-[17px] font-medium tracking-[-0.01em]"
            style={{ transitionDelay: open ? `${0.06 + i * 0.05}s` : '0s' }}
          >
            <span className="flex items-baseline gap-3">
              <span className="font-mono text-[10px] opacity-50">0{i + 1}</span>
              {l.label}
            </span>
            {active === l.id ? (
              <span className="font-mono text-[9px] tracking-[0.15em] text-[#ff5a36] uppercase">you’re here</span>
            ) : (
              <span className="opacity-40">→</span>
            )}
          </a>
        ))}
        <a
          href="/lets-cook/"
          tabIndex={open ? 0 : -1}
          onClick={() => setOpen(false)}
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
