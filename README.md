# karthikeyan.os

The portfolio of **Karthikeyan Mahendran**, built to feel like a running production system.
Sections are services with status pills, version tags and live latency probes. Experience reads
as a deployment history and skills as a dependency graph. A Kafka-style event stream logs what
the visitor does.

**Stack:** Next.js 15 (App Router) · TypeScript (strict) · hand-written CSS Modules + design
tokens · Framer Motion · GSAP ScrollTrigger · Lenis · d3-force · cmdk ·
KaTeX · Resend · Vercel Analytics.

## Quick start

```bash
npm install
cp .env.example .env.local   # every variable is optional
npm run dev                  # http://localhost:3000
```

| Script             | What it does                                      |
| ------------------ | ------------------------------------------------- |
| `npm run dev`      | Dev server (Turbopack)                            |
| `npm run build`    | Production build                                  |
| `npm start`        | Serve the production build                        |
| `npm run check`    | Typecheck, ESLint, Stylelint and a Prettier check |
| `npm run lint:css` | Stylelint: tokens only, no hard-coded colours     |
| `npm run format`   | Prettier write                                    |

## Environment variables

| Variable               | Required    | Purpose                                                                                                                                                                                                    |
| ---------------------- | ----------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL` | Recommended | Canonical URL for metadata, the sitemap and the OG image. Falls back to Vercel's production URL.                                                                                                           |
| `RESEND_API_KEY`       | No          | Enables the contact form. Without it, the form opens a pre-filled `mailto:`.                                                                                                                               |
| `CONTACT_TO_EMAIL`     | No          | Inbox for contact messages. Defaults to the email in `content/profile.ts`.                                                                                                                                 |
| `CONTACT_FROM_EMAIL`   | No          | Verified Resend sender, e.g. `Portfolio <hello@your-domain.com>`.                                                                                                                                          |
| `GITHUB_TOKEN`         | No          | A fine-grained token with public read access. Raises rate limits and enables the full-year contribution calendar and pinned repos. Without it, the panel uses public events from roughly the last 90 days. |

## Project structure

```
app/                 layout (fonts, metadata, JSON-LD), page, OG image, sitemap, robots
  actions/contact.ts server action (Resend, with mailto fallback)
  fonts.ts           self-hosted Geist with metric-matched fallbacks
content/             ALL copy and data, typed (profile, experience, projects, skills…)
components/
  chrome/            navbar, boot sequence, command palette, event stream, grid
  hero/              heartbeat name reveal (pure CSS), role cycler, 3D product collage
  experience/        git-log timeline (GSAP draw)
  zenohosp/          ZenoHosp live simulation (live/) + multi-tenant architecture explorer
  showcase/          shared kit for product simulations (useSim reducer hook, stage, floatables)
  systems/           project showcases, live/ product simulations, Inspect sheet, demos/
  skills/            d3-force canvas dependency graph
  github/            live GitHub panel (ISR, 6h)
  recruiter/         Recruiter Mode: a single static page
  ui/                Section, StatusPill, Chip, Button, Tabs, Diagram
lib/                 event bus, preferences store, hooks, GitHub client, formatting
styles/tokens.css    every colour, size, radius, shadow, easing and z-index
styles/globals.css   reset and base typography in @layer
```

### Product simulations

Each project runs as a live simulation in its own product UI, using demo data and a pure,
deterministic reducer (`*Sim.ts`). ZenoHosp, MedCord and Influenzo mirror their real apps'
design tokens (`--zh-*`, `--mc-*` and `--inf-*` in `styles/tokens.css`) and fonts (Lexend and
Plus Jakarta Sans). ExamGenius is an illustrative UI (`--eg-*`). A simulation ticks only while
on screen. Reduced motion and Recruiter Mode show a still snapshot, and each simulation
mounts only as it nears the viewport.

### Editing content

Every word on the site lives in `content/*.ts`. Components never hard-code copy. To add a
project, append to `content/projects.ts`. The card, Inspect sheet, command palette and
Recruiter Mode all pick it up automatically.

### Styling rules (enforced)

- No Tailwind and no inline `style={{}}`. ESLint's `react/forbid-dom-props` enforces this.
  The only exceptions are runtime animation values that JS sets on elements, and
  `app/opengraph-image.tsx`, because Satori requires inline styles.
- Never write a colour, z-index, radius, shadow, font size or font family in a component.
  Use a token from `styles/tokens.css`. Stylelint enforces this.

## Performance and accessibility

- **Code-splitting:** the product simulations, skills graph, demos, GSAP, Lenis, palette and
  sheet load on view or on first use.
- **Hero:** the name reveal is pure CSS and the product collage has no WebGL, so the hero
  ships almost no JavaScript.
- **`prefers-reduced-motion`:** no boot sequence, no Lenis, the name and collage appear
  instantly, simulations show a still snapshot, and the counters show their final values.
- **Recruiter Mode:** stored in `localStorage` and applied before first paint, so nothing
  flashes. It never loads GSAP, Lenis or the simulations.
- **Fonts:** self-hosted with `display: optional` and metric-matched fallbacks, so CLS is 0.
- **Text alternatives:** every canvas and SVG visualisation has one. Native `<dialog>` handles
  focus trapping, and the tabs follow the WAI-ARIA pattern.

## Deploy on GitHub Pages (free public URL)

A workflow in `.github/workflows/deploy-pages.yml` builds a static export and publishes it to
**https://karthikeyanmahendran.github.io/portfolio/**. It runs on every push to `main`, every
6 hours (to refresh the GitHub panel) and on demand from the Actions tab.

1. Go to **Settings → Pages** and set **Source** to **GitHub Actions**. This is a one-time step.
2. Push to `main`. The site is live once the "Deploy to GitHub Pages" run goes green.

Static hosting differs from Vercel in three ways:

- **Contact form:** it validates, then opens a pre-filled email instead of sending through
  Resend (`lib/contactStatic.ts` replaces the server action).
- **GitHub panel:** the data refreshes through the scheduled rebuild, not ISR.
- **Security headers:** these are Vercel-only.

To try the Pages build locally:
`GITHUB_PAGES=true NEXT_PUBLIC_BASE_PATH=/portfolio npx next build`, then serve `out/` under
`/portfolio/`.

## Deploy on Vercel

1. Push this repo to GitHub.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repo. The framework is
   detected automatically. Keep the defaults: `npm run build`, Node 20+.
3. Under **Settings → Environment Variables**, add `NEXT_PUBLIC_SITE_URL` and, optionally,
   `RESEND_API_KEY`, `CONTACT_FROM_EMAIL` and `GITHUB_TOKEN`.
4. Under **Analytics**, enable Web Analytics. The `<Analytics />` component only loads on Vercel.
5. Optional: add a custom domain under **Settings → Domains**, then update
   `NEXT_PUBLIC_SITE_URL` and redeploy.
6. Resend: verify your domain in Resend before using it in `CONTACT_FROM_EMAIL`. Until then,
   `onboarding@resend.dev` only delivers to your own Resend account email.
