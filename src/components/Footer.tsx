import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <img src={`${import.meta.env.BASE_URL}logo-mark.png`} alt="" className="footer-mark" />
          <div>
            <strong>Tau Beta Pi — CA Alpha Delta Chapter</strong>
            <p>Baskin School of Engineering, University of California, Santa Cruz</p>
          </div>
        </div>

        <nav aria-label="Footer" className="footer-links">
          <Link to="/">Home</Link>
          <Link to="/about">About &amp; Partnerships</Link>
          <Link to="/events">Events</Link>
          <Link to="/resources">Resources</Link>
          <Link to="/media">Media</Link>
        </nav>

        <div className="footer-contact">
          <a href="mailto:tbp-ucsc@ucsc.edu">tbp-ucsc@ucsc.edu</a>
          <a href="https://www.tbp.org/" target="_blank" rel="noreferrer">
            National TBP →
          </a>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} Tau Beta Pi, CA Alpha Delta Chapter. Chapter installed March 8, 2008.</span>
      </div>
    </footer>
  )
}
