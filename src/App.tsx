import { useCallback, useEffect, useState } from 'react'
import Lenis from 'lenis'

import Preloader from './components/Preloader'
import CustomCursor from './components/CustomCursor'
import ScrollProgress from './components/ScrollProgress'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Marquee from './components/Marquee'
import About from './components/About'
import Experience from './components/Experience'
import Skills from './components/Skills'
import Services from './components/Services'
import Education from './components/Education'
import Contact from './components/Contact'
import Footer from './components/Footer'

import { setLenis } from './lib/scroll'
import { ScrollTrigger } from './lib/gsap'
import { fetchPortfolioContent, FALLBACK, type PortfolioContent } from './lib/portfolio'

export default function App() {
  const [content, setContent] = useState<PortfolioContent>(FALLBACK)
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    let mounted = true
    fetchPortfolioContent().then((data) => {
      if (mounted) setContent(data)
    })
    return () => {
      mounted = false
    }
  }, [])

  useEffect(() => {
    // autoRaf lets Lenis drive its own loop; ScrollTrigger stays in sync with it.
    const lenis = new Lenis({ duration: 1.15, smoothWheel: true, autoRaf: true })
    lenis.on('scroll', ScrollTrigger.update)
    setLenis(lenis)
    return () => {
      setLenis(null)
      lenis.destroy()
    }
  }, [])

  const handleLoaded = useCallback(() => setLoaded(true), [])

  return (
    <div className="relative min-h-screen bg-ink font-body text-cream">
      <div className="grain" aria-hidden="true" />
      <CustomCursor />
      <ScrollProgress />
      <Preloader onComplete={handleLoaded} />
      <Navbar availability={content.hero.availability} />

      <main>
        <Hero content={content} loaded={loaded} />
        <Marquee />
        <About content={content} />
        <Experience content={content} />
        <Skills content={content} />
        <Services content={content} />
        <Education content={content} />
        <Contact content={content} />
      </main>

      <Footer content={content} />
    </div>
  )
}
