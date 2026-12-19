import { useEffect } from 'react'
import { HashRouter, Route, Routes, useLocation } from 'react-router-dom'
import Home from './pages/Home'
import ProjectDetail from './pages/ProjectDetail'
import NotFound from './pages/NotFound'
import JadeChatbot from './components/JadeChatbot'
import Cursor from './components/Cursor'
import ScrollProgress from './components/ScrollProgress'

// Scroll to top on route change, unless a section target was requested.
function ScrollManager() {
  const { pathname, state } = useLocation()
  useEffect(() => {
    if (state && state.scrollTo) return
    window.scrollTo(0, 0)
  }, [pathname, state])
  return null
}

export default function App() {
  // HashRouter: works on GitHub Pages and any static host without server rewrites.
  return (
    <HashRouter>
      <ScrollManager />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/project/:id" element={<ProjectDetail />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <JadeChatbot />
      <Cursor />
      <ScrollProgress />
    </HashRouter>
  )
}
