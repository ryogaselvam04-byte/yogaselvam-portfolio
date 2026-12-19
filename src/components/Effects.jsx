import { useEffect } from 'react'
import { gsap, prefersReducedMotion, ScrollTrigger } from '../animations/gsapSetup'

const MAGNETIC = '.btn, .footer-social a, .hero-social a, .to-top, .hero-down'
const TILT = '.hcard, .b-stat, .b-photo, .xp-card, .detail-aside'
const REVEAL = '.flip-wrap, .z-process li, .contact-list li, .pane'

// Page-wide effects, attached once by delegation so no component needs to know about them:
// heading wipe-ins, staggered reveals, parallax decor shapes, magnetic buttons, 3D tilt + glare.
export default function Effects() {
  useEffect(() => {
    const reduce = prefersReducedMotion()
    const fine = window.matchMedia('(pointer: fine)').matches
    const cleanups = []

    // ---- scroll-driven effects (GSAP) ----
    let ctx
    if (!reduce) {
      ctx = gsap.context(() => {
        // headings wipe in from the top edge
        gsap.utils.toArray('.display-lg, .display-xl').forEach((el) => {
          if (el.closest('.hero') || el.closest('.projects')) return
          gsap.fromTo(
            el,
            { clipPath: 'inset(0% 0% 100% 0%)', y: 46, opacity: 0 },
            {
              clipPath: 'inset(-12% -6% -18% -6%)', y: 0, opacity: 1, duration: 1.05, ease: 'power4.out',
              scrollTrigger: { trigger: el, start: 'top 86%', once: true },
            },
          )
        })

        // groups of cards / steps / rows come in one after another
        const items = gsap.utils.toArray(REVEAL)
        if (items.length) {
          gsap.set(items, { opacity: 0, y: 48 })
          const show = (batch) => gsap.to(batch, { opacity: 1, y: 0, duration: 0.8, stagger: 0.12, ease: 'power3.out', overwrite: true })
          ScrollTrigger.batch(items, { start: 'top 92%', once: true, onEnter: show, onEnterBack: show, onLeave: show })
        }

        // decorative shapes drift at their own speed
        gsap.utils.toArray('[data-speed]').forEach((el) => {
          const section = el.closest('section')
          if (!section) return
          gsap.to(el, {
            y: Number(el.dataset.speed), ease: 'none',
            scrollTrigger: { trigger: section, start: 'top bottom', end: 'bottom top', scrub: true },
          })
        })
      })
    }

    // ---- pointer effects: only for mouse users ----
    if (fine && !reduce) {
      let magnet = null
      let tilted = null

      const resetMagnet = () => { if (magnet) { magnet.style.translate = ''; magnet = null } }
      const resetTilt = () => { if (tilted) { tilted.style.transform = ''; tilted = null } }

      const onMove = (e) => {
        const t = e.target
        if (!t || !t.closest) return

        const m = t.closest(MAGNETIC)
        if (m !== magnet) resetMagnet()
        if (m) {
          const r = m.getBoundingClientRect()
          const dx = (e.clientX - (r.left + r.width / 2)) * 0.28
          const dy = (e.clientY - (r.top + r.height / 2)) * 0.32
          m.style.translate = `${dx.toFixed(1)}px ${dy.toFixed(1)}px`
          magnet = m
        }

        const c = t.closest(TILT)
        if (c !== tilted) resetTilt()
        if (c) {
          const r = c.getBoundingClientRect()
          const px = (e.clientX - r.left) / r.width
          const py = (e.clientY - r.top) / r.height
          c.style.setProperty('--mx', `${(px * 100).toFixed(0)}%`)
          c.style.setProperty('--my', `${(py * 100).toFixed(0)}%`)
          c.style.transform = `perspective(900px) rotateX(${((0.5 - py) * 9).toFixed(2)}deg) rotateY(${((px - 0.5) * 11).toFixed(2)}deg) translateY(-6px)`
          tilted = c
        }
      }
      const onLeaveWindow = () => { resetMagnet(); resetTilt() }

      window.addEventListener('pointermove', onMove, { passive: true })
      document.addEventListener('pointerleave', onLeaveWindow)
      cleanups.push(() => {
        window.removeEventListener('pointermove', onMove)
        document.removeEventListener('pointerleave', onLeaveWindow)
        resetMagnet()
        resetTilt()
      })
    }

    return () => {
      cleanups.forEach((fn) => fn())
      if (ctx) ctx.revert()
    }
  }, [])

  return null
}
