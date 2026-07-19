# whommohit.com

A permanent, long-term personal digital identity site — built with Astro,
Tailwind CSS, React islands, and Cloudflare Pages.

This repository ships fully populated with realistic **demo content** for a
fictional persona ("Mohit Sharma") so the site is complete and functional
out of the box. See [Replacing Demo Content](#replacing-demo-content) below
for exactly what to edit before going live.

## Tech stack

| Layer | Choice |
|---|---|
| Framework | Astro 4 |
| Styling | Tailwind CSS |
| Language | TypeScript (strict) |
| Interactive islands | React (only where needed) |
| Animation | Framer Motion (inside React islands) |
| Content | Markdown / MDX content collections |
| Hosting | Cloudflare Pages |
| CI | GitHub Actions |
| Analytics | Cloudflare Web Analytics (cookie-free) |
| Bot protection | Cloudflare Turnstile |
| Comments | Giscus (GitHub Discussions) |
| Search | Pagefind (local, no external service) |
| Forms | Cloudflare Pages Functions |
| Icons | lucide-react |
| Package manager | pnpm |

## Prerequisites

- Node.js 20+
- pnpm 9+ (`corepack enable` or `npm install -g pnpm`)

## Local development

```bash
pnpm install
pnpm dev
```

The site runs at `http://localhost:4321` with zero required environment
variables — every integration (GitHub stats, contact form, newsletter,
visitor counter) has a safe fallback when its env var isn't set.

## Available scripts

```bash
pnpm dev             # start local dev server
pnpm build           # type-check, build, and generate the Pagefind search index
pnpm build:noindex   # build without Pagefind (faster, for quick checks)
pnpm check           # TypeScript / Astro diagnostics only
pnpm preview          # preview the production build locally
pnpm lint            # ESLint across .ts/.tsx/.astro
pnpm format          # Prettier (with the Astro plugin)
```

`pnpm build` has been verified to complete with **0 TypeScript errors** and
**64 pages** built successfully, including a generated sitemap and a full
Pagefind search index.

## Environment variables

None are required for local development or a first deploy — every
integration degrades gracefully. Set these as **secrets** in the Cloudflare
Pages dashboard (Settings → Environment variables) when you're ready to turn
each feature on. Never commit real values.

| Variable | Used by | Purpose |
|---|---|---|
| `PUBLIC_TURNSTILE_SITE_KEY` | Contact form (client) | Cloudflare Turnstile site key |
| `TURNSTILE_SECRET_KEY` | `functions/api/contact.ts` | Verifies Turnstile tokens server-side |
| `CONTACT_EMAIL_API_KEY` | `functions/api/contact.ts` | Email delivery provider API key (Resend by default) |
| `CONTACT_EMAIL_TO` | `functions/api/contact.ts` | Destination inbox for contact submissions |
| `NEWSLETTER_API_KEY` | `functions/api/newsletter.ts` | Newsletter provider API key (Buttondown by default) |
| `GITHUB_TOKEN` | `src/lib/github.ts` | Enables live GitHub stats/repos; falls back to cached JSON if unset |

The visitor counter (`functions/api/visitor-count.ts`) additionally needs a
Cloudflare **KV namespace** bound as `VISITOR_COUNTS` — see `wrangler.toml`.
Without it, the counter component simply doesn't render.

## Deploying to Cloudflare Pages

### Option A — Git integration (recommended)

1. Push this repository to GitHub.
2. In the Cloudflare dashboard: **Workers & Pages → Create → Pages → Connect to Git**.
3. Select the repo. Build settings:
   - **Build command:** `pnpm build`
   - **Build output directory:** `dist`
   - **Root directory:** `/`
4. Add the environment variables from the table above under **Settings → Environment variables** (Production and Preview as needed).
5. If using the visitor counter, create a KV namespace and bind it as `VISITOR_COUNTS` under **Settings → Functions → KV namespace bindings**.
6. Deploy. Every push to `main` redeploys automatically.

### Option B — GitHub Actions (included)

`.github/workflows/ci.yml` type-checks, lints, and builds on every push/PR,
and deploys to Cloudflare Pages on pushes to `main` using
[`cloudflare/pages-action`](https://github.com/cloudflare/pages-action). Add
these repository secrets:

- `CLOUDFLARE_API_TOKEN`
- `CLOUDFLARE_ACCOUNT_ID`

### Option C — Wrangler CLI

```bash
pnpm build
npx wrangler pages deploy dist --project-name=whommohit
```

## Replacing demo content

Every demo file is marked with `// DEMO DATA — replace with real content`
(or the HTML/MDX comment equivalent) at the top. The main places to edit:

- **`src/data/site.config.ts`** — the single source of truth: name, tagline,
  bio, socials, nav, location, GitHub username, Giscus config. Start here.
- **`src/data/resume.ts`** — resume content (summary, skills, experience, education).
- **`src/content/*/`** — all 12 content collections (blog, projects,
  experience, education, certifications, kb, research, notes, reading-list,
  achievements, testimonials, changelog). Delete the demo `.md`/`.mdx`/`.json`
  files and add your own — the Zod schemas in `src/content/config.ts` define
  the required shape for each.
- **`public/resume.pdf`** — replace with a real exported PDF.
- **`public/og/default.png`** — replace with a real default OG/social share image.
- **Placeholder images** — demo content uses `picsum.photos` and
  `i.pravatar.cc` for photos; swap these for real, optimized images in
  `src/assets/` or `public/`.
- **`src/pages/tech-stack.astro`** — the `yearsMap` object has placeholder
  years-of-experience per technology.
- **`src/pages/skills.astro`**, **`roadmap.astro`**, **`goals.astro`**,
  **`uses.astro`**, **`now.astro`**, **`fun.astro`**, **`services.astro`** —
  each has an inline `// DEMO DATA` block near the top of the frontmatter.

## Known limitations / next steps

- **Per-post OG images** currently reuse each blog post's `heroImage`
  (a Picsum placeholder) rather than being dynamically rendered with Satori,
  because Satori requires a local font file not available in the build
  environment this project was scaffolded in. `satori` is already a
  dependency — wiring up a real font and a `/og/[slug].png` endpoint is a
  natural next step.
- **Live GitHub commit activity** on `/github` uses a cached JSON snapshot
  (`src/data/github-fallback.json`) rather than querying per-repo commit
  APIs, to stay build-fast and avoid rate limits. Repo list and top-level
  stats (stars/followers) do fetch live when `GITHUB_TOKEN` is set.
- **i18n scaffold**: the site currently ships English-only. Astro's i18n
  routing can be layered in via `astro.config.mjs` when additional locales
  are needed.

## Project structure

```
whommohit/
├── src/
│   ├── components/{ui,layout,islands,sections}/
│   ├── content/            content collections + config.ts (Zod schemas)
│   ├── layouts/            BaseLayout, DocsLayout, BlogPostLayout
│   ├── pages/               mirrors the full site map
│   ├── styles/global.css
│   ├── lib/                 github.ts (API client + fallback)
│   └── data/                site.config.ts, resume.ts (single sources of truth)
├── public/                  static assets, manifest, sw.js, _headers, robots.txt
├── functions/api/           Cloudflare Pages Functions (contact, newsletter, visitor-count)
├── .github/workflows/ci.yml
├── wrangler.toml
└── PROGRESS.md               build manifest / batch tracker used during scaffolding
```
