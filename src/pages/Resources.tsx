import { resourceSections } from '../data/resources'
import { useDocumentTitle } from '../hooks/useDocumentTitle'

export default function Resources() {
  useDocumentTitle('Resources')
  return (
    <div className="container page">
      <h1>Resources</h1>
      {resourceSections.map((section) => (
        <div key={section.heading}>
          <h2>{section.heading}</h2>
          <p>{section.blurb}</p>
          <ul className="link-list">
            {section.links.map((link) => (
              <li key={link.label}>
                <a href={link.href}>{link.label}</a>: {link.description}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  )
}
