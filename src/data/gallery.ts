// Event photos and video archives for the Media page and the Home gallery strip.
// Drop image files into /public/images and reference them as
// "images/your-file.jpg". Until real photos are added, entries with no `src`
// render as labeled placeholders so the layout is easy to preview.
export interface GalleryItem {
  caption: string
  src?: string
}

export const galleryItems: GalleryItem[] = [
  { caption: 'Fall initiation ceremony' },
  { caption: 'Industry talk — guest speaker' },
  { caption: 'Résumé & interview workshop' },
  { caption: 'NEST outreach event' },
  { caption: 'Alumni social' },
  { caption: 'General member meeting' },
  { caption: 'FE exam prep session' },
  { caption: 'End-of-year banquet' },
]

export interface VideoItem {
  title: string
  // YouTube/Vimeo embed URL, e.g. "https://www.youtube.com/embed/VIDEO_ID"
  embedUrl?: string
  note?: string
}

export const videoArchive: VideoItem[] = [
  { title: 'Chapter highlight reel', note: 'Video archive coming soon.' },
  { title: 'Industry talk recording', note: 'Video archive coming soon.' },
]
