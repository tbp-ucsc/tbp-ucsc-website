import PageHero from '../components/PageHero'
import { officers, pastBoards, currentYear, type Officer } from '../data/officers'
import { useDocumentTitle } from '../hooks/useDocumentTitle'

function initials(name: string) {
  const parts = name.trim().split(/\s+/)
  if (name === 'TBD' || parts.length === 0) return 'TBP'
  return (parts[0][0] + (parts[parts.length - 1][0] ?? '')).toUpperCase()
}

function OfficerCard({ o }: { o: Officer }) {
  return (
    <div className="officer-card">
      {o.photo ? (
        <img className="officer-photo" src={`${import.meta.env.BASE_URL}${o.photo}`} alt={o.name} />
      ) : (
        <div className="officer-avatar" aria-hidden="true">
          {initials(o.name)}
        </div>
      )}
      <h3>{o.name}</h3>
      <p className="officer-role">{o.role}</p>
      {o.major && <p className="officer-major">{o.major}</p>}
      {o.email && (
        <a className="officer-email" href={`mailto:${o.email}`}>
          {o.email}
        </a>
      )}
    </div>
  )
}

export default function About() {
  useDocumentTitle('About & Partnerships')
  return (
    <>
      <PageHero
        eyebrow="About & Partnerships"
        title="The CA Alpha Delta Chapter"
        subtitle="Who we are, what we do, and how to become a member."
      />

      {/* About TBP at UCSC */}
      <section className="section">
        <div className="container narrow">
          <h2>About us</h2>
          <p>
            We assist the University of California, Santa Cruz, School of Engineering academic
            community by promoting excitement, fostering cooperation, and communicating an
            understanding of the principles associated with proper engineering practices. We do this
            through hosting industry talks, professional-development workshops, alumni socials with
            other universities, the NEST project, and fellowship programs.
          </p>
        </div>
      </section>

      {/* Partnerships / Industry Connects */}
      <section className="section section-alt">
        <div className="container">
          <h2 className="center">Partnerships &amp; Industry Connects</h2>
          <p className="center narrow-block">
            Our Industry Connects program brings engineers and recruiters to campus and links Baskin
            students with the companies that hire them. Interested in partnering with our chapter —
            hosting a talk, sponsoring an event, or recruiting our members?
          </p>
          <div className="partner-grid">
            <div className="partner-card">
              <h3>Host a Talk</h3>
              <p>Share your team’s work and career paths with a room of high-achieving engineers.</p>
            </div>
            <div className="partner-card">
              <h3>Sponsor an Event</h3>
              <p>Support workshops, socials, and our NEST outreach while building brand awareness.</p>
            </div>
            <div className="partner-card">
              <h3>Recruit Members</h3>
              <p>Connect with students recognized among the very top of their engineering class.</p>
            </div>
          </div>
          <p className="center">
            <a className="btn btn-primary" href="mailto:tbp-ucsc@ucsc.edu?subject=TBP%20UCSC%20Partnership">
              Partner with us
            </a>
          </p>
        </div>
      </section>

      {/* Qualifications / how to join */}
      <section className="section">
        <div className="container narrow">
          <h2>Qualifications — how to join</h2>
          <p>
            We invite students of exemplary character and academic achievement to join Tau Beta Pi
            twice a year, including <strong>Juniors in the top eighth</strong> and{' '}
            <strong>Seniors in the top fifth</strong> of the engineering class. Eligible students are
            contacted directly with an invitation each initiation cycle.
          </p>
          <div className="join-steps">
            <div className="join-step">
              <span className="step-num">1</span>
              <p>Meet the rank and character requirements as a junior or senior engineer.</p>
            </div>
            <div className="join-step">
              <span className="step-num">2</span>
              <p>Receive your invitation from the chapter during the fall or spring cycle.</p>
            </div>
            <div className="join-step">
              <span className="step-num">3</span>
              <p>Complete initiation and join a lifelong community of engineers.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Current officers */}
      <section className="section section-alt">
        <div className="container">
          <h2 className="center">Board of Officers</h2>
          <p className="center muted">{currentYear}</p>
          <div className="officer-grid">
            {officers.map((o) => (
              <OfficerCard key={o.role} o={o} />
            ))}
          </div>
        </div>
      </section>

      {/* Past officers */}
      <section className="section">
        <div className="container narrow">
          <h2>Past officers</h2>
          {pastBoards.map((board) => (
            <div key={board.year} className="past-board">
              <h3>{board.year}</h3>
              <ul className="past-list">
                {board.members.map((m) => (
                  <li key={m.role}>
                    <span className="past-role">{m.role}</span>
                    <span className="past-name">{m.name}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section className="cta">
        <div className="container cta-inner">
          <div>
            <h2>Questions about joining?</h2>
            <p>Reach out to the chapter and we’ll point you to the right officer.</p>
          </div>
          <a className="btn btn-primary" href="mailto:tbp-ucsc@ucsc.edu">
            Contact the chapter
          </a>
        </div>
      </section>
    </>
  )
}
