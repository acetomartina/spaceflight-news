import { Link } from 'react-router-dom'
import { FaRocket } from 'react-icons/fa'

function MyNavbar() {
  return (
   <nav className="navbar navbar-expand-lg navbar-dark py-3 sticky-top glass-navbar">      
    <div className="container">
        <Link className="navbar-brand fw-bold fs-4 text-white" to="/">
          <>
         <FaRocket className="me-2 mb-1" />
        Spaceflight
          </>
        </Link>

        <span className="badge rounded-pill bg-light text-dark px-3 py-2">
          TypeScript Project
        </span>
      </div>
    </nav>
  )
}

export default MyNavbar