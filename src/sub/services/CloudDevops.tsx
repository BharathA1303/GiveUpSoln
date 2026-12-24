import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { siGooglecloud, siDocker, siKubernetes, siGithubactions, siTerraform, siNginx, siGrafana, siPrometheus, siCloudflare, siLinux, siDigitalocean, siNetlify, siVercel, siSentry, siRedis, siPostgresql } from 'simple-icons'
import { gsap, useGSAP } from '../../lib/gsap'
import { Chars, Line, Marquee } from '../kit'
import { anton, baseMotion, CtaSection, Crumb, FaqSection, HeroButtons, PROJECTS, ProofGrid, Tag, TechTile, useLive, type QA, type Tech } from './svc'

const BG = '#07090d'
const CYAN = '#5eead4'
const GREEN = '#4ade80'
const PANEL = '#0e1219'

/* ------------------------------------------------------------------ content */

const RACK = [
  { t: 'Cloud setup', d: 'AWS or Google Cloud accounts, networks and servers set up properly from day one, in accounts you own.', tag: 'AWS · GCP' },
  { t: 'CI/CD pipelines', d: 'Every push is built, tested and deployed automatically. No more “it works on my laptop”.', tag: 'GitHub Actions' },
  { t: 'Docker & containers', d: 'Your app packed into containers, so it runs the same everywhere and scales when traffic jumps.', tag: 'Docker · K8s' },
  { t: 'Monitoring & alerts', d: 'Dashboards for speed, errors and uptime, with alerts that reach us before your users notice.', tag: 'Grafana · Sentry' },
  { t: 'Backups & recovery', d: 'Automatic, tested backups of your data, and a clear plan to get back online fast if anything breaks.', tag: 'Daily · tested' },
  { t: 'Security & cost tuning', d: 'Locked-down access, HTTPS everywhere, and a cloud bill trimmed of servers you do not need.', tag: 'Less spend' },
]

const PIPE = [
  { t: 'Commit', d: 'You (or we) push code.' },
  { t: 'Build', d: 'App and container image built.' },
  { t: 'Test', d: 'Automatic tests must pass.' },
  { t: 'Deploy', d: 'Rolled out with zero downtime.' },
  { t: 'Watch', d: 'Errors and speed tracked live.' },
]

const RUNBOOK = [
  { k: 'audit', t: 'Look under the hood', d: 'We review your current hosting, code, costs and risks, and write down what matters most.' },
  { k: 'plan', t: 'Pick the right setup', d: 'Simple when simple works, serious when you need it. A clear plan with costs before we touch anything.' },
  { k: 'build', t: 'Set up or migrate', d: 'New infrastructure built, or your app moved over carefully with backups and a rollback plan.' },
  { k: 'automate', t: 'Automate the boring bits', d: 'Pipelines, backups and alerts run on their own, so releases stop being scary.' },
  { k: 'watch', t: 'Watch and tune', d: 'We keep an eye on uptime, speed and the bill, and improve things month by month.' },
]

const ROW_A: Tech[] = [
  { text: 'aws', name: 'AWS', color: '#FF9900' },
  { icon: siGooglecloud, name: 'Google Cloud', color: '#4285F4' },
  { icon: siDigitalocean, name: 'DigitalOcean', color: '#0080FF' },
  { icon: siDocker, name: 'Docker', color: '#2496ED' },
  { icon: siKubernetes, name: 'Kubernetes', color: '#326CE5' },
  { icon: siGithubactions, name: 'GitHub Actions', color: '#2088FF' },
  { icon: siTerraform, name: 'Terraform', color: '#844FBA' },
  { icon: siLinux, name: 'Linux', color: '#FCC624' },
]
const ROW_B: Tech[] = [
  { icon: siNginx, name: 'Nginx', color: '#009639' },
  { icon: siCloudflare, name: 'Cloudflare', color: '#F38020' },
  { icon: siGrafana, name: 'Grafana', color: '#F46800' },
  { icon: siPrometheus, name: 'Prometheus', color: '#E6522C' },
  { icon: siSentry, name: 'Sentry', color: '#ffffff' },
  { icon: siPostgresql, name: 'PostgreSQL', color: '#4169E1' },
  { icon: siRedis, name: 'Redis', color: '#FF4438' },
  { icon: siNetlify, name: 'Netlify', color: '#32E6E2' },
  { icon: siVercel, name: 'Vercel', color: '#ffffff' },
]

export const FAQ: QA[] = [
  { q: 'AWS, Google Cloud or something simpler?', a: 'Whatever fits your product and budget. Many apps run perfectly on simpler platforms like Netlify, Vercel or DigitalOcean. When you need more control or scale, we set up AWS or Google Cloud properly.' },
  { q: 'Can you move my existing app to a new server or cloud?', a: 'Yes. We plan the move, take full backups, test everything on the new setup first and switch over at a quiet time, with a rollback plan ready.' },
  { q: 'Will my site go down during the move?', a: 'We aim for zero or near-zero downtime. Most switches take minutes, and we schedule them for low-traffic hours and tell you in advance.' },
  { q: 'Can you reduce our cloud bill?', a: 'Often, yes. We find idle servers, oversized machines and forgotten services, and right-size what is left, without slowing the app down.' },
  { q: 'Who owns the cloud accounts?', a: 'You do. Everything is set up in accounts in your name, and we get access only for the work. You can take it back any time.' },
  { q: 'What happens if something breaks at night?', a: 'Monitoring and alerts reach us and you straight away, and backups plus a written recovery plan mean we know exactly how to get back online. Response times are agreed upfront.' },
]

/* ------------------------------------------------------------------ hero terminal */

const LINES = [
  { t: 'cmd', s: 'git push origin main' },
  { t: 'ok', s: 'build      passed', m: '14s' },
  { t: 'ok', s: 'tests      48 passed', m: '31s' },
  { t: 'ok', s: 'image      pushed', m: '9s' },
  { t: 'ok', s: 'deploy     zero downtime', m: '22s' },
  { t: 'live', s: 'Live → https://yourapp.in' },
]

function Terminal() {
  const ref = useRef<HTMLDivElement>(null)
  const live = useLive(ref)
  const [n, setN] = useState(LINES.length)
  const [typed, setTyped] = useState(LINES[0].s.length)

  useEffect(() => {
    if (!live) return
    let t: number
    let k = 0
    let c = 0
    const run = () => {
      if (k === 0) {
        setN(1)
        if (c <= LINES[0].s.length) { setTyped(c++); t = window.setTimeout(run, 55); return }
        k = 1
        t = window.setTimeout(run, 500)
        return
      }
      if (k < LINES.length) { setN(++k); t = window.setTimeout(run, k === LINES.length ? 3600 : 650); return }
      k = 0; c = 0
      t = window.setTimeout(run, 300)
    }
    run()
    return () => window.clearTimeout(t)
  }, [live])

  return (
    <div ref={ref} className="relative mx-auto w-full max-w-[560px]">
      <div data-term className="overflow-hidden rounded-[20px] border border-white/10 shadow-[0_50px_120px_-40px_rgb(94_234_212/0.35)]" style={{ background: PANEL }}>
        <div className="flex items-center gap-2 border-b border-white/8 px-5 py-3.5">
          <i className="size-2.5 rounded-full bg-[#ff5f57]" /><i className="size-2.5 rounded-full bg-[#febc2e]" /><i className="size-2.5 rounded-full bg-[#28c840]" />
          <span className="ml-3 font-mono text-[12px] text-white/45">deploy — friday 6:42 PM</span>
        </div>
        <div className="min-h-[260px] space-y-2.5 p-5 font-mono text-[13px] md:min-h-[290px] md:p-6 md:text-[14px]">
          {LINES.slice(0, n).map((l, k) =>
            l.t === 'cmd' ? (
              <p key={k} className="text-white"><span style={{ color: CYAN }}>~/app $</span> {l.s.slice(0, n === 1 ? typed : l.s.length)}{n === 1 && <span className="sp-caret ml-0.5 inline-block h-4 w-2 translate-y-0.5" style={{ background: CYAN }} />}</p>
            ) : l.t === 'ok' ? (
              <p key={k} className="cd-in flex items-center gap-3 text-white/75">
                <span style={{ color: GREEN }}>✓</span><span className="flex-1 whitespace-pre">{l.s}</span><span className="text-white/35">{l.m}</span>
              </p>
            ) : (
              <p key={k} className="cd-in mt-4 flex items-center gap-2.5 rounded-xl px-4 py-3 font-semibold text-ink" style={{ background: CYAN }}>
                <span className="relative flex size-2.5"><span className="sp-ping absolute inset-0 rounded-full bg-ink" /><span className="relative size-2.5 rounded-full bg-ink" /></span>
                {l.s}
              </p>
            ),
          )}
        </div>
        <div className="border-t border-white/8 px-5 py-4">
          <div className="flex items-center justify-between font-mono text-[11px] text-white/45"><span>uptime · last 30 days</span><span style={{ color: GREEN }}>all green</span></div>
          <div className="mt-2.5 flex gap-[3px]">
            {Array.from({ length: 30 }, (_, k) => <i key={k} className="h-6 flex-1 rounded-[2px]" style={{ background: k === 17 ? '#fbbf24' : GREEN, opacity: k === 17 ? 0.9 : 0.75 }} />)}
          </div>
        </div>
      </div>
      <span data-sticker className="absolute -top-5 -right-2 md:-right-8">
        <span className="sp-bob block rounded-2xl bg-white px-3.5 py-2 text-[12px] font-bold text-ink shadow-xl md:text-[13px]" style={{ ['--r' as string]: '6deg' } as CSSProperties}>Rollback in 1 click</span>
      </span>
    </div>
  )
}

/* ------------------------------------------------------------------ page */

export function CloudDevops({ footer }: { footer: ReactNode }) {
  const root = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const q = gsap.utils.selector(root)
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      baseMotion(q, 'dark')

      const tl = gsap.timeline({ defaults: { ease: 'expo.out' }, delay: 0.1 })
      tl.set(q('[data-hero]'), { visibility: 'visible' })
        .from(q('[data-hero-crumb]'), { y: 14, autoAlpha: 0, duration: 0.8 })
        .from(q('[data-hero-h1] [data-ch]'), { yPercent: 115, duration: 1, stagger: 0.025 }, 0.15)
        .from(q('[data-hero-copy] > *'), { y: 24, autoAlpha: 0, duration: 1, stagger: 0.08 }, 0.75)
        .from(q('[data-term]'), { y: 60, scale: 0.95, autoAlpha: 0, duration: 1.4 }, 0.4)
        .from(q('[data-sticker]'), { scale: 0, autoAlpha: 0, duration: 0.8, ease: 'back.out(2.4)' }, 1.3)

      if (!reduce) {
        /* rack units slide in like servers into a cabinet */
        gsap.from(q('[data-unit]'), { xPercent: 8, autoAlpha: 0, duration: 0.9, ease: 'expo.out', stagger: 0.08, scrollTrigger: { trigger: q('[data-sec=rack] [data-rack]')[0], start: 'top 78%', once: true } })

        /* pipeline: line fills and stages light up as you scroll */
        const pipe = q('[data-sec=pipe]')[0]
        const stages = q('[data-stage]') as HTMLElement[]
        gsap.timeline({ scrollTrigger: { trigger: pipe, start: 'top 60%', end: 'bottom 70%', scrub: 0.6, onUpdate: (s) => stages.forEach((el, k) => el.classList.toggle('is-on', s.progress >= k / (stages.length - 1) - 0.02)) } })
          .fromTo(q('[data-fill]'), { scaleX: 0, scaleY: 0 }, { scaleX: 1, scaleY: 1, ease: 'none' })

        /* status grid squares fade in */
        gsap.from(q('[data-sq]'), { autoAlpha: 0, scale: 0.4, duration: 0.4, ease: 'power2.out', stagger: { each: 0.006, from: 'start' }, scrollTrigger: { trigger: q('[data-sec=status]')[0], start: 'top 70%', once: true } })
      } else {
        q('[data-stage]').forEach((el) => el.classList.add('is-on'))
      }
    },
    { scope: root },
  )

  return (
    <div ref={root}>
      <main>
        {/* ============================== HERO */}
        <section data-sec="hero" data-theme="dark" className="relative overflow-hidden text-white" style={{ background: BG }}>
          <div className="pointer-events-none absolute inset-0">
            <div className="sp-grid-bg absolute inset-0" />
            <div className="absolute -top-[25%] right-[-10%] size-[60vmax] rounded-full bg-[radial-gradient(closest-side,rgb(94_234_212/0.16),transparent)]" />
          </div>
          <div className="relative grid min-h-svh items-center gap-16 px-[5%] pt-28 pb-24 md:pt-32 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12">
            <div>
              <div data-hero data-hero-crumb className="invisible"><Crumb label="Cloud & DevOps" color={CYAN} /></div>
              <h1 data-hero data-hero-h1 className={`${anton} invisible mt-6 text-[clamp(3.8rem,17vw,6.6rem)] leading-[0.9] md:text-[clamp(5rem,8.4vw,10rem)]`}>
                <span className="block overflow-hidden pt-[0.05em]"><Chars text="Deploy Friday." /></span>
                <span className="block overflow-hidden pt-[0.05em]" style={{ color: CYAN }}><Chars text="Sleep anyway." /></span>
              </h1>
              <div data-hero data-hero-copy className="invisible mt-7 max-w-[560px]">
                <p className="text-[clamp(1.02rem,1.25vw,1.2rem)] leading-relaxed text-white/70">
                  We set up and run <strong className="font-semibold text-white">cloud and DevOps in Chennai</strong>: AWS and Google Cloud, CI/CD pipelines, Docker, monitoring and backups. Your product stays fast and online while you grow, and releases stop being scary.
                </p>
                <HeroButtons label="Fix my setup" accent={CYAN} ink="#0b0b10" secondary={{ label: 'See the pipeline', href: '#pipeline' }} onDark />
                <ul className="mt-9 flex flex-wrap gap-x-6 gap-y-2 font-mono text-[11px] tracking-[0.14em] text-white/45 uppercase">
                  <li>Zero-downtime deploys</li><li>Tested backups</li><li>Accounts in your name</li>
                </ul>
              </div>
            </div>
            <div data-hero className="invisible">
              <Terminal />
            </div>
          </div>
        </section>

        {/* ============================== RACK */}
        <section data-sec="rack" data-theme="dark" className="relative overflow-hidden px-[5%] py-24 text-white md:py-32" style={{ background: '#0b0e14' }}>
          <div className="mx-auto grid max-w-[1400px] gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <div className="lg:sticky lg:top-28 lg:self-start">
              <Tag n="01" color={CYAN}>What we run</Tag>
              <h2 data-title className={`${anton} mt-4 text-[clamp(3rem,7.5vw,6.4rem)] leading-[0.9]`}>
                <Line>The stuff behind</Line>
                <Line><span style={{ color: CYAN }}>the stuff.</span></Line>
              </h2>
              <p data-rv className="mt-6 max-w-[420px] text-[17px] leading-relaxed text-white/60">
                Users only see your app. We take care of everything underneath it, so it stays quick, safe and online.
              </p>
            </div>
            <div data-rack className="rounded-[22px] border border-white/10 bg-[#05070a] p-3 md:p-4">
              {RACK.map((r, k) => (
                <div key={r.t} data-unit className="group relative mb-2.5 grid grid-cols-[auto_1fr] gap-4 rounded-[14px] border border-white/8 bg-[linear-gradient(180deg,#151b25,#10151d)] p-4 last:mb-0 md:grid-cols-[auto_1fr_auto] md:items-center md:gap-6 md:p-5">
                  <div className="flex items-center gap-2 self-start md:self-center">
                    <span className="size-1.5 rounded-full bg-white/20" />
                    <span className="cd-led size-2.5 rounded-full" style={{ background: GREEN, animationDelay: `${k * 0.37}s` }} />
                    <span className="cd-led size-2.5 rounded-full" style={{ background: CYAN, animationDelay: `${k * 0.53 + 0.2}s`, animationDuration: '1.7s' }} />
                  </div>
                  <div>
                    <div className="flex flex-wrap items-baseline gap-x-3">
                      <span className="font-mono text-[11px] text-white/35">U{String(k + 1).padStart(2, '0')}</span>
                      <h3 className="text-[clamp(1.2rem,2vw,1.55rem)] font-semibold tracking-[-0.02em]">{r.t}</h3>
                    </div>
                    <p className="mt-1.5 max-w-[520px] text-[15px] leading-relaxed text-white/60">{r.d}</p>
                  </div>
                  <span className="col-start-2 w-fit rounded-full border border-white/12 px-3 py-1 font-mono text-[11px] text-white/60 transition-colors group-hover:border-[#5eead4]/60 group-hover:text-[#5eead4] md:col-start-auto">
                    {r.tag}
                  </span>
                  <span className="pointer-events-none absolute inset-y-3 right-2 hidden w-1.5 flex-col justify-between md:flex">{[0, 1].map((s) => <i key={s} className="size-1.5 rounded-full bg-white/15" />)}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ============================== PIPELINE */}
        <section id="pipeline" data-sec="pipe" data-theme="light" className="relative overflow-hidden bg-[#effcf9] px-[5%] py-24 text-ink md:py-32">
          <div className="mx-auto max-w-[1400px]">
            <Tag n="02" color="#0f766e">The pipeline</Tag>
            <h2 data-title className={`${anton} mt-4 text-[clamp(3rem,8.5vw,7rem)] leading-[0.9]`}>
              <Line>Push code.</Line>
              <Line><span className="text-[#0f766e]">Robots do the rest.</span></Line>
            </h2>
            <p data-rv className="mt-6 max-w-[560px] text-[17px] leading-relaxed text-ink/65">
              Every change goes through the same safe, automatic path. If a test fails, nothing ships. If a release misbehaves, we roll back in one click.
            </p>

            {/* desktop: horizontal */}
            <div className="relative mt-16 hidden md:block">
              <div className="absolute top-[34px] right-[10%] left-[10%] h-[3px] rounded-full bg-ink/10" />
              <div data-fill className="absolute top-[34px] right-[10%] left-[10%] h-[3px] origin-left rounded-full bg-[#0f766e]" />
              <ol className="relative grid grid-cols-5">
                {PIPE.map((p, k) => (
                  <li key={p.t} data-stage className="cd-stage flex flex-col items-center text-center">
                    <span className="cd-node grid size-[70px] place-items-center rounded-full border-[3px] border-ink/15 bg-white font-mono text-[15px] font-bold">{String(k + 1).padStart(2, '0')}</span>
                    <h3 className={`${anton} mt-5 text-[clamp(1.6rem,2.4vw,2.2rem)] leading-none`}>{p.t}</h3>
                    <p className="mt-2 max-w-[180px] text-[14px] leading-relaxed text-ink/60">{p.d}</p>
                  </li>
                ))}
              </ol>
            </div>
            {/* phones: vertical */}
            <div className="relative mt-12 md:hidden">
              <div className="absolute top-4 bottom-4 left-[27px] w-[3px] rounded-full bg-ink/10" />
              <div data-fill className="absolute top-4 bottom-4 left-[27px] w-[3px] origin-top rounded-full bg-[#0f766e]" />
              <ol className="relative space-y-8">
                {PIPE.map((p, k) => (
                  <li key={p.t} data-stage className="cd-stage flex items-start gap-5">
                    <span className="cd-node grid size-[57px] shrink-0 place-items-center rounded-full border-[3px] border-ink/15 bg-white font-mono text-[13px] font-bold">{String(k + 1).padStart(2, '0')}</span>
                    <div className="pt-2">
                      <h3 className={`${anton} text-[28px] leading-none`}>{p.t}</h3>
                      <p className="mt-1.5 text-[15px] text-ink/60">{p.d}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        {/* ============================== STATUS BOARD */}
        <section data-sec="status" data-theme="dark" className="px-[5%] py-24 text-white md:py-32" style={{ background: BG }}>
          <div className="mx-auto grid max-w-[1400px] items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
            <div>
              <Tag n="03" color={GREEN}>Always on</Tag>
              <h2 data-title className={`${anton} mt-4 text-[clamp(3rem,7.5vw,6.4rem)] leading-[0.9]`}>
                <Line>Green squares.</Line>
                <Line><span style={{ color: GREEN }}>Calm founders.</span></Line>
              </h2>
              <p data-rv className="mt-6 max-w-[440px] text-[17px] leading-relaxed text-white/60">
                You get a live status board for your product: uptime, speed and errors in one place, and alerts that reach us the moment something looks off.
              </p>
            </div>
            <div data-rv className="rounded-[24px] border border-white/10 p-5 md:p-7" style={{ background: PANEL }}>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="flex items-center gap-2 text-[15px] font-semibold"><span className="size-2 rounded-full" style={{ background: GREEN }} /> All systems normal</p>
                <span className="rounded-full bg-white/6 px-3 py-1 font-mono text-[10px] tracking-[0.14em] text-white/50 uppercase">Sample board</span>
              </div>
              <div className="mt-6 grid grid-cols-[repeat(18,minmax(0,1fr))] gap-[4px] md:grid-cols-[repeat(30,minmax(0,1fr))]">
                {Array.from({ length: 90 }, (_, k) => (
                  <i key={k} data-sq className="aspect-square rounded-[3px]" style={{ background: k === 41 ? '#fbbf24' : GREEN, opacity: k === 41 ? 0.9 : 0.55 + ((k * 37) % 10) / 25 }} />
                ))}
              </div>
              <div className="mt-2 flex justify-between font-mono text-[10px] text-white/35"><span>90 days ago</span><span>today</span></div>
              <div className="mt-6 grid grid-cols-3 gap-3">
                {[['Uptime', 'Healthy'], ['Avg response', 'Fast'], ['Last deploy', '2h ago']].map(([a, b]) => (
                  <div key={a} className="rounded-2xl bg-white/[0.04] p-4">
                    <p className="font-mono text-[10px] tracking-[0.14em] text-white/45 uppercase">{a}</p>
                    <p className="mt-1.5 text-[16px] font-semibold md:text-[18px]">{b}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ============================== RUNBOOK */}
        <section data-theme="light" className="bg-white px-[5%] py-24 text-ink md:py-32">
          <div className="mx-auto max-w-[1400px]">
            <Tag n="04" color="#0f766e">How we work</Tag>
            <h2 data-title className={`${anton} mt-4 text-[clamp(3rem,8.5vw,7rem)] leading-[0.9]`}>
              <Line>Boring infra.</Line>
              <Line><span className="text-[#0f766e]">On purpose.</span></Line>
            </h2>
            <ol className="mt-14 border-t border-ink/12">
              {RUNBOOK.map((r, k) => (
                <li key={r.k} data-rv className="group grid gap-2 border-b border-ink/12 py-7 transition-colors md:grid-cols-[90px_220px_1fr] md:items-baseline md:gap-8 md:py-9">
                  <span className="font-mono text-[12px] text-ink/40">{String(k + 1).padStart(2, '0')} / 05</span>
                  <span className="w-fit rounded-md bg-[#effcf9] px-2.5 py-1 font-mono text-[13px] text-[#0f766e] transition-colors group-hover:bg-[#0f766e] group-hover:text-white">./{r.k}.sh</span>
                  <div>
                    <h3 className="text-[clamp(1.3rem,2.2vw,1.8rem)] font-semibold tracking-[-0.02em]">{r.t}</h3>
                    <p className="mt-1.5 max-w-[640px] text-[15px] leading-relaxed text-ink/65 md:text-[16px]">{r.d}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ============================== STACK */}
        <section data-theme="dark" className="overflow-hidden py-24 text-white md:py-32" style={{ background: '#0b0e14' }}>
          <div className="px-[5%]">
            <Tag n="05" color={CYAN}>The stack</Tag>
            <h2 data-title className={`${anton} mt-4 text-[clamp(2.8rem,8vw,6.5rem)] leading-[0.92]`}>
              <Line>Simple where</Line>
              <Line><span className="text-white/35">we can.</span> <span style={{ color: CYAN }}>Serious where needed.</span></Line>
            </h2>
          </div>
          <div className="mt-14 space-y-4 md:space-y-5" data-rv>
            <Marquee dur={40}>{ROW_A.map((t) => <TechTile key={t.name} t={t} />)}</Marquee>
            <Marquee dur={46} reverse>{ROW_B.map((t) => <TechTile key={t.name} t={t} />)}</Marquee>
          </div>
        </section>

        {/* ============================== PROOF */}
        <section data-theme="light" className="bg-[#effcf9] px-[5%] py-24 text-ink md:py-32">
          <div className="mx-auto max-w-[1400px]">
            <Tag n="06" color="#0f766e">Receipts</Tag>
            <h2 data-title className={`${anton} mt-4 text-[clamp(3rem,8.5vw,7rem)] leading-[0.9]`}>
              <Line>Running right now.</Line>
              <Line><span className="text-[#0f766e]">Quietly.</span></Line>
            </h2>
            <ProofGrid
              items={[
                { ...PROJECTS.hive, angle: 'Docker, PostgreSQL and Redis behind a real-time app, with live updates over Socket.IO for every role.' },
                { ...PROJECTS.notes, angle: 'Notes, slides and scans stored on AWS S3, with an OCR step that turns uploads into quizzes.' },
                { ...PROJECTS.lock, angle: 'Sometimes the safest cloud is no cloud. An offline-first vault with zero servers to breach.' },
              ]}
            />
          </div>
        </section>

        <FaqSection faq={FAQ} n="07" accent={CYAN} bg={BG} dark title={['Asked a lot.', 'Answered here.']} />

        <CtaSection slug="cloud-devops" lines={['Scared to', 'hit deploy?', 'Let’s cook.']} accent={CYAN} bg="#061614">
          <div aria-hidden="true" className="sp-grid-bg pointer-events-none absolute inset-0" />
        </CtaSection>
      </main>
      {footer}
    </div>
  )
}
