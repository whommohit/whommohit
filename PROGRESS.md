# whommohit.com — Build Progress

Running manifest of every file created. Re-read this before starting a new
batch. Status: done | pending.

## Batch 1 — Root config
- package.json — done — deps for Astro/React/Tailwind/MDX stack
- astro.config.mjs — done — integrations: react, tailwind, mdx, sitemap
- tailwind.config.mjs — done — design tokens (accent + ink palettes, fonts)
- tsconfig.json — done — strict TS, path aliases
- src/data/site.config.ts — done — single-source demo persona data
- PROGRESS.md — done — this file

## Batch 2 — Global styles/theme, BaseLayout, Header, Footer, Nav
- src/styles/global.css — done — CSS var tokens, light/dark, base/components layers
- src/components/layout/SEO.astro — done — meta/OG/Twitter/Person schema
- src/components/islands/ThemeToggle.tsx — done — dark/light toggle, persisted
- src/components/layout/Header.astro — done — nav, mobile menu, search trigger
- src/components/layout/Footer.astro — done — link columns, socials
- src/components/layout/Breadcrumbs.astro — done — reusable breadcrumb nav
- src/components/ui/BackToTop.astro — done
- src/layouts/BaseLayout.astro — done — root layout, view transitions, theme init

## Batch 3 — Content collection schemas + seed content (projects, blog)
- src/content/config.ts — done — zod schemas for all 12 collections
- src/content/projects/*.md(x) — done — 7 demo projects
- src/content/blog/*.md — done — 7 demo posts across all categories
- src/content/experience/*.md — done — 5 entries (full-time/freelance/OSS/NGO)
- src/content/education/*.md — done — 5 entries (degree/certs/course/workshop)
- src/content/certifications/*.md — done — 4 entries
- src/content/testimonials/*.json — done — 4 entries
- src/content/kb/*.md — done — 8 entries, one per section
- src/content/research/*.md — done — 2 entries
- src/content/notes/*.md — done — 3 entries
- src/content/reading-list/*.md — done — 4 entries
- src/content/achievements/*.md — done — 4 entries
- src/content/changelog/*.md — done — 2 entries

## Batch 4 — Home page + Hero/Stats/FeaturedProjects sections
- src/components/sections/Hero.tsx — done — React island, Framer Motion stagger
- src/lib/github.ts — done — build-time GitHub stats fetch + cached fallback
- src/components/sections/Stats.astro — done
- src/components/sections/FeaturedProjects.astro — done
- src/components/sections/TechStackRow.astro — done
- src/components/sections/AchievementsStrip.astro — done
- src/pages/index.astro — done — home page assembly

## Batch 5 — About, Resume, Skills pages
- src/components/sections/Timeline.astro — done — reusable, used on /about and /timeline
- src/pages/about.astro — done
- src/data/resume.ts — done — demo resume data source
- src/pages/resume/index.astro — done — print-optimized, PDF download
- src/pages/resume/ats.astro — done — plain ATS version
- public/resume.pdf — done — placeholder PDF
- src/components/islands/SkillsChart.tsx — done — animated proficiency bars
- src/pages/skills.astro — done

## Batch 6 — Projects index + detail + filter island
- src/components/islands/ProjectFilter.tsx — done — client search + tag filter
- src/pages/projects/index.astro — done
- src/pages/projects/[slug].astro — done — gallery, video embed, related projects

## Batch 7 — Experience, Education, Certifications pages
- src/pages/experience.astro — done
- src/pages/education.astro — done
- src/pages/certifications.astro — done

## Batch 8 — Blog index/detail, TOC, reading time, Shiki, Giscus
- src/components/ui/TableOfContents.astro — done
- src/components/ui/ShareButtons.astro — done
- src/components/sections/GiscusComments.astro — done
- src/layouts/BlogPostLayout.astro — done — TOC, reading time, related, comments
- src/pages/blog/[slug].astro — done
- src/pages/blog/[...page].astro — done — paginated index (pageSize 4)
- src/pages/blog/category/[category].astro — done

## Batch 9 — Knowledge Base (docs layout + sidebar nav)
- src/layouts/DocsLayout.astro — done — sidebar nav grouped by section
- src/pages/kb/index.astro — done
- src/pages/kb/[slug].astro — done

## Batch 10 — Research, Notes, Reading List
- src/pages/research.astro — done
- src/pages/notes.astro — done
- src/pages/reading-list.astro — done

## Batch 11 — Roadmap, Achievements, Gallery
- src/components/islands/ProgressTracker.tsx — done
- src/pages/roadmap.astro — done
- src/pages/achievements.astro — done
- src/components/islands/Lightbox.tsx — done — masonry + modal lightbox
- src/pages/gallery.astro — done

## Batch 12 — Videos, Timeline, Tech Stack (interactive)
- src/pages/videos.astro — done
- src/pages/timeline.astro — done — merges experience/education/achievements/projects
- src/components/islands/TechStackGrid.tsx — done — hover reveals years + projects
- src/pages/tech-stack.astro — done — data-driven from projects collection

## Batch 13 — Open Source + GitHub Dashboard
- src/data/github-fallback.json — done — cached repo/commit/language snapshot
- src/lib/github.ts — done — extended with repos/commits/languages + fallback
- src/pages/open-source.astro — done
- src/pages/github.astro — done — contribution graph, languages, recent commits

## Batch 14 — Testimonials, Services
- src/pages/testimonials.astro — done
- src/pages/services.astro — done

## Batch 15 — Contact (form + Turnstile + Pages Function), FAQ
- src/components/islands/ContactForm.tsx — done — client form + Turnstile widget
- functions/api/contact.ts — done — Pages Function, verifies Turnstile, sends email
- src/pages/contact.astro — done — socials, Cal.com embed, location
- src/pages/faq.astro — done — accordion via native details/summary

## Batch 16 — Changelog, Uses, Now, Goals, Fun
- src/pages/changelog.astro — done
- src/pages/uses.astro — done
- src/pages/now.astro — done
- src/pages/goals.astro — done
- src/pages/fun.astro — done

## Batch 17 — Dark mode, command palette, Pagefind, PWA/offline
- src/components/islands/CommandPalette.tsx — done — Cmd/Ctrl+K, full nav search
- BaseLayout + Header wired to command palette — done
- public/icons/favicon.svg, icon-192.png, icon-512.png — done
- public/manifest.json — done
- src/pages/offline.astro — done
- public/sw.js — done — install/activate/fetch caching + offline fallback
- Service worker registration in BaseLayout — done
- functions/api/newsletter.ts — done
- src/components/islands/NewsletterSignup.tsx — done — wired into Footer
- functions/api/visitor-count.ts — done — KV-backed, privacy-friendly
- src/components/islands/VisitorCounter.tsx — done — wired into Footer
- Pagefind already wired via package.json build script (astro build && pagefind --site dist)

## Batch 18 — SEO pass: sitemap, robots, OG images, structured data, RSS
- public/og/default.png — done — generated default OG image
- public/robots.txt — done
- src/pages/rss.xml.ts — done — RSS feed for blog
- src/components/layout/Breadcrumbs.astro — done — added BreadcrumbList schema
- src/components/layout/SEO.astro — done — added Article schema for posts
- BaseLayout — done — RSS autodiscovery link
- sitemap.xml — auto-generated via @astrojs/sitemap integration (astro.config.mjs)
- NOTE: per-post OG images use each post's heroImage (picsum placeholder) rather
  than live Satori rendering, since satori needs a local font file not available
  in this environment. Documented as a known limitation in README.

## Batch 19 — Security headers, Turnstile, CI workflow, wrangler.toml
- public/_headers — done — CSP, X-Frame-Options, Referrer-Policy, etc.
- .github/workflows/ci.yml — done — build/lint/deploy pipeline
- wrangler.toml — done — KV binding + env var documentation
- .eslintrc.cjs — done
- .prettierrc.json — done
- .gitignore — done

## Batch 20 — Error pages, final QA build, Lighthouse fixes
- src/pages/404.astro — done
- src/pages/500.astro — done
- Build QA — done:
  - Fixed src/lib/github.ts (dropped function signature from earlier edit)
  - Fixed forgecli.mdx invalid empty liveUrl
  - Fixed blog/category/[category].astro getStaticPaths scope isolation bug
  - Pinned @astrojs/sitemap to 3.2.1 (3.7.3 had a build-time crash)
  - Fixed 3 strict-mode TS errors (Lightbox, TableOfContents) + unused imports
  - `pnpm check`: 0 errors, 0 warnings
  - `pnpm build`: 64 pages built, sitemap generated, Pagefind indexed 1529 words — SUCCESS

## Final — Zip + README
- README.md — done — setup, env vars, deploy instructions (3 options), demo-content guide
- whommohit.zip — done
