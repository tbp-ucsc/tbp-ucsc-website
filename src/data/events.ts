// The kinds of events the chapter runs, listed under the calendar on the
// Events page. Actual dates live in the chapter's Google Calendar, not here.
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
      'NEST is a Tau Beta Pi engineering competition where members design solutions to challenges that benefit people. Dates will be on the calendar when they are set.',
  },
  {
    title: 'Alumni Socials',
    description: 'Get-togethers with Tau Beta Pi alumni and members from other universities.',
  },
]
