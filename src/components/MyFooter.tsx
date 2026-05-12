import { FaRocket } from 'react-icons/fa'
import { BsStars } from 'react-icons/bs'


function MyFooter() {
  return (
    <footer className="py-4 mt-5">
      <div className="container">
        <div className="glass-panel rounded-5 p-4 text-center">
          <h5 className="fw-bold text-white mb-3">
             <>
             <FaRocket className="me-2 mb-1" />
             Spaceflight News
             </>
          </h5>

          <p className="text-light opacity-75 mb-3">
            Mini app realizzata con React, TypeScript, Bootstrap e
            Spaceflight News API.
          </p>

          <small className="text-light opacity-50 d-flex justify-content-center align-items-center gap-2">
           Developed by Martina<BsStars />
          </small>
        </div>
      </div>
    </footer>
  )
}

export default MyFooter