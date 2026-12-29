// Photos and videos for the Media page, newest first.
// To add a photo: put the file in public/images, then add an entry below.
//   caption: the text shown under the photo
//   alt:     a short description of the photo for screen readers
export interface GalleryItem {
  src: string
  caption: string
  alt: string
}

export const galleryItems: GalleryItem[] = [
  {
    src: 'images/initiation.jpg',
    caption: 'Our most recent initiation',
    alt: 'About thirty chapter members in business attire standing on the steps outside Baskin Engineering, with redwoods behind them',
  },
]

// The Video section only appears once there is at least one video here.
export interface VideoItem {
  title: string
  embedUrl: string // e.g. 'https://www.youtube.com/embed/VIDEO_ID'
}

export const videoArchive: VideoItem[] = []
