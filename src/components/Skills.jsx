import { useState } from 'react'
import { motion } from 'framer-motion'
import { skillGroups } from '../data/portfolio'
import { chipIn, stagger } from '../animations/variants'
import { getIcon } from './icons'

const tones = ['cobalt', 'lime', 'paper', 'cyan']

// Four panels in a row. Click one and it opens wide to show its languages and tools.
export default function Skills() {
  const [activeId, setActiveId] = useState(skillGroups[0].id)

  return (
    <section id="skills" className="section section-dark skills">
      <span className="decor decor-ring decor-spin" data-speed="-70" style={{ left: '3%', top: '8%' }} aria-hidden="true" />
      <span className="decor decor-star decor-spin" data-speed="80" style={{ right: '5%', bottom: '6%' }} aria-hidden="true" />
      <div className="wrap">
        <h2 className="display-lg">What I work with</h2>
        <p className="section-sub">Click a panel to open it.</p>

        <div className="rail" role="tablist" aria-label="Skill groups">
          {skillGroups.map((g, i) => {
            const Icon = getIcon(g.icon)
            const on = g.id === activeId
            return (
              <button
                key={g.id}
                type="button"
                role="tab"
                aria-selected={on}
                className={`pane pane-${tones[i % tones.length]}${on ? ' is-on' : ''}`}
                onClick={() => setActiveId(g.id)}
              >
                <span className="pane-closed">
                  <Icon size={34} strokeWidth={1.8} />
                  <span className="pane-vert">{g.title}</span>
                </span>
                <span className="pane-open">
                  <Icon size={40} strokeWidth={1.6} />
                  <span className="pane-title">{g.title}</span>
                  <span className="pane-blurb">{g.blurb}</span>
                  {on && (
                    <motion.span className="pane-chips" variants={stagger(0.045)} initial="hidden" animate="show">
                      {g.items.map((item) => (
                        <motion.span key={item} variants={chipIn} className="pane-chip">{item}</motion.span>
                      ))}
                    </motion.span>
                  )}
                </span>
              </button>
            )
          })}
        </div>
      </div>
    </section>
  )
}
