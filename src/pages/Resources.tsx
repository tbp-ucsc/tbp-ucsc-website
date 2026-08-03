import PageHero from '../components/PageHero'
import { resourceSections } from '../data/resources'
import { useDocumentTitle } from '../hooks/useDocumentTitle'

export default function Resources() {
  useDocumentTitle('Resources')
  return (
    <>
      <PageHero
        eyebrow="Resources"
        title="Resources for members"
        subtitle="Scholarships, career tools, and information gathered from the national Tau Beta Pi organization and UCSC."
      />

      <section className="section">
        <div className="container">
          {resourceSections.map((section) => (
            <div key={section.heading} className="resource-block">
              <div className="resource-heading">
                <h2>{section.heading}</h2>
                <p className="muted">{section.blurb}</p>
              </div>
              <div className="resource-grid">
                {section.links.map((link) => (
                  <a
                    key={link.label}
                    className="resource-card"
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <h3>
                      {link.label} <span aria-hidden="true">↗</span>
                    </h3>
                    <p>{link.description}</p>
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  )
}
