// Big-picture numbers about Tau Beta Pi nationally, shown on the Home page.
export interface Stat {
  value: string
  label: string
}

export const nationalStats: Stat[] = [
  { value: '654,198', label: 'Total members initiated since 1885' },
  { value: '250', label: 'Collegiate chapters nationwide' },
  { value: '$810,000', label: 'Scholarship money awarded every year' },
  { value: '16', label: 'Districts across the country' },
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
      'The association awards about $810,000 in scholarships each year — $2,000 for a full year of study — plus graduate fellowships of up to $10,000 for members continuing on.',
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
