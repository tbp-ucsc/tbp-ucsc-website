// Current officer board. Edit this list each year. The Officers section on the
// About page renders directly from it. `major`, `email` and `photo` are optional;
// a gray silhouette is shown when there is no photo.
export interface Officer {
  name: string
  role: string
  major?: string
  email?: string
  photo?: string // e.g. 'images/jane-doe.jpg' (put the file in public/images)
}

export const currentYear = '2026–2027'

export const officers: Officer[] = [
  { name: 'TBD', role: 'President' },
  { name: 'TBD', role: 'Vice President' },
  { name: 'TBD', role: 'Treasurer' },
  { name: 'TBD', role: 'Secretary' },
  { name: 'TBD', role: 'Events Coordinator' },
  { name: 'TBD', role: 'Outreach & Industry Chair' },
]

// Past boards, most recent first. Add a new entry each spring.
export interface PastBoard {
  year: string
  members: { name: string; role: string }[]
}

export const pastBoards: PastBoard[] = [
  {
    year: '2025–2026',
    members: [
      { name: 'TBD', role: 'President' },
      { name: 'TBD', role: 'Vice President' },
      { name: 'TBD', role: 'Treasurer' },
      { name: 'TBD', role: 'Secretary' },
    ],
  },
]
