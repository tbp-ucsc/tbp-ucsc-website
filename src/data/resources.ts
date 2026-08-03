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
    blurb: 'As members, we can tap into national funding at every stage of our engineering studies — here’s what to apply for.',
    links: [
      {
        label: 'Scholarships',
        href: 'https://www.tbp.org/scholarships.cfm',
        description: 'Apply as a senior for a $2,000 award ($1,000 for a partial year) toward your engineering studies.',
      },
      {
        label: 'Fellowships',
        href: 'https://www.tbp.org/fellowships.cfm',
        description: 'Heading to grad school? We can apply for $10,000 fellowships in any engineering discipline.',
      },
      {
        label: 'Loans & Grants',
        href: 'https://www.tbp.org/loans-and-grants.cfm',
        description: 'Emergency and educational loans and grants we can turn to when we need a hand.',
      },
    ],
  },
  {
    heading: 'Career & Professional Development',
    blurb: 'The tools we point our members to for the job hunt, exam prep, and everyday member perks.',
    links: [
      {
        label: 'Engineering Futures',
        href: 'https://www.tbp.org/engineering-futures.cfm',
        description: 'Free professional-skills sessions we encourage members to take — people management, teamwork, and communication.',
      },
      {
        label: 'Career Assistance',
        href: 'https://www.tbp.org/career-assistance.cfm',
        description: 'The national job board and career resources we use to connect members and alumni with employers.',
      },
      {
        label: 'Member Benefits & Discounts',
        href: 'https://www.tbp.org/member-benefits.cfm',
        description: 'Perks we enjoy as members — discounts on computers, FE/PE prep, travel, hotels, and even home mortgages.',
      },
    ],
  },
  {
    heading: 'National Organization',
    blurb: 'Get to know Tau Beta Pi beyond our CA Alpha Delta chapter.',
    links: [
      {
        label: 'TBP National Website',
        href: 'https://www.tbp.org/',
        description: 'Our parent organization, founded at Lehigh University in 1885.',
      },
      {
        label: 'The Bent (magazine)',
        href: 'https://www.tbp.org/bent.cfm',
        description: 'TBP’s flagship magazine — chapter news and features from across the country, including ours.',
      },
      {
        label: 'Collegiate Chapters',
        href: 'https://www.tbp.org/collegiate-chapters.cfm',
        description: 'Meet the other 249 chapters we’re part of nationwide.',
      },
      {
        label: 'NEST — STEM Outreach',
        href: 'https://tbpnest.wixsite.com/home',
        description: 'The national New Experiences in STEM Teaching program behind the outreach we run for local students.',
      },
    ],
  },
  {
    heading: 'UC Santa Cruz',
    blurb: 'Home resources for engineering students here at Baskin.',
    links: [
      {
        label: 'Baskin School of Engineering',
        href: 'https://engineering.ucsc.edu/',
        description: 'Programs, advising, and news from our engineering school.',
      },
      {
        label: 'UCSC Engineering Advising',
        href: 'https://undergrad.soe.ucsc.edu/advising',
        description: 'Undergraduate advising, degree planning, and academic support here on campus.',
      },
    ],
  },
]
