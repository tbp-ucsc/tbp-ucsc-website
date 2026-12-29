import { Link } from 'react-router-dom'
import { CHAPTER_EMAIL, INSTAGRAM_URL } from '../data/contact'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <p>
          <Link to="/">Home</Link> | <a href={`mailto:${CHAPTER_EMAIL}`}>{CHAPTER_EMAIL}</a> |{' '}
          <a href={INSTAGRAM_URL}>Instagram</a>
        </p>
        <p>
          Copyright © {new Date().getFullYear()} Tau Beta Pi, California Alpha Delta Chapter
        </p>
        <p>
          <a href="https://www.tbp.org/">Tau Beta Pi Nationals</a> |{' '}
          <a href="https://engineering.ucsc.edu/">Baskin School of Engineering</a>
        </p>
      </div>
    </footer>
  )
}
