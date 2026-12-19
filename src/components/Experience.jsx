import { useEffect, useRef } from 'react'
import { Briefcase, GraduationCap } from 'lucide-react'
import { education, experience } from '../data/portfolio'
import { gsap, prefersReducedMotion, ScrollTrigger } from '../animations/gsapSetup'

const items = [
  ...experience.map((e) => ({ ...e, kind: 'Experience', Icon: Briefcase })),
  ...education.map((e) => ({ ...e, kind: 'Education', Icon: GraduationCap })),
]

// The vertical line draws itself as you scroll; each stop lights up when reached.
export default function Experience() {
  const root = useRef(null)

  useEffect(() => {
    if (prefersReducedMotion()) {
      root.current.querySelectorAll('.xp-item').forEach((el) => el.classList.add('is-seen'))
      return undefined
    }
    const ctx = gsap.context(() => {
      gsap.fromTo('.xp-line-fill', { scaleY: 0 }, {
        scaleY: 1, ease: 'none', transformOrigin: 'top center',
        scrollTrigger: { trigger: '.xp-list', start: 'top 70%', end: 'bottom 60%', scrub: true },
      })
      gsap.utils.toArray('.xp-item').forEach((el) => {
        ScrollTrigger.create({ trigger: el, start: 'top 65%', onEnter: () => el.classList.add('is-seen') })
      })
    }, root)
    return () => ctx.revert()
  }, [])

  return (
    <section id="experience" className="section section-light experience" ref={root}>
      <span className="decor decor-squiggle" data-speed="-80" style={{ right: '3%', top: '14%' }} aria-hidden="true" />
      <span className="decor decor-plus decor-spin" data-speed="60" style={{ left: '2%', bottom: '6%' }} aria-hidden="true" />
      <div className="wrap">
        <h2 className="display-lg">Experience and education</h2>

        <div className="xp-list">
          <div className="xp-line" aria-hidden="true"><i className="xp-line-fill" /></div>
          {items.map((item) => (
            <article className="xp-item" key={item.id}>
              <div className="xp-when">
                <span className="xp-period">{item.period}</span>
                <span className="xp-kind"><item.Icon size={16} /> {item.kind}</span>
              </div>
              <span className="xp-dot" aria-hidden="true" />
              <div className="xp-card">
                <h3>{item.title}</h3>
                <p className="xp-place">{item.place}, {item.location}</p>
                <ul>{item.points.map((pt) => <li key={pt}>{pt}</li>)}</ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
