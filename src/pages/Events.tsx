import ChapterCalendar from '../components/ChapterCalendar'
import { regularEvents } from '../data/events'
import { useDocumentTitle } from '../hooks/useDocumentTitle'

export default function Events() {
  useDocumentTitle('Events')
  return (
    <div className="container page">
      <h1>Events</h1>

      <h2>Calendar</h2>
      <ChapterCalendar />

      <h2>What We Do</h2>
      {regularEvents.map((e) => (
        <div key={e.title}>
          <h3>{e.title}</h3>
          <p>{e.description}</p>
        </div>
      ))}
    </div>
  )
}
