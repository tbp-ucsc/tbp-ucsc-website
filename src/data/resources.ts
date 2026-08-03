// Curated links pulled from the Tau Beta Pi National website (tbp.org) and UCSC.
// Every href below was verified to resolve (HTTP 200) as of Aug 2026 — update
// them if the national site reorganizes. Grouped into sections so the Resources
// page can render tidy cards.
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
    heading: 'Scholarships, Awards & Financial Support',
    blurb: 'National financial support for TBP members at every stage of study.',
    links: [
      {
        label: 'Scholarships',
        href: 'https://www.tbp.org/scholarships.cfm',
        description: '$2,000 awards ($1,000 for a partial year) for a member’s senior year of engineering study.',
      },
      {
        label: 'Fellowships',
        href: 'https://www.tbp.org/fellowships.cfm',
        description: '$10,000 fellowships for a year of graduate study in any engineering discipline.',
      },
      {
        label: 'Loans & Grants',
        href: 'https://www.tbp.org/loans-and-grants.cfm',
        description: 'Emergency and educational loan and grant programs available to members.',
      },
    ],
  },
  {
    heading: 'Career & Professional Development',
    blurb: 'Job resources, exam prep, and member discounts from the national association.',
    links: [
      {
        label: 'Engineering Futures',
        href: 'https://www.tbp.org/engineering-futures.cfm',
        description: 'Free professional-skills sessions on people management, teamwork, and communication.',
      },
      {
        label: 'Career Assistance',
        href: 'https://www.tbp.org/career-assistance.cfm',
        description: 'Job board, career resources, and hiring connections for members and alumni.',
      },
      {
        label: 'Member Benefits & Discounts',
        href: 'https://www.tbp.org/member-benefits.cfm',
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
        href: 'https://www.tbp.org/bent.cfm',
        description: 'The association’s flagship publication, including chapter news and features.',
      },
      {
        label: 'Collegiate Chapters',
        href: 'https://www.tbp.org/collegiate-chapters.cfm',
        description: 'Directory of all 250 collegiate chapters across the United States.',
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
