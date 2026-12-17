import { useEffect, useRef } from 'react'
import { siPostgresql, siPython, siReact } from 'simple-icons'
import { gsap } from '../lib/gsap'
import { TechLogo } from './TechLogo'

/**
 * Hero card — "Product Studio". Glass card with a rotating 3D glass
 * cube framed by code brackets, tech stack tiles and a CTA.
 * This exact element later becomes the front card of the service ring.
 */
export function StudioCard() {
  const tiltRef = useRef<HTMLDivElement>(null)

  /* subtle pointer tilt + glare */
  useEffect(() => {
    const el = tiltRef.current
    if (!el || window.matchMedia('(hover: none)').matches) return
    const rx = gsap.quickTo(el, 'rotationX', { duration: 0.8, ease: 'power3.out' })
    const ry = gsap.quickTo(el, 'rotationY', { duration: 0.8, ease: 'power3.out' })
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect()
      const px = (e.clientX - r.left) / r.width
      const py = (e.clientY - r.top) / r.height
      rx((0.5 - py) * 8)
      ry((px - 0.5) * 10)
      el.style.setProperty('--mx', `${px * 100}%`)
      el.style.setProperty('--my', `${py * 100}%`)
      el.style.setProperty('--gx', `${(px - 0.5) * 60}deg`)
    }
    const leave = () => {
      rx(0)
      ry(0)
      el.style.setProperty('--mx', '70%')
      el.style.setProperty('--my', '10%')
    }
    el.addEventListener('pointermove', move)
    el.addEventListener('pointerleave', leave)
    return () => {
      el.removeEventListener('pointermove', move)
      el.removeEventListener('pointerleave', leave)
    }
  }, [])

  return (
    <div ref={tiltRef} className="relative h-full w-full" style={{ transformStyle: 'preserve-3d' }}>
      <div className="glass-card flex h-full w-full flex-col overflow-hidden rounded-[24px] p-[7%] text-white">
        <div className="holo-glare" />
        <div className="blob animate-drift top-[6%] left-[22%] h-[38%] w-[58%] bg-[#e9d5ff]/30" />

        {/* tagline chip */}
        <div className="relative z-10 flex justify-center">
          <span className="rounded-full border border-white/25 bg-white/10 px-3.5 py-1.5 text-[11px] font-semibold tracking-[0.02em] text-white/95 shadow-[inset_0_1px_0_rgb(255_255_255/0.25)]">
            Build <span className="mx-1 text-white/45">·</span> Ship <span className="mx-1 text-white/45">·</span> Scale
          </span>
        </div>

        {/* cube between brackets */}
        <div className="relative z-10 flex flex-1 items-center justify-center gap-[6%]">
          <Chevron className="bracket-l" dir="left" />
          <div className="cube-stage">
            <div className="cube-bob">
              <div className="cube">
                <span className="f1" />
                <span className="f2" />
                <span className="f3" />
                <span className="f4" />
                <span className="f5" />
                <span className="f6" />
                <span className="core" />
              </div>
            </div>
          </div>
          <Chevron className="bracket-r" dir="right" />
        </div>

        {/* copy */}
        <div className="relative z-10">
          <h3 className="text-[clamp(1.25rem,1.85vw,1.75rem)] leading-tight font-semibold tracking-[-0.03em]">
            Product Studio
          </h3>
          <p className="mt-1.5 max-w-[30ch] text-[clamp(10.5px,0.82vw,12.5px)] leading-[1.5] text-white/75">
            Turn your ideas into real, scalable products — from concept to deployment.
          </p>
        </div>

        {/* stack + CTA */}
        <div className="relative z-10 mt-[7%] flex items-center justify-between">
          <div className="flex gap-1.5">
            <TechLogo icon={siReact} color="#61DAFB" />
            <TechLogo icon={siPython} color="#FFD43B" />
            <TechLogo icon={siPostgresql} color="#9DB7F5" />
            <TechLogo text="aws" color="#FF9900" />
          </div>
          <a
            href="#lets-cook"
            aria-label="Start a project"
            className="grid size-9 place-items-center rounded-full bg-white text-ink shadow-[0_6px_20px_-6px_rgba(255,255,255,0.6)] transition-transform hover:scale-110"
          >
            <svg viewBox="0 0 16 16" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="M3 8h10M9 4l4 4-4 4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
        </div>
      </div>
    </div>
  )
}

function Chevron({ dir, className = '' }: { dir: 'left' | 'right'; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 48"
      className={`h-[clamp(30px,3vw,44px)] w-auto shrink-0 drop-shadow-[0_0_8px_rgba(216,180,254,0.9)] ${className}`}
      fill="none"
      stroke="white"
      strokeWidth="3.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={dir === 'left' ? 'M19 6 5 24l14 18' : 'M5 6l14 18L5 42'} />
    </svg>
  )
}
