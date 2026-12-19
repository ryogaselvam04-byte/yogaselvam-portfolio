import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Download, Menu, X } from 'lucide-react'
import { links, navItems, profile } from '../data/portfolio'
import useScrollSpy from '../hooks/useScrollSpy'
import useSectionNav from '../hooks/useSectionNav'

const ids = navItems.map((n) => n.id)

export default function Navbar({ solid = false }) {
  const [open, setOpen] = useState(false)
  const goTo = useSectionNav()
  const active = useScrollSpy(ids, !solid)

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  const go = (id) => {
    setOpen(false)
    goTo(id)
  }

  return (
    <header className="nav">
      <div className="nav-pill">
        <Link to="/" className="brand" onClick={() => setOpen(false)} aria-label={`${profile.name} home`}>
          <i>
            <svg viewBox="0 0 64 64" width="16" height="16" aria-hidden="true">
              <path d="M16 16l16 20 16-20M32 36v18" stroke="#d4ff3f" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            </svg>
          </i>
          {profile.name}
        </Link>

        <nav className="nav-links" aria-label="Primary">
          {navItems.map((n) => {
            const on = active === n.id && !solid
            return (
              <button key={n.id} type="button" className={`nav-link${on ? ' is-active' : ''}`} onClick={() => go(n.id)}>
                {on && <motion.span layoutId="nav-bubble" className="nav-bubble" transition={{ type: 'spring', stiffness: 420, damping: 34 }} />}
                <span>{n.label}</span>
              </button>
            )
          })}
        </nav>

        <a className="btn btn-lime nav-resume" href={links.resume} download="Yogaselvam_R_Resume.pdf">
          <Download size={16} /> Resume
        </a>

        <button type="button" className="nav-burger" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen((v) => !v)}>
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            className="nav-sheet"
            initial={{ clipPath: 'circle(0% at 90% 4%)' }}
            animate={{ clipPath: 'circle(150% at 90% 4%)' }}
            exit={{ clipPath: 'circle(0% at 90% 4%)' }}
            transition={{ duration: 0.55, ease: [0.76, 0, 0.24, 1] }}
          >
            {navItems.map((n, i) => (
              <motion.button
                key={n.id}
                type="button"
                className={`nav-sheet-link${active === n.id && !solid ? ' is-active' : ''}`}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.25 + 0.05 * i, duration: 0.4 }}
                onClick={() => go(n.id)}
              >
                {n.label}
              </motion.button>
            ))}
            <a className="btn btn-lime" href={links.resume} download="Yogaselvam_R_Resume.pdf">
              <Download size={16} /> Download resume
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
