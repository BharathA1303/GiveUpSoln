# GiveUp Solutions — Landing Page

Marketing site for GiveUp Solutions, a product engineering studio.

**Stack:** React 19 · TypeScript · Vite · Three.js (React Three Fiber) · GSAP + ScrollTrigger · Lenis · Tailwind CSS v4

## Develop

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build → dist/
npm run preview  # serve the production build
```

## Structure

```
src/
  sections/    HeroShowcase · Beyond · Work · Library · Cta · Footer
  components/  Navbar, cards, shared UI
  three/       WebGL scenes (hero background, CTA chrome star)
  lib/         GSAP setup, smooth scroll, nav theme helper
```

## Deploy

Netlify builds from `netlify.toml` (`npm run build` → `dist`).
