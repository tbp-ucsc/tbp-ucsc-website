import PageHero from '../components/PageHero'
import GalleryGrid from '../components/GalleryGrid'
import { galleryItems, videoArchive } from '../data/gallery'
import { useDocumentTitle } from '../hooks/useDocumentTitle'

export default function Media() {
  useDocumentTitle('Media')
  return (
    <>
      <PageHero
        title="Media"
        subtitle="Photos and video from our talks, workshops, socials, and outreach."
      />

      {/* Photo gallery */}
      <section className="section">
        <div className="container">
          <h2>Photo gallery</h2>
          <p className="muted">
            We’re still gathering photos from our events — real pictures will go here soon.
          </p>
          <GalleryGrid items={galleryItems} />
        </div>
      </section>

      {/* Video archive */}
      <section className="section section-alt">
        <div className="container">
          <h2>Video archive</h2>
          <div className="video-grid">
            {videoArchive.map((v) => (
              <div key={v.title} className="video-card">
                {v.embedUrl ? (
                  <div className="video-embed">
                    <iframe
                      title={v.title}
                      src={v.embedUrl}
                      loading="lazy"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  </div>
                ) : (
                  <div className="video-placeholder" aria-hidden="true">
                    <span>▶</span>
                  </div>
                )}
                <h3>{v.title}</h3>
                {v.note && <p className="muted">{v.note}</p>}
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
