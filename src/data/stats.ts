// Big-picture numbers about Tau Beta Pi nationally, shown on the Home page.
export interface Stat {
  value: string
  label: string
}

export const nationalStats: Stat[] = [
  { value: '654,198', label: 'members initiated since 1885' },
  { value: '250', label: 'collegiate chapters nationwide' },
  { value: '$810,000', label: 'in scholarships awarded every year' },
  { value: '16', label: 'districts across the country' },
]
