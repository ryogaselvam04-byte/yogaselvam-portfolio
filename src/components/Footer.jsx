import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react'
import { links, navItems, profile } from '../data/portfolio'
import useSectionNav from '../hooks/useSectionNav'

export default function Footer({ onReplayIntro }) {
  const goTo = useSectionNav()
  return (
    <footer className="footer">
      <div className="wrap footer-inner">
        <div>
          <p className="footer-name">{profile.name}</p>
          <p className="muted">{profile.title}. Freelance as ZCODERS.</p>
        </div>
        <nav className="footer-nav" aria-label="Footer">
          {navItems.map((n) => (
            <button key={n.id} type="button" onClick={() => goTo(n.id)}>{n.label}</button>
          ))}
        </nav>
        <div className="footer-social">
          <a href={links.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={19} /></a>
          <a href={links.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={19} /></a>
          <a href={links.email} aria-label="Email"><Mail size={19} /></a>
          <button type="button" className="to-top" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} aria-label="Back to top">
            <ArrowUp size={19} />
          </button>
        </div>
      </div>
      <div className="wrap footer-bottom">
        <p>© {new Date().getFullYear()} {profile.fullName}. All rights reserved.</p>
        {onReplayIntro && <button type="button" className="link-btn" onClick={onReplayIntro}>Replay intro</button>}
      </div>
      <p className="footer-giant" aria-hidden="true">{profile.name}</p>
    </footer>
  )
}
