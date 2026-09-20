import PageHero from '../components/PageHero'
import { resourceSections } from '../data/resources'
import { useDocumentTitle } from '../hooks/useDocumentTitle'

export default function Resources() {
  useDocumentTitle('Resources')
  return (
    <>
      <PageHero
        title="Resources"
        subtitle="Scholarships, career tools, and information from the national Tau Beta Pi organization and UCSC."
      />

      <section className="section">
        <div className="container narrow">
          {resourceSections.map((section) => (
            <div key={section.heading} className="link-group">
              <h2>{section.heading}</h2>
              <p className="muted">{section.blurb}</p>
              <ul className="link-list">
                {section.links.map((link) => (
                  <li key={link.label}>
                    <a href={link.href} target="_blank" rel="noreferrer">
                      {link.label} <span aria-hidden="true">↗</span>
                    </a>
                    <p>{link.description}</p>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </>
  )
}
