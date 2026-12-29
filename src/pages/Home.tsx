import { Link } from 'react-router-dom'
import UpcomingEvents from '../components/UpcomingEvents'
import { CHAPTER_EMAIL, INSTAGRAM_URL } from '../data/contact'
import { upcomingEvents } from '../data/events'
import { nationalStats } from '../data/stats'
import { useDocumentTitle } from '../hooks/useDocumentTitle'

export default function Home() {
  useDocumentTitle(null)
  return (
    <>
      <div className="banner">
        <img
          src={`${import.meta.env.BASE_URL}images/initiation-banner.jpg`}
          width={1830}
          height={850}
          alt="Chapter members on the steps outside Baskin Engineering at our most recent initiation"
        />
      </div>

      <div className="container page home-columns">
        <div>
          <h1>Tau Beta Pi, California Alpha Delta Chapter</h1>
          <p>
            Welcome to the UC Santa Cruz chapter of Tau Beta Pi, the engineering honor society. We
            recognize students from every engineering major at the Baskin School of Engineering, and
            during the year we host industry talks, workshops, and socials.
          </p>
          <p>
            Twice a year we invite juniors in the top eighth and seniors in the top fifth of the
            engineering class to join. See <Link to="/about">About &amp; Partnerships</Link> for how
            it works.
          </p>

          <h2>What is Tau Beta Pi?</h2>
          <p>
            Tau Beta Pi was founded at Lehigh University in 1885 and is the second-oldest honor
            society in the country. It recognizes students from all engineering disciplines for their
            scholarship and character. Our chapter was installed on March 8, 2008.
          </p>

          <h2>Tau Beta Pi Nationwide</h2>
          <ul>
            {nationalStats.map((s) => (
              <li key={s.label}>
                {s.value} {s.label}
              </li>
            ))}
          </ul>
          <p>
            See the <a href="https://www.tbp.org/districts.cfm">district map</a>, or{' '}
            <a href="https://bents.tbp.org/">a map of Bent monuments</a> on campuses around the
            country.
          </p>
        </div>

        <aside>
          <section className="box">
            <h2>Upcoming Events</h2>
            <UpcomingEvents events={upcomingEvents} compact />
            <p>
              <Link to="/events">All events</Link>
            </p>
          </section>
          <section className="box">
            <h2>Contact Us</h2>
            <p>
              <a href={`mailto:${CHAPTER_EMAIL}`}>{CHAPTER_EMAIL}</a>
              <br />
              <a href={INSTAGRAM_URL}>@taubetapi.ucsc on Instagram</a>
            </p>
            <p>Members can email us for an invite to our Discord server.</p>
          </section>
        </aside>
      </div>
    </>
  )
}
