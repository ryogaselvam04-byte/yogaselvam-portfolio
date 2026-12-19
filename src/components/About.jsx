import { useEffect, useRef } from 'react'
import { Download, Linkedin } from 'lucide-react'
import portrait from '../assets/images/yoga-portrait.jpg'
import { achievements, links, profile, projects } from '../data/portfolio'
import { gsap, prefersReducedMotion } from '../animations/gsapSetup'
import useCountUp from '../hooks/useCountUp'

function Stat({ end, label, tone }) {
  const [ref, value] = useCountUp(end)
  return (
    <div className={`b-card b-stat b-${tone}`} ref={ref}>
      <span className="stat-num">{value}</span>
      <span className="stat-label">{label}</span>
    </div>
  )
}

export default function About() {
  const root = useRef(null)
  const words = profile.summary.split(' ')
  const aiCount = projects.filter((p) => p.category === 'AI').length

  // words light up as the statement card scrolls through
  useEffect(() => {
    if (prefersReducedMotion()) return undefined
    const ctx = gsap.context(() => {
      gsap.fromTo('.about-word', { opacity: 0.2 }, {
        opacity: 1, stagger: 0.1, ease: 'none',
        scrollTrigger: { trigger: '.b-statement', start: 'top 80%', end: 'bottom 50%', scrub: true },
      })
      gsap.from('.b-card', {
        y: 60, opacity: 0, rotate: (i) => (i % 2 ? 2 : -2), duration: 0.9, ease: 'power3.out', stagger: 0.08,
        scrollTrigger: { trigger: '.bento', start: 'top 80%' },
      })
    }, root)
    return () => ctx.revert()
  }, [])

  return (
    <section id="about" className="section section-light about" ref={root}>
      <span className="decor decor-star decor-spin" data-speed="-90" style={{ right: '4%', top: '6%' }} aria-hidden="true" />
      <span className="decor decor-plus" data-speed="70" style={{ left: '2%', bottom: '8%' }} aria-hidden="true" />
      <div className="wrap">
        <h2 className="display-lg">I turn ideas into working full-stack apps.</h2>

        <div className="bento">
          <article className="b-card b-statement">
            <p className="about-lead">
              {words.map((w, i) => <span className="about-word" key={i}>{w} </span>)}
            </p>
          </article>

          <figure className="b-card b-photo">
            <img src={portrait} alt={`${profile.fullName} in a black suit`} width="900" height="900" loading="lazy" />
            <figcaption>{profile.fullName}</figcaption>
          </figure>

          <Stat end={projects.length} label="projects built" tone="lime" />
          <Stat end={aiCount} label="with AI features" tone="cobalt" />
          <Stat end={3} label="stacks: MEAN, MERN, Flask" tone="outline" />

          <article className="b-card b-now">
            <h3 className="display-xs">Right now</h3>
            <ul>
              <li>BSc Computer Science, 2024 to 2027</li>
              <li>Freelancing as ZCODERS</li>
              <li>Building with MEAN, MERN and Flask</li>
            </ul>
          </article>

          <article className="b-card b-wins">
            <h3 className="display-xs">What I have done</h3>
            <ul>{achievements.map((a) => <li key={a}>{a}</li>)}</ul>
          </article>

          <div className="b-card b-cta">
            <a className="btn btn-lime" href={links.resume} download="Yogaselvam_R_Resume.pdf"><Download size={17} /> Download resume</a>
            <a className="btn btn-paper" href={links.linkedin} target="_blank" rel="noreferrer"><Linkedin size={17} /> LinkedIn</a>
          </div>
        </div>
      </div>
    </section>
  )
}
