import { Navbar } from './components/Navbar'
import { HeroShowcase } from './sections/HeroShowcase'
import { Beyond } from './sections/Beyond'
import { Work } from './sections/Work'
import { Cta } from './sections/Cta'
import { Team } from './sections/Team'
import { Footer } from './sections/Footer'
import { useSmoothScroll } from './lib/useSmoothScroll'

export default function App() {
  useSmoothScroll()

  return (
    <>
      <Navbar />
      <main>
        <HeroShowcase />
        <Beyond />
        <Work />
        <Cta />
        <Team />
      </main>
      <Footer />
    </>
  )
}
