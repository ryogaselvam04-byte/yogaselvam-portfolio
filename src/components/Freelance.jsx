import { useState } from 'react'
import { motion } from 'framer-motion'
import { Mail, MessageCircle } from 'lucide-react'
import zMark from '../assets/icons/zcoders-mark.svg'
import { freelance, links } from '../data/portfolio'
import { getIcon } from './icons'

// Card flips on hover (mouse), on tap (touch) and on keyboard focus.
function FlipCard({ s }) {
  const [flip, setFlip] = useState(false)
  const Icon = getIcon(s.icon)
  const touch = () => window.matchMedia('(hover: none)').matches

  return (
    <li className="flip-wrap">
      <motion.button
        type="button"
        className="flip"
        data-cursor="Flip"
        animate={{ rotateY: flip ? 180 : 0 }}
        transition={{ type: 'spring', stiffness: 160, damping: 18 }}
        onPointerEnter={(e) => { if (e.pointerType === 'mouse') setFlip(true) }}
        onPointerLeave={(e) => { if (e.pointerType === 'mouse') setFlip(false) }}
        onFocus={() => setFlip(true)}
        onBlur={() => setFlip(false)}
        onClick={() => { if (touch()) setFlip((f) => !f) }}
        aria-label={`${s.title}. ${s.text}`}
      >
        <span className="flip-face flip-front">
          <Icon size={42} strokeWidth={1.4} />
          <span className="flip-title">{s.title}</span>
          <span className="flip-hint">Hover or tap</span>
        </span>
        <span className="flip-face flip-back">
          <span className="flip-title">{s.title}</span>
          <span className="flip-text">{s.text}</span>
        </span>
      </motion.button>
    </li>
  )
}

export default function Freelance() {
  return (
    <section id="freelance" className="section freelance">
      <span className="decor decor-plus decor-cyan decor-spin" data-speed="-80" style={{ right: '5%', top: '8%' }} aria-hidden="true" />
      <span className="decor decor-ring decor-cyan" data-speed="70" style={{ right: '12%', bottom: '10%' }} aria-hidden="true" />
      <div className="z-grid" aria-hidden="true" />
      <div className="wrap">
        <div className="z-brand">
          <img src={zMark} alt="" width="84" height="84" />
          <div>
            <p className="z-name">Z<span>CODERS</span></p>
            <p className="z-tag">{freelance.tagline}</p>
          </div>
        </div>

        <h2 className="display-lg z-title">Need something built? Hire me as a freelancer.</h2>
        <p className="section-sub z-sub">{freelance.intro}</p>

        <ul className="flip-grid">
          {freelance.services.map((s) => <FlipCard key={s.title} s={s} />)}
        </ul>

        <h3 className="display-md z-process-title">How a project runs</h3>
        <ol className="z-process">
          {freelance.process.map((step, i) => (
            <li key={step.title}>
              <span className="z-step">{i + 1}</span>
              <strong>{step.title}</strong>
              <p>{step.text}</p>
            </li>
          ))}
        </ol>

        <div className="z-cta">
          <a className="btn btn-cyan" href={links.whatsapp} target="_blank" rel="noreferrer"><MessageCircle size={17} /> Message on WhatsApp</a>
          <a className="btn btn-cyan-ghost" href={links.email}><Mail size={17} /> Send an email</a>
        </div>
      </div>
    </section>
  )
}
