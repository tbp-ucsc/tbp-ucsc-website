import type { UpcomingEvent } from '../data/events'

// Parse a 'YYYY-MM-DD' string as a local date (avoids UTC off-by-one).
function parseLocalDate(d: string): Date {
  const [y, m, day] = d.split('-').map(Number)
  return new Date(y, m - 1, day)
}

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

// `compact` drops descriptions and calendar links, for the box on the Home page.
export default function UpcomingEvents({
  events,
  compact = false,
}: {
  events: UpcomingEvent[]
  compact?: boolean
}) {
  // Keep events from today onward, soonest first.
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  const upcoming = events
    .filter((e) => parseLocalDate(e.date) >= today)
    .sort((a, b) => parseLocalDate(a.date).getTime() - parseLocalDate(b.date).getTime())

  if (upcoming.length === 0) {
    return <p>There are no upcoming events at this time. Please check back later!</p>
  }

  return (
    <ul className="upcoming">
      {upcoming.map((e) => (
        <li key={e.date + e.title}>
          <strong>{e.title}</strong>
          <br />
          {parseLocalDate(e.date).toLocaleDateString('en-US', {
            weekday: 'long',
            month: 'long',
            day: 'numeric',
          })}
          {e.time && <>, {e.time}</>}
          {e.location && (
            <>
              <br />
              {e.location}
            </>
          )}
          {!compact && (
            <>
              {e.description && <p>{e.description}</p>}
              <a href={googleCalendarLink(e)}>Add to Google Calendar</a>
            </>
          )}
        </li>
      ))}
    </ul>
  )
}
