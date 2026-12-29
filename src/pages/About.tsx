import { CHAPTER_EMAIL } from '../data/contact'
import { officers, pastBoards, currentYear, type Officer } from '../data/officers'
import { useDocumentTitle } from '../hooks/useDocumentTitle'

function OfficerCard({ o }: { o: Officer }) {
  return (
    <li>
      {o.photo ? (
        <img src={`${import.meta.env.BASE_URL}${o.photo}`} alt="" />
      ) : (
        <svg viewBox="0 0 100 100" aria-hidden="true">
          <rect width="100" height="100" fill="#e4e4e4" />
          <circle cx="50" cy="38" r="18" fill="#a3a3a3" />
          <path d="M14 100c0-24 16-36 36-36s36 12 36 36z" fill="#a3a3a3" />
        </svg>
      )}
      <strong>{o.name}</strong>
      <span>{o.role}</span>
      {o.major && <span>{o.major}</span>}
      {o.email && <a href={`mailto:${o.email}`}>{o.email}</a>}
    </li>
  )
}

export default function About() {
  useDocumentTitle('About & Partnerships')
  return (
    <div className="container page">
      <h1>About &amp; Partnerships</h1>

      <h2>Our Chapter</h2>
      <p>
        We are the California Alpha Delta chapter of Tau Beta Pi, installed at UC Santa Cruz on March
        8, 2008. We assist the Baskin School of Engineering community by promoting excitement about
        engineering, encouraging cooperation, and sharing an understanding of good engineering
        practice.
      </p>
      <p>
        We host industry talks, professional development workshops, and socials with alumni and other
        universities. We also take part in NEST, a Tau Beta Pi engineering competition, and help
        members find fellowship programs.
      </p>

      <h2>Partnerships and Industry Connects</h2>
      <p>
        Industry Connects brings engineers and recruiters to campus to meet Baskin students.
        Companies can work with us by giving a talk, sponsoring an event, or recruiting our members.
        If you are interested, email us at{' '}
        <a href={`mailto:${CHAPTER_EMAIL}?subject=TBP%20UCSC%20Partnership`}>{CHAPTER_EMAIL}</a>.
      </p>

      <h2>Frequently Asked Questions</h2>
      <h3>Who can join?</h3>
      <p>
        Engineering juniors in the top eighth of their class and seniors in the top fifth, who also
        show exemplary character.
      </p>
      <h3>How do I join?</h3>
      <p>
        We send invitations to eligible students twice a year. If you accept, you become a member at
        our initiation.
      </p>
      <h3>What do members get?</h3>
      <p>
        Members can apply for national scholarships and fellowships, use Tau Beta Pi’s job board, and
        get discounts on things like FE/PE exam prep and travel. Membership is for life.
      </p>
      <h3>I have another question. Who do I ask?</h3>
      <p>
        Email us at <a href={`mailto:${CHAPTER_EMAIL}`}>{CHAPTER_EMAIL}</a>.
      </p>

      <h2>Officers {currentYear}</h2>
      <ul className="officers">
        {officers.map((o) => (
          <OfficerCard key={o.role} o={o} />
        ))}
      </ul>

      <h2>Past Officers</h2>
      {pastBoards.map((board) => (
        <div key={board.year}>
          <h3>{board.year}</h3>
          <ul>
            {board.members.map((m) => (
              <li key={m.role}>
                {m.role}: {m.name}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  )
}
