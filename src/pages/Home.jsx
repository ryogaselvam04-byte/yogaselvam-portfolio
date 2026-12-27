import { useCallback, useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import Navbar from '../components/Navbar'
import CinematicIntro from '../components/CinematicIntro'
import Hero from '../components/Hero'
import About from '../components/About'
import Skills from '../components/Skills'
import Projects from '../components/Projects'
import Freelance from '../components/Freelance'
import Experience from '../components/Experience'
import Certificates from '../components/Certificates'
import Contact from '../components/Contact'
import Footer from '../components/Footer'
import Effects from '../components/Effects'
import { prefersReducedMotion } from '../animations/gsapSetup'

const SEEN = 'yoga-intro-seen'

const shouldPlayIntro = () => {
  if (prefersReducedMotion()) return false
  try { return !sessionStorage.getItem(SEEN) } catch { return true }
}

export default function Home() {
  const { state } = useLocation()
  const [intro, setIntro] = useState(() => !(state && state.scrollTo) && shouldPlayIntro())
  const [revealed, setRevealed] = useState(false)

  const revealHero = useCallback(() => setRevealed(true), [])

  const finishIntro = useCallback(() => {
    try { sessionStorage.setItem(SEEN, '1') } catch { /* private mode */ }
    setIntro(false)
  }, [])

  const replayIntro = useCallback(() => {
    try { sessionStorage.removeItem(SEEN) } catch { /* ignore */ }
    window.scrollTo(0, 0)
    setRevealed(false)
    setIntro(true)
  }, [])

  // arriving from another page with a section target (e.g. from a project page)
  useEffect(() => {
    if (!state || !state.scrollTo) return undefined
    const id = setTimeout(() => {
      const el = document.getElementById(state.scrollTo)
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }, 120)
    return () => clearTimeout(id)
  }, [state])

  return (
    <>
      {intro && <CinematicIntro onReveal={revealHero} onDone={finishIntro} />}
      <Navbar />
      <main>
        <Hero ready={!intro || revealed} />
        <About />
        <Skills />
        <Projects />
        <Freelance />
        <Experience />
        <Certificates />
        <Contact />
      </main>
      <Footer onReplayIntro={replayIntro} />
      <Effects />
    </>
  )
}
