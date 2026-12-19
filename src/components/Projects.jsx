import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, Github } from 'lucide-react'
import { links, projects } from '../data/portfolio'
import { gsap, ScrollTrigger } from '../animations/gsapSetup'
import { getIcon } from './icons'

const pad = (n) => String(n).padStart(2, '0')

function HCard({ p, i }) {
  const Icon = getIcon(p.icon)
  return (
    <Link to={`/project/${p.id}`} className="hcard" style={{ '--c': p.accent }} data-cursor="Open">
      <div className="hcard-top">
        <span className="hcard-idx">{pad(i + 1)}</span>
        <span className="hcard-cat">{p.category}</span>
        {p.featured && <span className="hcard-flag">Featured</span>}
      </div>
      <div className="hcard-icon"><Icon size={52} strokeWidth={1.4} /></div>
      <h3>{p.title}</h3>
      <p className="hcard-sub">{p.subtitle}</p>
      <p className="hcard-short">{p.short}</p>
      <ul className="tags">{p.stack.slice(0, 4).map((s) => <li key={s}>{s}</li>)}</ul>
      <span className="hcard-open">Open project <ArrowUpRight size={18} /></span>
    </Link>
  )
}

// Desktop: the section pins and the cards slide sideways as you scroll. Mobile: swipe sideways.
export default function Projects() {
  const root = useRef(null)
  const track = useRef(null)
  const bar = useRef(null)
  const counter = useRef(null)

  useEffect(() => {
    const mm = gsap.matchMedia()
    mm.add('(min-width: 900px) and (prefers-reduced-motion: no-preference)', () => {
      const skewTo = gsap.quickSetter(track.current, 'skewX', 'deg')
      const clampSkew = gsap.utils.clamp(-7, 7)
      const proxy = { skew: 0 }
      const distance = () => Math.max(0, track.current.scrollWidth - document.documentElement.clientWidth)
      gsap.to(track.current, {
        x: () => -distance(),
        ease: 'none',
        scrollTrigger: {
          trigger: root.current,
          start: 'top top',
          end: () => `+=${distance()}`,
          pin: true,
          scrub: 0.6,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const s = clampSkew(self.getVelocity() / -350)
            if (Math.abs(s) > Math.abs(proxy.skew)) {
              proxy.skew = s
              gsap.to(proxy, { skew: 0, duration: 0.9, ease: 'power3', overwrite: true, onUpdate: () => skewTo(proxy.skew) })
            }
            if (bar.current) bar.current.style.transform = `scaleX(${self.progress})`
            if (counter.current) counter.current.textContent = pad(Math.min(projects.length, Math.round(self.progress * (projects.length - 1)) + 1))
          },
        },
      })
    })
    const refresh = () => ScrollTrigger.refresh()
    window.addEventListener('load', refresh)
    return () => { mm.revert(); window.removeEventListener('load', refresh) }
  }, [])

  return (
    <section id="projects" className="projects" ref={root}>
      <div className="projects-bgword" aria-hidden="true">
        <div className="projects-bgtrack">
          <span>PROJECTS PROJECTS PROJECTS PROJECTS </span>
          <span>PROJECTS PROJECTS PROJECTS PROJECTS </span>
        </div>
      </div>

      <div className="wrap projects-head">
        <h2 className="display-lg">{projects.length} projects, one scroll.</h2>
        <p className="projects-count"><span ref={counter}>01</span> / {pad(projects.length)}</p>
      </div>

      <div className="hscroll">
        <div className="htrack" ref={track}>
          {projects.map((p, i) => <HCard key={p.id} p={p} i={i} />)}
          <a className="hcard hcard-end" href={links.github} target="_blank" rel="noreferrer">
            <Github size={48} strokeWidth={1.5} />
            <h3>More on GitHub</h3>
            <p>Code, experiments and everything else I build.</p>
            <span className="hcard-open">Open GitHub <ArrowUpRight size={18} /></span>
          </a>
        </div>
      </div>

      <div className="wrap hprogress" aria-hidden="true"><i ref={bar} /></div>
    </section>
  )
}
