// ── Upcoming events ─────────────────────────────────────────────────────────
// This is the chapter calendar. To add or change an event, edit the list below —
// the Events page renders it automatically, keeps it sorted by date, and hides
// events once they've passed. No Google Calendar or external setup needed.
//
//   date:        'YYYY-MM-DD'  (required)
//   time:        free text shown as-is, e.g. '5:00–6:30 PM' (optional)
//   title:       event name (required)
//   location:    room / place, e.g. 'Baskin Engineering 152' (optional)
//   description: a sentence or two (optional)
export interface UpcomingEvent {
  date: string
  time?: string
  title: string
  location?: string
  description?: string
}

export const upcomingEvents: UpcomingEvent[] = [
  // Example (copy this, remove the slashes, and edit):
  // {
  //   date: '2027-01-20',
  //   time: '6:00-7:00 PM',
  //   title: 'General Meeting',
  //   location: 'Room name',
  //   description: 'One or two sentences about the event.',
  // },
]

// The kinds of events the chapter runs, listed under the calendar.
export interface RegularEvent {
  title: string
  description: string
}

export const regularEvents: RegularEvent[] = [
  {
    title: 'Industry Talks',
    description:
      'Engineers and recruiters visit campus to talk about their careers, their projects, and hiring.',
  },
  {
    title: 'Professional Development Workshops',
    description: 'Sessions on things like resumes, interviews, and applying to graduate school.',
  },
  {
    title: 'NEST',
    description:
      'NEST is a Tau Beta Pi engineering competition where members design solutions to challenges that benefit people. Dates will be posted here when they are set.',
  },
  {
    title: 'Alumni Socials',
    description: 'Get-togethers with Tau Beta Pi alumni and members from other universities.',
  },
]
