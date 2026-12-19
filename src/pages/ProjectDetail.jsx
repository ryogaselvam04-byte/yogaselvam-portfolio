import { Link, useNavigate, useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, Github } from 'lucide-react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import { getIcon } from '../components/icons'
import { links, projects } from '../data/portfolio'
import NotFound from './NotFound'

export default function ProjectDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const index = projects.findIndex((p) => p.id === id)
  if (index === -1) return <NotFound />

  const p = projects[index]
  const prev = projects[(index - 1 + projects.length) % projects.length]
  const next = projects[(index + 1) % projects.length]
  const Icon = getIcon(p.icon)

  return (
    <>
      <Navbar solid />
      <motion.div key={id} className="route-wipe" initial={{ scaleY: 1 }} animate={{ scaleY: 0 }} transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }} aria-hidden="true" />
      <main className="detail" style={{ '--accent': p.accent }}>
        <div className="wrap detail-wrap">
          <button type="button" className="back" onClick={() => navigate('/', { state: { scrollTo: 'projects' } })}>
            <ArrowLeft size={18} /> All projects
          </button>

          <motion.header className="detail-head" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45 }}>
            <div className="detail-icon"><Icon size={54} strokeWidth={1.3} /></div>
            <div>
              <p className="detail-cat">{p.category}</p>
              <h1 className="display-lg">{p.title}</h1>
              <p className="detail-sub">{p.subtitle}</p>
            </div>
          </motion.header>

          <div className="detail-grid">
            <div>
              <h2 className="display-xs">About this project</h2>
              <p className="detail-text">{p.description}</p>
              <h2 className="display-xs">Highlights</h2>
              <ul className="detail-list">
                {p.highlights.map((h) => <li key={h}>{h}</li>)}
              </ul>
            </div>
            <aside className="detail-aside">
              <h2 className="display-xs">Built with</h2>
              <ul className="tags tags-lg">
                {p.stack.map((s) => <li key={s}>{s}</li>)}
              </ul>
              <a className="btn btn-lime" href={p.repo || links.github} target="_blank" rel="noreferrer">
                <Github size={17} /> View on GitHub
              </a>
            </aside>
          </div>

          <nav className="detail-nav" aria-label="More projects">
            <Link to={`/project/${prev.id}`}><ArrowLeft size={18} /> {prev.title}</Link>
            <Link to={`/project/${next.id}`}>{next.title} <ArrowRight size={18} /></Link>
          </nav>
        </div>
      </main>
      <Footer />
    </>
  )
}
