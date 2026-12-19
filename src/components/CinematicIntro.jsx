import { useEffect, useRef } from 'react'
import { gsap } from '../animations/gsapSetup'
import { createLaserDraw } from '../animations/laserDraw'
import cutout from '../assets/images/yoga-cutout.png'
import { profile } from '../data/portfolio'

const DRAW_MS = 3200

// Loading screen. 1) wait for fonts + portrait, 2) a laser draws the portrait while a % counter runs,
// 3) the moment it completes the name and role appear, 4) three colour panels wipe up and the site is revealed.
export default function CinematicIntro({ onReveal, onDone }) {
  const root = useRef(null)
  const canvas = useRef(null)
  const percent = useRef(null)
  const label = useRef(null)
  const barFill = useRef(null)
  const tlRef = useRef(null)
  const engineRef = useRef(null)
  const revealed = useRef(false)
  const finished = useRef(false)
  const playTextRef = useRef(() => {})

  useEffect(() => {
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    let dead = false

    const reveal = () => {
      if (revealed.current) return
      revealed.current = true
      onReveal && onReveal()
    }
    const finish = () => {
      if (finished.current) return
      finished.current = true
      onDone && onDone()
    }

    const ctx = gsap.context(() => {
      // called when the laser has finished (or when the user skips)
      playTextRef.current = (skipping = false) => {
        if (tlRef.current) return
        if (label.current) label.current.textContent = 'Complete'
        if (percent.current) percent.current.textContent = '100%'
        if (barFill.current) barFill.current.style.transform = 'scaleX(1)'
        const wide = window.innerWidth >= 900

        const tl = gsap.timeline({ onComplete: finish })
        tlRef.current = tl
        tl.to('.intro-figure', wide
          ? { x: '-23vw', duration: 0.9, ease: 'power3.inOut' }
          : { y: '-17svh', scale: 0.78, duration: 0.9, ease: 'power3.inOut' }, 0)
          .fromTo('.intro-name-char', { yPercent: 115, rotateX: -80, opacity: 0 },
            { yPercent: 0, rotateX: 0, opacity: 1, duration: 0.9, stagger: 0.045, ease: 'power4.out' }, 0.25)
          .fromTo('.intro-laserline', { scaleX: 0 }, { scaleX: 1, duration: 0.7, ease: 'power3.inOut' }, 0.7)
          .fromTo('.intro-role', { clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0% 0 0)', duration: 0.8, ease: 'power3.out' }, 0.9)
          .addLabel('wipe', '+=1.1')
          .add(reveal, 'wipe')
          .to('.intro-ui', { opacity: 0, duration: 0.25 }, 'wipe')
          .to('.intro-panel', { yPercent: -100, duration: 0.95, ease: 'power4.inOut', stagger: 0.13 }, 'wipe+=0.1')
        if (skipping) tl.seek('wipe')
      }
    }, root)

    const engine = createLaserDraw(canvas.current, {
      src: cutout,
      duration: DRAW_MS,
      onProgress: (p) => {
        if (percent.current) percent.current.textContent = `${Math.round(p * 100)}%`
        if (barFill.current) barFill.current.style.transform = `scaleX(${p})`
      },
      onComplete: () => playTextRef.current(false),
    })
    engineRef.current = engine

    // do not start drawing until the fonts and the portrait are ready (never wait more than 2 seconds for fonts)
    const fontsReady = document.fonts && document.fonts.ready
      ? Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 2000))])
      : Promise.resolve()
    Promise.all([engine.load(), fontsReady])
      .then(() => { if (!dead) engine.start() })
      .catch(() => { if (!dead) playTextRef.current(false) })

    const onKey = (e) => { if (e.key === 'Escape') skip() }
    window.addEventListener('keydown', onKey)
    return () => {
      dead = true
      window.removeEventListener('keydown', onKey)
      engine.stop()
      ctx.revert()
      document.body.style.overflow = prevOverflow
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [onReveal, onDone])

  function skip() {
    if (tlRef.current) { tlRef.current.seek('wipe'); return }
    if (engineRef.current) { engineRef.current.finish(); engineRef.current.stop() }
    playTextRef.current(true)
  }

  return (
    <div className="intro" ref={root} role="dialog" aria-label="Loading">
      <div className="intro-panel intro-panel-lime" />
      <div className="intro-panel intro-panel-paper" />
      <div className="intro-panel intro-panel-ink">
        <div className="intro-ui">
          <div className="intro-hud">
            <span>{profile.fullName}</span>
            <span>Portfolio loading</span>
          </div>

          <div className="intro-stage">
            <figure className="intro-figure">
              <div className="intro-frame">
                <canvas ref={canvas} className="intro-canvas" aria-hidden="true" />
                <i className="c-tl" /><i className="c-tr" /><i className="c-bl" /><i className="c-br" />
              </div>
              <figcaption className="intro-status">
                <span ref={label}>Laser scanning</span>
                <b ref={percent}>0%</b>
              </figcaption>
            </figure>

            <div className="intro-text">
              <h2 className="intro-name" aria-label={profile.name}>
                {profile.name.split('').map((ch, i) => (
                  <span className="intro-name-mask" key={i} aria-hidden="true">
                    <span className="intro-name-char">{ch}</span>
                  </span>
                ))}
              </h2>
              <i className="intro-laserline" aria-hidden="true" />
              <p className="intro-role">{profile.title}</p>
            </div>
          </div>

          <div className="intro-bar" aria-hidden="true"><i ref={barFill} /></div>
          <button type="button" className="intro-skip" onClick={skip}>Skip</button>
        </div>
      </div>
    </div>
  )
}
