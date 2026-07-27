// Regular events the chapter runs most quarters, plus NEST project dates.
// The "Current events" section on the Events page embeds a live Google Calendar;
// this list describes the recurring programming.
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

// Replace with the chapter's public Google Calendar embed URL. Find it under
// Calendar Settings → Integrate calendar → "Public URL to this calendar" /
// "Embed code" once the calendar is set to public.
export const googleCalendarEmbedUrl =
  'https://calendar.google.com/calendar/embed?src=en.usa%23holiday%40group.v.calendar.google.com&ctz=America%2FLos_Angeles'
