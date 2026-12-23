import { useEffect } from 'react'
import { Navbar, scrollToHash } from './components/Navbar'
import { HeroShowcase } from './sections/HeroShowcase'
import { Beyond } from './sections/Beyond'
import { Work } from './sections/Work'
import { Clothesline } from './sections/Clothesline'
import { Team } from './sections/Team'
import { Footer } from './sections/Footer'
import { useSmoothScroll } from './lib/useSmoothScroll'

export default function App() {
  useSmoothScroll()

  // Arriving from a sub-page link like /#lets-cook: wait for the pinned sections to measure, then glide there.
  useEffect(() => {
    const hash = window.location.hash
    if (!hash || hash === '#top') return
    const id = window.setTimeout(() => {
      scrollToHash(hash, 1.2)
      history.replaceState(null, '', window.location.pathname)
    }, 700)
    return () => window.clearTimeout(id)
  }, [])

  return (
    <>
      <Navbar />
      <main>
        <HeroShowcase />
        <Beyond />
        <Work />
        <Clothesline />
        <Team />
      </main>
      <Footer />
    </>
  )
}
