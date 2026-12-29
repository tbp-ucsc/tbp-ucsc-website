# Website Manager — Task List

Welcome! The site is built and structured so you can update almost everything by
editing plain data files in `src/data/` — no need to touch the page components.
After any change, run `npm run dev` to preview locally; pushing to `main` deploys
automatically once GitHub Pages is set to the "GitHub Actions" source (see the
last section).

Tasks are grouped by priority. Most are **content** the chapter needs to supply —
right now those spots hold placeholders.

---

## Content still needed

- [ ] **Officers.** `src/data/officers.ts`: everyone on the 2026–2027 and 2025–2026
  boards is `TBD`, and the role titles need confirming. For photos, put files in
  `public/images/` and set `photo`; a gray silhouette shows until then.
- [ ] **Events and NEST dates.** Add them in Google Calendar on the `tbp@ucsc.edu`
  calendar; the Events page shows it live, with no code change. The calendar is
  public, so keep officer-only meetings private or on a separate calendar.
- [ ] **More photos.** `src/data/gallery.ts`: add one entry per photo, with a caption
  and a short `alt` description. When the Home banner photo is replaced, update its
  `alt` text in `src/pages/Home.tsx`.
- [ ] **Videos.** `videoArchive` in the same file. The section stays hidden until
  there is at least one.
- [ ] **Partner companies.** Name real ones in `src/pages/About.tsx` if the chapter
  wants to.

The chapter email and Instagram link are in `src/data/contact.ts`.

## Style

The look is plain on purpose, modeled on UC Berkeley's chapter site: one serif font,
one column, no cards or rounded buttons. Bright gold is only for backgrounds; it is
unreadable as text on white, so headings use `--dark-gold`.

---

## 🚀 Deployment (one-time, needs a repo admin)

The build + deploy workflow is ready, but GitHub Pages must use the **GitHub
Actions** source. If the live site is blank, an org admin needs to:

1. Repo → **Settings → Pages → Build and deployment → Source → "GitHub Actions"**.
2. **Actions** tab → latest "Deploy to GitHub Pages" run → **Re-run all jobs**.

Live URL: https://tbp-ucsc.github.io/tbp-ucsc-website/
