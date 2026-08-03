import PageHero from '../components/PageHero'
import { regularEvents, googleCalendarEmbedUrl } from '../data/events'
import { useDocumentTitle } from '../hooks/useDocumentTitle'

export default function Events() {
  useDocumentTitle('Events')
  return (
    <>
      <PageHero
        eyebrow="Events"
        title="What's happening this quarter"
        subtitle="A live calendar of current events, plus the programming we run all year."
      />

      {/* Current events — live Google Calendar */}
      <section className="section">
        <div className="container">
          <h2 className="center">Current events</h2>
          <p className="center narrow-block muted">
            Our chapter calendar updates automatically as we add events. Add it to your own Google
            Calendar to stay in the loop.
          </p>
          <div className="calendar-embed">
            <iframe
              title="TBP UCSC chapter calendar"
              src={googleCalendarEmbedUrl}
              loading="lazy"
            />
          </div>
        </div>
      </section>

      {/* Regular events */}
      <section className="section section-alt">
        <div className="container">
          <h2 className="center">Regular events</h2>
          <p className="center narrow-block muted">
            Programming we offer almost every quarter, plus NEST project dates announced each term.
          </p>
          <div className="event-grid">
            {regularEvents.map((e) => (
              <article key={e.title} className="event-card">
                <span className={`event-tag tag-${e.category.replace(/\s+/g, '-').toLowerCase()}`}>
                  {e.category}
                </span>
                <h3>{e.title}</h3>
                <p>{e.description}</p>
                <p className="event-cadence">{e.cadence}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
