// Big-picture numbers about Tau Beta Pi nationally, shown on the Home page.
export interface Stat {
  value: string
  label: string
}

export const nationalStats: Stat[] = [
  { value: '654,198', label: 'Total members initiated since 1885' },
  { value: '250+', label: 'Collegiate chapters nationwide' },
  { value: '$10,000', label: 'Graduate fellowships, up to 32 awarded yearly' },
  { value: '~250', label: '$2,000 scholarships awarded each year' },
]

// Chapter benefits highlighted on the Home page.
export interface Benefit {
  title: string
  description: string
}

export const benefits: Benefit[] = [
  {
    title: 'Scholarships & Fellowships',
    description:
      'Up to 32 fellowships of $10,000 for graduate study and roughly 250 scholarships of $2,000 for your senior year — awarded by the national association each year.',
  },
  {
    title: 'Career Assistance',
    description:
      'Tau Beta talks, national job boards, and job fairs connect members with employers who recognize the honor.',
  },
  {
    title: 'Exclusive Discounts',
    description:
      'Member pricing on computers, FE & PE exam prep materials, travel, hotels, and even home mortgages.',
  },
  {
    title: 'Lifelong Network',
    description:
      'Leadership and professional-development training plus a community of dedicated high achievers that lasts well beyond graduation.',
  },
]
