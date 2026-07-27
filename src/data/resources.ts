// Curated links pulled from the Tau Beta Pi National website and UCSC. Grouped
// into sections so the Resources page can render tidy cards.
export interface ResourceLink {
  label: string
  href: string
  description: string
}

export interface ResourceSection {
  heading: string
  blurb: string
  links: ResourceLink[]
}

export const resourceSections: ResourceSection[] = [
  {
    heading: 'Scholarships & Fellowships',
    blurb: 'National financial support for TBP members at every stage of study.',
    links: [
      {
        label: 'TBP Scholarships',
        href: 'https://www.tbp.org/memb/ScholarshipInfo.cfm',
        description: 'Roughly 250 awards of $2,000 for a member’s senior year of engineering study.',
      },
      {
        label: 'TBP Fellowships',
        href: 'https://www.tbp.org/memb/FellowshipInfo.cfm',
        description: 'Up to 32 fellowships of $10,000 for a year of graduate study in any engineering discipline.',
      },
    ],
  },
  {
    heading: 'Career & Professional Development',
    blurb: 'Job resources, exam prep, and member discounts from the national association.',
    links: [
      {
        label: 'Engineering Futures',
        href: 'https://www.tbp.org/prodev/efdesc.cfm',
        description: 'Free professional-skills sessions on people management, teamwork, and communication.',
      },
      {
        label: 'TBP Career Center',
        href: 'https://www.tbp.org/off/careerCenter.cfm',
        description: 'Job board, career assistance, and hiring connections for members and alumni.',
      },
      {
        label: 'Member Discounts',
        href: 'https://www.tbp.org/memb/discounts.cfm',
        description: 'Exclusive discounts on computers, FE/PE test prep, travel, hotels, and home mortgages.',
      },
    ],
  },
  {
    heading: 'National Organization',
    blurb: 'Learn more about Tau Beta Pi beyond the CA Alpha Delta chapter.',
    links: [
      {
        label: 'TBP National Website',
        href: 'https://www.tbp.org/',
        description: 'The home of the Tau Beta Pi Association, founded at Lehigh University in 1885.',
      },
      {
        label: 'The Bent (magazine)',
        href: 'https://www.tbp.org/pubs/theBent.cfm',
        description: 'The association’s flagship publication, including chapter news and features.',
      },
      {
        label: 'Find a Collegiate Chapter',
        href: 'https://www.tbp.org/off/chapterList.cfm',
        description: 'Directory of all 250+ collegiate chapters across the United States.',
      },
    ],
  },
  {
    heading: 'UC Santa Cruz',
    blurb: 'Home resources for engineering students at the Baskin School.',
    links: [
      {
        label: 'Baskin School of Engineering',
        href: 'https://engineering.ucsc.edu/',
        description: 'Programs, advising, and news from UCSC’s engineering school.',
      },
      {
        label: 'UCSC Engineering Advising',
        href: 'https://undergrad.soe.ucsc.edu/advising',
        description: 'Undergraduate advising, degree planning, and academic support.',
      },
    ],
  },
]
