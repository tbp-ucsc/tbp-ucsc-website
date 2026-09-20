# Website Manager — Task List

Welcome! The site is built and structured so you can update almost everything by
editing plain data files in `src/data/` — no need to touch the page components.
After any change, run `npm run dev` to preview locally; pushing to `main` deploys
automatically once GitHub Pages is set to the "GitHub Actions" source (see the
last section).

Tasks are grouped by priority. Most are **content** the chapter needs to supply —
right now those spots hold placeholders.

---

## 🔴 High priority — placeholder content to replace

- [ ] **Real officer board.** `src/data/officers.ts` → every officer is currently
  `TBD`. Add real names, majors, and (optionally) emails for the **2026–2027**
  board. Add headshots to `public/images/` and set each officer's `photo`
  (e.g. `photo: 'images/jane-doe.jpg'`); without a photo a monogram is shown.
- [ ] **Past officers.** Same file, `pastBoards` → fill in the **2025–2026** board
  (also all `TBD`). Add a new entry each spring as boards roll over.
- [ ] **Real chapter contact email.** The address `tbp-ucsc@ucsc.edu` is a
  **placeholder** and appears in several places: `src/components/Footer.tsx`, the
  "Partner with us" and "Contact the chapter" buttons in `src/pages/About.tsx`,
  and the President entry in `officers.ts`. Replace it everywhere with the real
  chapter email. *(Note: the "Partner with us" button just opens an email to this
  address with the subject "TBP UCSC Partnership" — it does not link to a page.)*
- [ ] **Upcoming events.** `src/data/events.ts` → `upcomingEvents` currently holds
  a few example events. Edit that list to add/change real events (date, time,
  title, location, description). The Events page renders them automatically,
  keeps them sorted, hides past ones, and adds an "Add to Google Calendar" link
  to each — no external calendar setup needed.
- [ ] **NEST dates.** `src/data/events.ts` → the NEST entry says "dates TBA".
  Update with real dates each quarter.

## 🟡 Medium priority — media & branding

- [ ] **Event photos.** `src/data/gallery.ts` → all 8 gallery items are labeled
  placeholders. Drop real photos in `public/images/` and set each item's `src`.
  Keep the `caption` **descriptive** — it doubles as the image's alt text for
  screen readers.
- [ ] **Video archive.** Same file, `videoArchive` → replace the "coming soon"
  entries with real YouTube/Vimeo embed URLs (`embedUrl`).
- [ ] **Official logo / emblem.** `public/bent.svg` is a stylized placeholder. The
  reference site (tbp.soe.ucsc.edu) uses the Baskin Engineering + TBP lockup —
  swap in the official artwork (used in the navbar, footer, hero, and favicon).
- [ ] **Real partnerships.** `src/pages/About.tsx` → the Partnerships / Industry
  Connects cards are generic. Add actual partner companies (and logos) if the
  chapter wants to showcase them.
- [ ] **Social media links.** The old site linked Instagram. Consider adding the
  chapter's Instagram / other socials to the footer (`src/components/Footer.tsx`).

## 🟢 Low priority — polish

- [ ] **Section accent labels ("eyebrows").** Small labels like "By the numbers"
  currently render **dark gray** instead of the intended gold, because
  `.section p` overrides `.eyebrow` in `src/index.css`. Heads-up: the gold used
  elsewhere (`#f1b521`/`#d99f10`) **fails contrast on white**, so if you want these
  to be an accent, use navy (`--blue`) or a darkened gold — don't just switch them
  to the bright gold. The current gray is accessible; changing it is optional.
- [ ] **"Skip to content" link.** Optional accessibility nicety for keyboard users.

---

## ♿ Accessibility status (WCAG 2.1 AA)

Audited with **axe-core** across all five pages. Already fixed in code:

- ✅ Unique labels on the two `<nav>` landmarks (Primary / Footer).
- ✅ Inline body links are underlined (distinguishable without color — 1.4.1).
- ✅ Per-page `<title>`s (2.4.2) via `src/hooks/useDocumentTitle.ts`.
- ✅ Color contrast passes. *(axe reports ~8–13 contrast "violations" per page,
  but all are **false positives** — light text on the dark navy hero/footer that
  axe can't read through CSS gradients. Verified manually.)*

**Your part:** when you add real **officer photos** and **gallery images**, give
them meaningful alt text (gallery captions are used as alt text automatically, so
keep captions descriptive), and add a `title`/`aria-label` to any new embeds.

---

## 🚀 Deployment (one-time, needs a repo admin)

The build + deploy workflow is ready, but GitHub Pages must use the **GitHub
Actions** source. If the live site is blank, an org admin needs to:

1. Repo → **Settings → Pages → Build and deployment → Source → "GitHub Actions"**.
2. **Actions** tab → latest "Deploy to GitHub Pages" run → **Re-run all jobs**.

Live URL: https://tbp-ucsc.github.io/tbp-ucsc-website/
