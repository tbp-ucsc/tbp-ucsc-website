import { CHAPTER_EMAIL } from '../data/contact'

// The chapter's public Google Calendar. Events are added in Google Calendar by
// anyone with edit access to the chapter account; nothing here needs changing.
function embedUrl(mode: 'MONTH' | 'AGENDA') {
  const params = new URLSearchParams({
    src: CHAPTER_EMAIL,
    ctz: 'America/Los_Angeles',
    mode,
    showTitle: '0',
    showPrint: '0',
    showCalendars: '0',
    showTz: '0',
  })
  return `https://calendar.google.com/calendar/embed?${params}`
}

// Month grid on larger screens, agenda on phones where a grid is unreadable.
// The hidden one is lazy, so only the visible calendar loads.
export default function ChapterCalendar() {
  return (
    <>
      <iframe
        className="calendar calendar-month"
        title="Chapter events calendar, month view"
        src={embedUrl('MONTH')}
        loading="lazy"
      />
      <iframe
        className="calendar calendar-agenda"
        title="Chapter events calendar, agenda view"
        src={embedUrl('AGENDA')}
        loading="lazy"
      />
    </>
  )
}
