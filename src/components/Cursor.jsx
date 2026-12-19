import { useEffect, useRef } from 'react'
import { gsap } from '../animations/gsapSetup'

// Custom dot + ring cursor for mouse users. The ring grows over links and buttons,
// and elements with data-cursor="Text" show that text in a lime label (Open, Flip...).
export default function Cursor() {
  const dot = useRef(null)
  const ring = useRef(null)
  const label = useRef(null)

  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return undefined
    const dx = gsap.quickTo(dot.current, 'x', { duration: 0.08, ease: 'power3' })
    const dy = gsap.quickTo(dot.current, 'y', { duration: 0.08, ease: 'power3' })
    const rx = gsap.quickTo(ring.current, 'x', { duration: 0.45, ease: 'power3' })
    const ry = gsap.quickTo(ring.current, 'y', { duration: 0.45, ease: 'power3' })
    const lx = gsap.quickTo(label.current, 'x', { duration: 0.3, ease: 'power3' })
    const ly = gsap.quickTo(label.current, 'y', { duration: 0.3, ease: 'power3' })

    const move = (e) => { dx(e.clientX); dy(e.clientY); rx(e.clientX); ry(e.clientY); lx(e.clientX); ly(e.clientY + 44) }
    const over = (e) => {
      const t = e.target
      const tagged = t.closest && t.closest('[data-cursor]')
      const hit = t.closest && t.closest('a, button, input, textarea, [data-cursor]')
      ring.current.classList.toggle('is-hover', Boolean(hit))
      if (tagged) {
        label.current.textContent = tagged.dataset.cursor
        label.current.classList.add('is-on')
      } else {
        label.current.classList.remove('is-on')
      }
    }
    window.addEventListener('pointermove', move)
    window.addEventListener('pointerover', over)
    return () => {
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerover', over)
    }
  }, [])

  return (
    <>
      <div ref={ring} className="cursor-ring" aria-hidden="true" />
      <div ref={dot} className="cursor-dot" aria-hidden="true" />
      <div ref={label} className="cursor-label" aria-hidden="true" />
    </>
  )
}
