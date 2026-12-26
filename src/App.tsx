import { useEffect, useState } from 'react'
import Lenis from 'lenis'

import Navbar from './components/Navbar'
import Hero from './components/Hero'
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

  return (
    <div className="relative min-h-screen bg-ink font-body text-cream">
      <Navbar availability={content.hero.availability} />

      <main>
        <Hero content={content} />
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
