import type { UpcomingEvent } from '../data/events'

// Parse a 'YYYY-MM-DD' string as a local date (avoids UTC off-by-one).
function parseLocalDate(d: string): Date {
  const [y, m, day] = d.split('-').map(Number)
  return new Date(y, m - 1, day)
}

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

// Build a "add to Google Calendar" link (all-day on the event date).
function googleCalendarLink(e: UpcomingEvent): string {
  const start = e.date.replace(/-/g, '')
  const next = parseLocalDate(e.date)
  next.setDate(next.getDate() + 1)
  const end = `${next.getFullYear()}${String(next.getMonth() + 1).padStart(2, '0')}${String(
    next.getDate(),
  ).padStart(2, '0')}`
  const details = [e.time, e.description].filter(Boolean).join(' — ')
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: e.title,
    dates: `${start}/${end}`,
    details,
    location: e.location ?? '',
  })
  return `https://calendar.google.com/calendar/render?${params.toString()}`
}

export default function UpcomingEvents({ events }: { events: UpcomingEvent[] }) {
  // Keep events from today onward, soonest first.
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  const upcoming = events
    .filter((e) => parseLocalDate(e.date) >= today)
    .sort((a, b) => parseLocalDate(a.date).getTime() - parseLocalDate(b.date).getTime())

  if (upcoming.length === 0) {
    return (
      <p className="muted empty-events">
        No upcoming events are scheduled right now — check back soon!
      </p>
    )
  }

  return (
    <ul className="upcoming">
      {upcoming.map((e, i) => {
        const d = parseLocalDate(e.date)
        return (
          <li key={i}>
            <span className="date-badge" aria-hidden="true">
              <span className="m">{MONTHS[d.getMonth()]}</span>
              <span className="d">{d.getDate()}</span>
            </span>
            <div className="event-body">
              <p className="event-title">{e.title}</p>
              <p className="event-meta">
                {d.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
                {e.time && <> · {e.time}</>}
                {e.location && <> · {e.location}</>}
              </p>
              {e.description && <p>{e.description}</p>}
              <a href={googleCalendarLink(e)} target="_blank" rel="noreferrer" className="add-cal">
                Add to Google Calendar →
              </a>
            </div>
          </li>
        )
      })}
    </ul>
  )
}
