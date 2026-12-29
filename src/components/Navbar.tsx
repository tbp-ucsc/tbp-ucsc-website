import { Link, NavLink } from 'react-router-dom'

const links = [
  { to: '/', label: 'Home', end: true },
  { to: '/about', label: 'About & Partnerships' },
  { to: '/events', label: 'Events' },
  { to: '/resources', label: 'Resources' },
  { to: '/media', label: 'Media' },
]

export default function Navbar() {
  return (
    <header>
      <div className="masthead">
        <div className="container">
          <Link to="/" className="brand">
            <img src={`${import.meta.env.BASE_URL}logo-mark.png`} alt="" />
            <span>
              <strong>Tau Beta Pi</strong>
              <span className="brand-sub">UC Santa Cruz</span>
            </span>
          </Link>
        </div>
      </div>
      <nav aria-label="Primary" className="navbar">
        <ul>
          {links.map((l) => (
            <li key={l.to}>
              <NavLink to={l.to} end={l.end}>
                {l.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
