import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'

export default function NotFound() {
  return (
    <>
      <Navbar solid />
      <main className="page-center">
        <h1 className="display-lg">That page does not exist</h1>
        <p className="muted">The link may be old or mistyped.</p>
        <Link className="btn btn-lime" to="/">Back to home</Link>
      </main>
    </>
  )
}
