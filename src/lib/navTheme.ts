import { ScrollTrigger } from './gsap'

export type NavTheme = 'light' | 'dark'

export function setNavTheme(theme: NavTheme) {
  document.documentElement.dataset.nav = theme
}

/**
 * Switch the floating nav's theme while `el` sits under it.
 * `prev` is restored when scrolling back above the section.
 * Call inside a useGSAP scope so it is cleaned up automatically.
 */
export function bindNavTheme(el: Element, theme: NavTheme, prev: NavTheme) {
  return ScrollTrigger.create({
    trigger: el,
    start: 'top 48px',
    end: 'bottom 48px',
    onEnter: () => setNavTheme(theme),
    onEnterBack: () => setNavTheme(theme),
    onLeaveBack: () => setNavTheme(prev),
  })
}
