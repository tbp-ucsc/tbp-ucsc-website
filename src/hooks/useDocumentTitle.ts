import { useEffect } from 'react'

const SUFFIX = 'TBP CA Alpha Delta · UC Santa Cruz'

// Set a descriptive, per-page document title (WCAG 2.4.2). Pass the page name;
// the Home page can pass null to use the full brand title on its own.
export function useDocumentTitle(pageName: string | null) {
  useEffect(() => {
    document.title = pageName ? `${pageName} | ${SUFFIX}` : `Tau Beta Pi — ${SUFFIX}`
  }, [pageName])
}
