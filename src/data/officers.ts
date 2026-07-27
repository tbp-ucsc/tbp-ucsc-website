// Current officer board. Edit this list each year — the Officers section on the
// About page renders directly from it. `photo` is optional; when omitted a
// monogram avatar is shown automatically.
export interface Officer {
  name: string
  role: string
  major?: string
  email?: string
  photo?: string
}

export const currentYear = '2025–2026'

export const officers: Officer[] = [
  { name: 'TBD', role: 'President', major: 'Computer Engineering', email: 'tbp-ucsc@ucsc.edu' },
  { name: 'TBD', role: 'Vice President', major: 'Electrical Engineering' },
  { name: 'TBD', role: 'Treasurer', major: 'Computer Science' },
  { name: 'TBD', role: 'Secretary', major: 'Robotics Engineering' },
  { name: 'TBD', role: 'Events Coordinator', major: 'Biomolecular Engineering' },
  { name: 'TBD', role: 'Outreach & Industry Chair', major: 'Technology & Information Management' },
]

// Past boards, most recent first. Add a new entry each spring.
export interface PastBoard {
  year: string
  members: { name: string; role: string }[]
}

export const pastBoards: PastBoard[] = [
  {
    year: '2024–2025',
    members: [
      { name: 'TBD', role: 'President' },
      { name: 'TBD', role: 'Vice President' },
      { name: 'TBD', role: 'Treasurer' },
      { name: 'TBD', role: 'Secretary' },
    ],
  },
  {
    year: '2023–2024',
    members: [
      { name: 'TBD', role: 'President' },
      { name: 'TBD', role: 'Vice President' },
      { name: 'TBD', role: 'Treasurer' },
      { name: 'TBD', role: 'Secretary' },
    ],
  },
]
