import { Link } from 'react-router-dom'
import { nationalStats, benefits } from '../data/stats'
import { useDocumentTitle } from '../hooks/useDocumentTitle'

export default function Home() {
  useDocumentTitle(null)
  return (
    <>
      {/* Intro — logo + plain welcome */}
      <section className="home-hero">
        <div className="container home-hero-inner">
          <img
            className="home-logo"
            src={`${import.meta.env.BASE_URL}logo-mark.png`}
            alt="Tau Beta Pi, CA Alpha Delta chapter seal — the Bent and Sammy the Slug"
          />
          <div className="home-hero-text">
            <h1>Tau Beta Pi at UC Santa Cruz</h1>
            <p className="home-tagline">
              California Alpha Delta Chapter · Baskin School of Engineering
            </p>
            <p className="home-lead">
              Welcome! We’re the UC Santa Cruz chapter of Tau Beta Pi, the national engineering
              honor society. We recognize students from every engineering major at Baskin, and we
              get together through the year for industry talks, workshops, tutoring, and STEM
              outreach.
            </p>
            <p>
              <Link to="/about">About us &amp; how to join →</Link>
            </p>
          </div>
        </div>
      </section>

      {/* What is TBP */}
      <section className="section">
        <div className="container narrow">
          <h2>What is Tau Beta Pi?</h2>
          <p>
            Tau Beta Pi is the only engineering honor society that represents the whole profession —
            every discipline, not just one. It was founded at Lehigh University in 1885, which makes
            it the second-oldest honor society in the country. It exists to recognize engineers who
            have earned it through strong scholarship and character, and to build a community that
            lasts well past graduation.
          </p>
          <p>
            Our chapter was installed on March 8, 2008. Today more than 654,000 people have been
            initiated nationwide.
          </p>
        </div>
      </section>

      {/* Quick facts — plain, not stat cards */}
      <section className="section section-alt">
        <div className="container narrow">
          <h2>Tau Beta Pi, nationwide</h2>
          <ul className="facts">
            {nationalStats.map((s) => (
              <li key={s.label}>
                <strong>{s.value}</strong> — {s.label.toLowerCase()}
              </li>
            ))}
          </ul>
          <p className="muted">
            You can explore the{' '}
            <a href="https://www.tbp.org/districts.cfm" target="_blank" rel="noreferrer">
              district map
            </a>{' '}
            or look up initiated members in{' '}
            <a href="https://bents.tbp.org/" target="_blank" rel="noreferrer">
              The Bent database
            </a>
            .
          </p>
        </div>
      </section>

      {/* What members get — plain list, not cards */}
      <section className="section">
        <div className="container narrow">
          <h2>What members get</h2>
          <ul className="member-list">
            {benefits.map((b) => (
              <li key={b.title}>
                <strong>{b.title}.</strong> {b.description}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Joining — plain closing, no colored CTA band */}
      <section className="section section-alt">
        <div className="container narrow">
          <h2>Think you might qualify?</h2>
          <p>
            We invite new members twice a year — juniors in the top eighth and seniors in the top
            fifth of the engineering class. If that might be you, we’d love to have you. Head to{' '}
            <Link to="/about">About &amp; how to join</Link> for the details, or{' '}
            <a href="mailto:tbp-ucsc@ucsc.edu">email us</a> with any questions.
          </p>
          <p className="muted">Photos from our events will be posted on the Media page soon.</p>
        </div>
      </section>
    </>
  )
}
