import PageHero from '../components/PageHero'
import { officers, pastBoards, currentYear, type Officer } from '../data/officers'
import { useDocumentTitle } from '../hooks/useDocumentTitle'

function initials(name: string) {
  const parts = name.trim().split(/\s+/)
  if (name === 'TBD' || parts.length === 0) return 'TBP'
  return (parts[0][0] + (parts[parts.length - 1][0] ?? '')).toUpperCase()
}

function OfficerRow({ o }: { o: Officer }) {
  return (
    <li>
      {o.photo ? (
        <img className="roster-photo" src={`${import.meta.env.BASE_URL}${o.photo}`} alt={o.name} />
      ) : (
        <span className="roster-avatar" aria-hidden="true">
          {initials(o.name)}
        </span>
      )}
      <span>
        <span className="roster-name">{o.name}</span>
        <br />
        <span className="roster-role">{o.role}</span>
        {o.major && (
          <>
            <br />
            <span className="roster-major">{o.major}</span>
          </>
        )}
        {o.email && (
          <>
            <br />
            <a href={`mailto:${o.email}`}>{o.email}</a>
          </>
        )}
      </span>
    </li>
  )
}

export default function About() {
  useDocumentTitle('About & Partnerships')
  return (
    <>
      <PageHero
        title="About & Partnerships"
        subtitle="Who we are, what we do, and how to become a member."
      />

      {/* About the chapter */}
      <section className="section">
        <div className="container narrow">
          <h2>About us</h2>
          <p>
            We’re the UC Santa Cruz chapter of Tau Beta Pi, and we work alongside the Baskin School
            of Engineering to promote excitement about engineering, foster cooperation, and share a
            solid understanding of good engineering practice. In practice that means we host industry
            talks, run professional-development workshops, put on alumni socials with other
            universities, take part in the NEST outreach project, and point members toward fellowship
            programs.
          </p>
          <p>
            Our chapter — California Alpha Delta — was installed on March 8, 2008.
          </p>
        </div>
      </section>

      {/* Partnerships / Industry Connects */}
      <section className="section section-alt">
        <div className="container narrow">
          <h2>Partnerships &amp; Industry Connects</h2>
          <p>
            Our Industry Connects program brings engineers and recruiters to campus and links Baskin
            students with the companies that hire them. If your company would like to work with us,
            here are a few ways to get involved:
          </p>
          <ul className="bullet-list">
            <li>
              <strong>Host a talk.</strong> Share your team’s work and career paths with a room of
              high-achieving engineers.
            </li>
            <li>
              <strong>Sponsor an event.</strong> Support workshops, socials, and our NEST outreach
              while building awareness on campus.
            </li>
            <li>
              <strong>Recruit our members.</strong> Connect with students recognized among the very
              top of their engineering class.
            </li>
          </ul>
          <p>
            Interested? <a href="mailto:tbp-ucsc@ucsc.edu?subject=TBP%20UCSC%20Partnership">Email us</a>{' '}
            and we’ll take it from there.
          </p>
        </div>
      </section>

      {/* How to join */}
      <section className="section">
        <div className="container narrow">
          <h2>How to join</h2>
          <p>
            We invite new members twice a year — <strong>juniors in the top eighth</strong> and{' '}
            <strong>seniors in the top fifth</strong> of the engineering class. If you’re eligible,
            we’ll reach out to you directly with an invitation.
          </p>
          <ol className="steps">
            <li>Meet the rank and character requirements as a junior or senior engineer.</li>
            <li>Receive your invitation from the chapter during the fall or spring cycle.</li>
            <li>Complete initiation and join a community of engineers that lasts past graduation.</li>
          </ol>
        </div>
      </section>

      {/* Current officers */}
      <section className="section section-alt">
        <div className="container">
          <h2>Officers</h2>
          <p className="muted">{currentYear}</p>
          <ul className="roster">
            {officers.map((o) => (
              <OfficerRow key={o.role} o={o} />
            ))}
          </ul>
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
      <section className="section section-alt">
        <div className="container narrow">
          <h2>Questions about joining?</h2>
          <p>
            Reach out any time and we’ll point you to the right officer —{' '}
            <a href="mailto:tbp-ucsc@ucsc.edu">tbp-ucsc@ucsc.edu</a>.
          </p>
        </div>
      </section>
    </>
  )
}
