import type { GalleryItem } from '../data/gallery'

// Renders event photos, falling back to a labeled placeholder tile when an
// item has no image yet.
export default function GalleryGrid({ items }: { items: GalleryItem[] }) {
  return (
    <div className="gallery-grid">
      {items.map((item, i) => (
        <figure key={i} className="gallery-item">
          {item.src ? (
            <img src={`${import.meta.env.BASE_URL}${item.src}`} alt={item.caption} loading="lazy" />
          ) : (
            <div className="gallery-placeholder" aria-hidden="true">
              <span>Photo</span>
            </div>
          )}
          <figcaption>{item.caption}</figcaption>
        </figure>
      ))}
    </div>
  )
}
