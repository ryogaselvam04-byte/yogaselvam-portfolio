import { Fragment, lazy, Suspense, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowDown, ArrowUpRight, Github, Linkedin, Mail } from 'lucide-react'
import cutout from '../assets/images/yoga-cutout.png'
import { links, profile, projects } from '../data/portfolio'
import { gsap, prefersReducedMotion, ScrollTrigger } from '../animations/gsapSetup'
import useSectionNav from '../hooks/useSectionNav'
import ErrorBoundary from './ErrorBoundary'
import Ticker from './Ticker'

const HeroScene = lazy(() => import('./HeroScene'))

const PHRASES = ['full-stack web apps', 'AI-powered features', 'voice assistants', 'freelance projects']

export default function Hero({ ready }) {
  const root = useRef(null)
  const [inView, setInView] = useState(true)
  const [phrase, setPhrase] = useState(0)

  useEffect(() => {
    const id = setInterval(() => setPhrase((v) => (v + 1) % PHRASES.length), 2400)
    return () => clearInterval(id)
  }, [])
  const goTo = useSectionNav()

  useEffect(() => {
    const io = new IntersectionObserver(([en]) => setInView(en.isIntersecting))
    if (root.current) io.observe(root.current)
    return () => io.disconnect()
  }, [])

  // one entrance: letters flip up, arch rises, badge spins in, chips pop
  useEffect(() => {
    if (!ready || prefersReducedMotion()) return undefined
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power4.out' } })
      tl.fromTo('.hero-char', { rotateX: -100, yPercent: 40, opacity: 0 }, { rotateX: 0, yPercent: 0, opacity: 1, duration: 1, stagger: 0.045 }, 0.15)
        .fromTo('.hero-arch', { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.1, ease: 'power3.inOut' }, 0)
        .fromTo('.hero-portrait', { yPercent: 12, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 1.1 }, 0.35)
        .fromTo('.hero-badge', { scale: 0, rotate: -160 }, { scale: 1, rotate: 0, duration: 1, ease: 'back.out(1.5)' }, 0.8)
        .fromTo('.hero-fade', { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, stagger: 0.1 }, 0.5)
        .fromTo('.ticker', { opacity: 0 }, { opacity: 1, duration: 0.8 }, 1.2)

      gsap.to('.hero-visual', {
        yPercent: -9, ease: 'none',
        scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true },
      })
      gsap.to('.hero-copy', {
        yPercent: -6, opacity: 0.2, ease: 'none',
        scrollTrigger: { trigger: root.current, start: '40% top', end: 'bottom top', scrub: true },
      })
    }, root)
    return () => { ctx.revert(); ScrollTrigger.refresh() }
  }, [ready])

  return (
    <section id="home" ref={root} className={`hero${ready ? ' is-ready' : ''}`}>
      <div className="hero-bg" aria-hidden="true">
        <ErrorBoundary fallback={null}>
          <Suspense fallback={null}>{ready && <HeroScene active={inView} />}</Suspense>
        </ErrorBoundary>
      </div>

      <div className="wrap hero-grid">
        <div className="hero-copy">
          <p className="hero-status hero-fade"><span className="pulse" /> Open for freelance work</p>

          <h1 className="hero-name" aria-label={profile.name}>
            {profile.name.split('').map((ch, i) => (
              <Fragment key={i}><span className="hero-char" aria-hidden="true">{ch}</span></Fragment>
            ))}
          </h1>

          <p className="hero-role hero-fade">{profile.title}</p>
          <p className="hero-tag hero-fade">
            <span className="sr-only">{profile.tagline}</span>
            <span aria-hidden="true">I build </span>
            <span className="hero-swap" aria-hidden="true">
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={phrase}
                  className="hero-swap-word"
                  initial={{ y: '100%', opacity: 0 }}
                  animate={{ y: '0%', opacity: 1 }}
                  exit={{ y: '-100%', opacity: 0 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                >
                  {PHRASES[phrase]}
                </motion.span>
              </AnimatePresence>
            </span>
          </p>

          <div className="hero-cta hero-fade">
            <button type="button" className="btn btn-lime" onClick={() => goTo('projects')}>See my projects <ArrowUpRight size={18} /></button>
            <button type="button" className="btn btn-ink" onClick={() => goTo('contact')}>Hire me</button>
          </div>

          <ul className="hero-facts hero-fade">
            <li><strong>{projects.length}</strong> projects built</li>
            <li><strong>3</strong> stacks: MEAN, MERN, Flask</li>
            <li><strong>AI</strong> features with Gemini</li>
          </ul>

          <div className="hero-social hero-fade">
            <a href={links.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={20} /></a>
            <a href={links.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={20} /></a>
            <a href={links.email} aria-label="Email"><Mail size={20} /></a>
            <button type="button" className="hero-down" onClick={() => goTo('about')} aria-label="Scroll to About"><ArrowDown size={20} /></button>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-arch" />
          <img className="hero-portrait" src={cutout} alt={`Portrait of ${profile.fullName}`} width="900" height="900" />

          <div className="hero-badge" aria-hidden="true">
            <svg viewBox="0 0 200 200" className="hero-badge-ring">
              <defs><path id="badge-circle" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" /></defs>
              <text><textPath href="#badge-circle" textLength="486" lengthAdjust="spacing">MEAN STACK DEVELOPER • FREELANCE • BUILD AND GROW •</textPath></text>
            </svg>
            <ArrowUpRight size={34} strokeWidth={2.5} />
          </div>

        </div>
      </div>

      <Ticker />
    </section>
  )
}
