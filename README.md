# Filippo Riva — Portfolio

Bilingual static Astro site. Plain CSS, Markdown projects, no UI framework or browser dependencies.

## Develop and check

Use Node.js **24 LTS** (or 22.23.4+) and work on `dev`; production uses `main`.

```sh
npm ci
npm run dev       # normally http://localhost:4321
npm test          # build + dependency-free checks of all routes, languages, and local links
npm run preview   # serve the last build
```

Stop servers with `Ctrl+C`. Rebuild before previewing changes. `npm run build` alone generates `dist/`.

## Where to edit

- `src/pages/[...locale]/` — shared Home, project listing, and project detail templates.
- `src/layouts/Layout.astro` — document metadata, top navigation, language switch, and shared footer.
- `src/components/PhiLogo.astro` — SVG, session-only intro, and click-to-replay easter egg, in one place.
- `src/styles/` — `global.css` for shared layout/palette, `home.css` for Home, `projects.css` for project pages.
- `src/scripts/` — project top-bar scrolling, Home parallax, and mascot greeting dismissal.
- `src/data/site.ts` — name, email, and GitHub.
- `src/i18n/ui.ts` — interface copy, localized dates, and base-aware URLs.
- `src/content/projects/{en,it}/` — project Markdown; schema in `src/content.config.ts`, helpers in `src/lib/projects.ts`.
- `src/assets/artwork/` — original artwork and extracted poses. Keep these sources; only imported artwork is published as optimized WebP.

### Pages and behavior

English lives at `/`; Italian at `/it/`. The language switch preserves the current page, without redirects or cookies.

Home shows the illustration, a small name above **“A few things I’ve built.”**, About me, sharp-cornered ARCO and My Shelfie cards with a small “View all projects” link below the Projects heading, and footer. The English headline is shared intentionally. Edit the sample bio in `aboutDescription`. The opaque content scrolls over a fixed scene and headline; the artwork drifts upward by at most 32px. Stable `lvh` sizing prevents mobile address-bar collapse from zooming the scene; reduced motion disables the drift.

Images use high-quality responsive WebP. Cover-aware size hints account for the portrait crop and high-density screens; generation never upscales the originals. A genuinely sharper Retina/4K banner needs a higher-resolution source.

The top bar stays visible on Home; project pages hide it on downward scroll and reveal it on upward scroll or keyboard focus. The phi intro plays once per browser-tab session. Clicking the existing mark erases/redraws it without resetting that session; reduced motion stays static. Mini-Phi’s localized greeting appears on hover/focus and dismisses with Escape. Navigation and the finished logo still work without JavaScript.

### Projects

Copy an existing Markdown file into **both** language folders with the same simple, hyphenated filename. For example, `en/example.md` and `it/example.md` create `/projects/example/` and `/it/projects/example/`.

Required frontmatter: `title`, `shortTitle`, `summary`, `startDate`, `endDate`, `keywords`, `color`. `url` is optional. Dates use `YYYY-MM`; colors are `sage`, `clay`, `slate`, or `ochre`. Keep dates, keywords, colors, and repository URLs consistent across translations; translate titles, summaries, and prose.

Projects sort newest first by start date. Missing translations or invalid metadata fail the build. Home features ARCO (master’s thesis) and My Shelfie (bachelor’s thesis), with a small link to the full list. Project details have a back-link at the top, not a duplicate at the bottom.

For Markdown images, use `public/images/` with descriptive alt text. If hosting below a subpath, prefix manually authored image/link URLs with that subpath.

### Thesis presentation

`/slides/` (or `/it/slides/`) lists every folder in `public/slides/` containing an `index.html`, using the folder name as its label. Add a folder and rebuild to update the list.

`public/slides/arco/index.html` is served at `/slides/arco/index.html`, linked from both ARCO project pages. Use the explicit `index.html` URL so it works in Astro’s dev server as well as production. Update it with the deck’s `index.html`, compiled `dist/`, `assets/`, and `LICENSE`; keep their relative paths. Speaker notes are intentionally included. Do not copy the development checkout or `node_modules/`. The thesis presentation source remains separate from this website.

## Private remote development

Copy `.env.example` to ignored `.env` and set `LOCAL_DEV_HOSTNAME` to your private hostname, without a protocol or port. Restart the server after changes. This allowlist is not authentication; use trusted-network/Tailscale access controls.

```sh
npm run dev -- --host <your-tailscale-ip>
```

Open `http://<your-hostname>:4321` from an authorized device. For trusted LAN access, use `npm run dev -- --host`.

Keep real hostnames out of source/docs and `.env.example`. `.env` is loaded by the config only, not published. Do not upload it to Cloudflare.

## Deploy

`wrangler.jsonc` serves `dist/` through the **webpage** Cloudflare Worker. No Astro server adapter is needed.

Cloudflare Git build settings:

- Production branch: `main`; root: repository root.
- Build: `npm run build`; deploy: `npx wrangler deploy`.
- Environment: `NODE_VERSION=24`. Keep dev dependencies enabled for pinned Wrangler.

Review on `dev` before merging to `main`. Account, domain, and Git/branch integration are configured in the Cloudflare dashboard, not this repository.

Validate locally **without publishing** using `npm run build && npx wrangler deploy --dry-run`. Other static hosts can serve `dist/` after `npm ci && npm run build`.

Set `site` in `astro.config.mjs` to the public URL for canonical/alternate links. For subpath hosting, also set `base`, e.g. `/portfolio`. To check an existing subpath build, run `SITE_BASE=/portfolio node --test tests/*.test.mjs`.
