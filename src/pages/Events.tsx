import PageHero from '../components/PageHero'
import { regularEvents, googleCalendarEmbedUrl } from '../data/events'
import { useDocumentTitle } from '../hooks/useDocumentTitle'

export default function Events() {
  useDocumentTitle('Events')
  return (
    <>
      <PageHero
        title="Events"
        subtitle="Our live calendar, plus the programming we run through the year."
      />

      {/* Current events — live Google Calendar */}
      <section className="section">
        <div className="container narrow">
          <h2>Current events</h2>
          <p>
            Here’s what’s coming up. The calendar updates as we add events — add it to your own
            Google Calendar to stay in the loop.
          </p>
          <div className="calendar-embed">
            <iframe title="TBP UCSC chapter calendar" src={googleCalendarEmbedUrl} loading="lazy" />
          </div>
        </div>
      </section>

      {/* Regular events */}
      <section className="section section-alt">
        <div className="container narrow">
          <h2>What we run each quarter</h2>
          <p>
            A few things you can count on most quarters, plus our NEST outreach dates (announced each
            term):
          </p>
          <ul className="event-list">
            {regularEvents.map((e) => (
              <li key={e.title}>
                <span className={`event-tag tag-${e.category.replace(/\s+/g, '-').toLowerCase()}`}>
                  {e.category}
                </span>
                <h3>{e.title}</h3>
                <p>{e.description}</p>
                <p className="event-cadence">{e.cadence}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  )
}
