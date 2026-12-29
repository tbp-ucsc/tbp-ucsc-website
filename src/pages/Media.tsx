import GalleryGrid from '../components/GalleryGrid'
import { galleryItems, videoArchive } from '../data/gallery'
import { useDocumentTitle } from '../hooks/useDocumentTitle'

export default function Media() {
  useDocumentTitle('Media')
  return (
    <div className="container page">
      <h1>Media</h1>

      <h2>Photos</h2>
      <GalleryGrid items={galleryItems} />

      {videoArchive.length > 0 && (
        <>
          <h2>Videos</h2>
          {videoArchive.map((v) => (
            <div key={v.embedUrl}>
              <h3>{v.title}</h3>
              <iframe className="video" title={v.title} src={v.embedUrl} loading="lazy" allowFullScreen />
            </div>
          ))}
        </>
      )}
    </div>
  )
}
