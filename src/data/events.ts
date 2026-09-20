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
  {
    date: '2026-10-08',
    time: '6:00–7:00 PM',
    title: 'Fall General Meeting',
    location: 'Baskin Engineering 152',
    description: 'Kick off the quarter, meet the officers, and hear what we have planned.',
  },
  {
    date: '2026-10-22',
    time: '5:30–6:30 PM',
    title: 'Industry Talk: Careers in Engineering',
    location: 'Engineering 2, Room 180',
    description: 'A guest engineer shares their career path, current projects, and hiring advice.',
  },
  {
    date: '2026-11-05',
    time: '5:00–6:30 PM',
    title: 'Résumé & Interview Workshop',
    location: 'Baskin Engineering 169',
    description: 'Bring a draft résumé and practice technical-interview questions with peers.',
  },
]

// Regular events the chapter runs most quarters, plus NEST project dates.
export interface RegularEvent {
  title: string
  category: 'Industry Talk' | 'Workshop' | 'NEST' | 'Social'
  description: string
  cadence: string
}

export const regularEvents: RegularEvent[] = [
  {
    title: 'Industry Talks',
    category: 'Industry Talk',
    description:
      'Engineers and recruiters from partner companies share their career paths, current projects, and hiring advice with Baskin students.',
    cadence: 'Most quarters',
  },
  {
    title: 'Professional Development Workshops',
    category: 'Workshop',
    description:
      'Hands-on sessions on résumé building, technical interviewing, FE/PE exam prep, and graduate-school applications.',
    cadence: 'Most quarters',
  },
  {
    title: 'NEST Project',
    category: 'NEST',
    description:
      'The chapter’s New Experiences in STEM Teaching outreach — members mentor and run engineering activities for local students. Dates announced each quarter.',
    cadence: 'Quarterly — dates TBA',
  },
  {
    title: 'Alumni & Inter-Chapter Socials',
    category: 'Social',
    description:
      'Mixers with TBP alumni and neighboring California chapters to grow the engineering community beyond UCSC.',
    cadence: 'Once or twice a year',
  },
]
