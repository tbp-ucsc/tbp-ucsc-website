# Tau Beta Pi — CA Alpha Delta Chapter (UC Santa Cruz)

Official website for the Tau Beta Pi Engineering Honor Society, **CA Alpha Delta
Chapter** at the Baskin School of Engineering, UC Santa Cruz.

Built with **React + TypeScript + Vite** and deployed to **GitHub Pages**.

🔗 **Live site:** https://tbp-ucsc.github.io/tbp-ucsc-website/

## Pages

| Page | What's on it |
| --- | --- |
| **Home** | What TBP is, national stats, membership benefits, event gallery, join CTA |
| **About & Partnerships** | About the UCSC chapter, Industry Connects partnerships, how to join (qualifications), current officer board, past officers, contact |
| **Events** | Live Google Calendar of current events + recurring programming (industry talks, workshops, NEST, socials) |
| **Resources** | Curated links from the national TBP org and UCSC (scholarships, fellowships, career tools) |
| **Media** | Event photo gallery and video archive |

## Local development

```bash
npm install
npm run dev      # start the dev server (http://localhost:5173)
npm run build    # type-check + production build to ./dist
npm run preview  # preview the production build locally
```

## Editing content

Most content lives in typed data files under `src/data/` so you don't have to
touch the components:

- `officers.ts` — current board + past officers (update each year)
- `events.ts` — recurring events **and the Google Calendar embed URL**
- `resources.ts` — resource links grouped into sections
- `stats.ts` — national statistics and membership benefits
- `gallery.ts` — event photos (drop files in `public/images/`) and video embeds

## Deployment

Every push to `main` triggers `.github/workflows/deploy.yml`, which builds the
site and publishes `./dist` to GitHub Pages.

**One-time setup:** in the repo, go to **Settings → Pages → Build and deployment**
and set **Source** to **GitHub Actions**.
