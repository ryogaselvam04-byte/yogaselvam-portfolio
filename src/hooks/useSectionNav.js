import { useCallback } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'

// Smooth-scroll to a section on the home page; from any other route go home first.
export default function useSectionNav() {
  const navigate = useNavigate()
  const { pathname } = useLocation()

  return useCallback(
    (id) => {
      const scroll = () => {
        const el = document.getElementById(id)
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }
      if (pathname === '/') scroll()
      else navigate('/', { state: { scrollTo: id } })
    },
    [navigate, pathname],
  )
}
