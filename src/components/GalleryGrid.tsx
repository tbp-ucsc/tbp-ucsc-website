import type { GalleryItem } from '../data/gallery'

// Event photos. Each one links to the full-size image.
export default function GalleryGrid({ items }: { items: GalleryItem[] }) {
  return (
    <div className="gallery-grid">
      {items.map((item) => {
        const src = `${import.meta.env.BASE_URL}${item.src}`
        return (
          <figure key={item.src}>
            <a href={src}>
              <img src={src} alt={item.alt} loading="lazy" />
            </a>
            <figcaption>{item.caption}</figcaption>
          </figure>
        )
      })}
    </div>
  )
}
