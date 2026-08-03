import { Link } from 'react-router-dom'
import GalleryGrid from '../components/GalleryGrid'
import { nationalStats, benefits } from '../data/stats'
import { galleryItems } from '../data/gallery'
import { useDocumentTitle } from '../hooks/useDocumentTitle'

export default function Home() {
  useDocumentTitle(null)
  return (
    <>
      {/* Hero */}
      <section className="hero">
        <div className="container hero-inner">
          <div className="hero-copy">
            <p className="eyebrow">CA Alpha Delta Chapter · Est. March 8, 2008</p>
            <h1>
              Tau Beta Pi at <span className="accent">UC Santa Cruz</span>
            </h1>
            <p className="lead">
              The nation’s second-oldest honor society — and the only one representing the entire
              engineering profession. We recognize exemplary students at the Baskin School of
              Engineering and foster a spirit of integrity, scholarship, and service.
            </p>
            <div className="hero-actions">
              <Link to="/about" className="btn btn-primary">
                About &amp; How to Join
              </Link>
              <Link to="/events" className="btn btn-ghost">
                Upcoming Events
              </Link>
            </div>
          </div>
          <div className="hero-emblem">
            <img src={`${import.meta.env.BASE_URL}bent.svg`} alt="The Bent — emblem of Tau Beta Pi" />
            <p>“The Bent”</p>
          </div>
        </div>
      </section>

      {/* Intro / general info */}
      <section className="section">
        <div className="container narrow">
          <p className="eyebrow center">Welcome</p>
          <h2 className="center">What is Tau Beta Pi?</h2>
          <p>
            Tau Beta Pi is the only engineering honor society representing individuals from every
            engineering discipline. The Association was founded at Lehigh University in 1885, making
            it the second-oldest honor society in the United States. It was established to mark those
            who have conferred honor upon their Alma Mater by distinguished scholarship and exemplary
            character as students in engineering, or by their attainments as alumni — and to foster a
            spirit of liberal culture in engineering colleges.
          </p>
          <p>
            We provide leadership and professional-development training for engineering students and
            alumni members. Plus, lifelong alumni involvement cultivates a community of dedicated
            high achievers.
          </p>
        </div>
      </section>

      {/* National stats */}
      <section className="section section-alt">
        <div className="container">
          <p className="eyebrow center">By the numbers</p>
          <h2 className="center">A nationwide community</h2>
          <div className="stats-grid">
            {nationalStats.map((s) => (
              <div key={s.label} className="stat-card">
                <span className="stat-value">{s.value}</span>
                <span className="stat-label">{s.label}</span>
              </div>
            ))}
          </div>
          <p className="center muted">
            Tau Beta Pi spans 250 collegiate chapters across 16 districts nationwide. Explore the{' '}
            <a href="https://www.tbp.org/districts.cfm" target="_blank" rel="noreferrer">
              district map
            </a>{' '}
            or browse initiated members in{' '}
            <a href="https://bents.tbp.org/" target="_blank" rel="noreferrer">
              The Bent database
            </a>
            .
          </p>
        </div>
      </section>

      {/* Benefits */}
      <section className="section">
        <div className="container">
          <p className="eyebrow center">Membership</p>
          <h2 className="center">Benefits of joining TBP</h2>
          <div className="benefit-grid">
            {benefits.map((b) => (
              <div key={b.title} className="benefit-card">
                <h3>{b.title}</h3>
                <p>{b.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery strip */}
      <section className="section section-alt">
        <div className="container">
          <p className="eyebrow center">Life in the chapter</p>
          <h2 className="center">Event gallery</h2>
          <GalleryGrid items={galleryItems.slice(0, 4)} />
          <p className="center">
            <Link to="/media" className="btn btn-ghost">
              See more in Media →
            </Link>
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="cta">
        <div className="container cta-inner">
          <div>
            <h2>Think you qualify?</h2>
            <p>
              We invite students of exemplary character and academic achievement twice a year —
              Juniors in the top eighth and Seniors in the top fifth of the engineering class.
            </p>
          </div>
          <Link to="/about" className="btn btn-primary">
            Learn how to join
          </Link>
        </div>
      </section>
    </>
  )
}
