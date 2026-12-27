import { useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { certificates } from '../data/portfolio'
import { prefersReducedMotion, ScrollTrigger } from '../animations/gsapSetup'

const images = import.meta.glob('../assets/certificates/*.webp', { eager: true, query: '?url', import: 'default' })
const src = (id) => images[`../assets/certificates/${id}.webp`]

const GROUPS = [
  { id: 'course', label: 'Courses' },
  { id: 'award', label: 'College awards' },
  { id: 'quiz', label: 'Quiz participation' },
]

export default function Certificates() {
  const [group, setGroup] = useState('course')
  const [open, setOpen] = useState(null)
  const [index, setIndex] = useState(0)
  const dialog = useRef(null)
  const track = useRef(null)
  const drag = useRef(null)
  const dragged = useRef(false)
  const items = certificates.filter((c) => c.group === group)

  // the grid height changes with the tab, so scroll triggers below it must be re-measured
  useEffect(() => { ScrollTrigger.refresh() }, [group])

  const goTo = (i) => {
    const el = track.current
    const n = Math.max(0, Math.min(items.length - 1, i))
    el.scrollTo({ left: n * el.clientWidth, behavior: prefersReducedMotion() ? 'auto' : 'smooth' })
  }
  const onScroll = () => setIndex(Math.round(track.current.scrollLeft / track.current.clientWidth))
  const pick = (id) => { setGroup(id); setIndex(0); track.current.scrollLeft = 0 }

  // touch screens swipe natively; this adds the same swipe for a mouse
  const onDown = (e) => {
    dragged.current = false
    if (e.pointerType === 'mouse' && e.button === 0) drag.current = { x: e.clientX, from: index }
  }
  const onUp = (e) => {
    if (!drag.current) return
    const { x, from } = drag.current
    drag.current = null
    const dx = e.clientX - x
    if (Math.abs(dx) > 50) { dragged.current = true; goTo(from + (dx < 0 ? 1 : -1)) }
  }
  const onKeyDown = (e) => {
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return
    e.preventDefault()
    goTo(index + (e.key === 'ArrowRight' ? 1 : -1))
  }

  useEffect(() => {
    if (!open) return undefined
    dialog.current.showModal()
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = '' }
  }, [open])

  return (
    <section id="certificates" className="section certs">
      <div className="wrap">
        <h2 className="display-lg">Certificates</h2>
        <div className="certs-tabs" role="group" aria-label="Certificate type">
          {GROUPS.map((g) => (
            <button key={g.id} type="button" aria-pressed={group === g.id} onClick={() => pick(g.id)}>
              {g.label} ({certificates.filter((c) => c.group === g.id).length})
            </button>
          ))}
        </div>
        <div className="certs-slider" onKeyDown={onKeyDown}>
          <ul className="certs-track" ref={track} onScroll={onScroll} onPointerDown={onDown} onPointerUp={onUp} onPointerLeave={onUp}>
            {items.map((c) => (
              <li key={c.id}>
                <button type="button" onClick={() => { if (!dragged.current) setOpen(c) }}>
                  <img src={src(c.id)} alt="" loading="lazy" decoding="async" draggable="false" />
                  <strong>{c.title}</strong>
                  <span>{[c.issuer, c.date].filter(Boolean).join(', ')}</span>
                </button>
              </li>
            ))}
          </ul>
          <div className="certs-nav">
            <button type="button" onClick={() => goTo(index - 1)} disabled={index === 0} aria-label="Previous certificate"><ChevronLeft size={22} /></button>
            <p aria-live="polite">{index + 1} / {items.length}</p>
            <button type="button" onClick={() => goTo(index + 1)} disabled={index >= items.length - 1} aria-label="Next certificate"><ChevronRight size={22} /></button>
          </div>
        </div>
      </div>

      {open && (
        <dialog ref={dialog} className="certs-view" onClose={() => setOpen(null)} onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()} aria-label={open.title}>
          <button type="button" className="certs-close" onClick={() => dialog.current.close()} aria-label="Close"><X size={22} /></button>
          <img src={src(open.id)} alt={`${open.title} certificate`} />
          <p>{open.title}</p>
        </dialog>
      )}
    </section>
  )
}
