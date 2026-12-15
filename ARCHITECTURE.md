# Forte site: architecture and decisions

Read this before changing the site. It records how the project is laid out and
every decision made so far, so you rarely need to re-read the whole codebase.
**Keep it current:** when a decision changes, update this file in the same change.

## What this is

Marketing site for **Forte**, a small software studio (AI features, automation,
dashboards, MVPs, portfolio sites, real estate sites). One home page, plus
service detail pages and case-study pages. Contact form emails enquiries.

- Next.js 16 (App Router, Turbopack), React 19, TypeScript. Next 16 differs from
  older versions: check `node_modules/next/dist/docs/` before using Next APIs.
- Styling: plain **CSS Modules** + global tokens in `app/globals.css`. No Tailwind.
- Deps: `resend` (contact email), `simple-icons` (social/WhatsApp SVG paths).
- Deploys on Vercel. Commands: `npm run dev`, `npm run build`, `npm run lint`, `npx tsc --noEmit`.

## Where things live

| Path | What |
| --- | --- |
| `content/site.ts` | **All home-page copy and data** (`links`, `site.*`). Edit copy here, not in components. Comments mark copy LOCKED (approved), DRAFT, PENDING. |
| `content/servicePages.ts` | Extra copy for `/services/[slug]` (service basics come from `site.services.items`). |
| `content/caseStudies.ts` | Copy for `/work/[slug]` case studies. `null` fields render a visible placeholder. |
| `app/page.tsx` | Home section order: Hero, Services, Work, HowIWork, Process, Faq, Contact, then Footer. |
| `app/layout.tsx` | Fonts, metadata, favicons, pre-paint theme script, `SiteHeader`. |
| `app/services/[slug]`, `app/work/[slug]` | Detail pages + their `opengraph-image.tsx`. |
| `app/opengraph-image.tsx` | Home share image (drawn in JSX with inline styles). |
| `app/api/contact/route.ts` + `lib/contact.ts` + `lib/email.ts` | Contact form: size limit, honeypot (`company` field), validation, Resend send. |
| `components/` | One component per section, each with its own `.module.css`. |
| `components/demo/` | Interactive "How we work" demo (Dashboard → AI agent → Automation). |
| `components/work/` | Work visuals: `diagrams.ts` maps `item.diagram` → component; `SitePreview` = live iframe in a browser frame; Fleet/Yard/Forte diagrams are illustrative mockups. |
| `components/Split.module.css` | Shared sticky-split layout (pinned left panel + scrolling right track) used by Work and Process. |
| `public/brand/` | Forte favicons copied from forteresume.com. |

Env vars (see `.env.example`): `RESEND_API_KEY`, `CONTACT_TO_EMAIL`,
`CONTACT_FROM_EMAIL`, `NEXT_PUBLIC_SITE_URL`. Without Resend keys in dev, the
form logs to the console instead of sending.

## Brand and voice

- Brand is **Forte** (`site.name`). It feeds header, drawer, footer, metadata and all OG images.
- Voice is **"we / us / our"** (a studio), never "I / me". Text in someone else's
  voice keeps its "I" (FAQ questions, demo customer messages, the prefilled WhatsApp text "Hi Forte, I'd like…").
- **No About section** and no personal portrait (removed on purpose). Nav has no About link.
- The **Forte resume app** (forteresume.com) stays a case study with its text as-is
  ("built solo", "solo founder"). In the FAQ it is called "Forte Resume" so it
  doesn't read as the studio building itself.
- Personal links are kept for now: LinkedIn, GitHub, Calendly, email, WhatsApp number (in `links`).
- Outrider work is described in "we/our team" voice.
- Package name: `forte-site`.

## Visual identity (copied from forteresume.com)

Source of truth for the brand: `/Users/svashisht/Desktop/Projects/resume-builder`
(`components/brand/Logo.tsx`, `public/brand/`, `app/themes.css` theme `charcoal-periwinkle`).

- **Logo:** an "F" tile (Sora 700 in a rounded square, inverted colours) + the
  wordmark **"forte" in lowercase, Sora 600** (`.wordmarkText` uses `text-transform: lowercase`,
  so `site.name` stays "Forte"). OG images use the same tile + `site.name.toLowerCase()`.
- **Favicons:** `public/brand/forte-icon-sora-{dark,light}.svg`, switched by
  `prefers-color-scheme` in `layout.tsx` metadata. No `favicon.ico`.
- **Fonts** (next/font, CSS vars in `:root`): `--sans` Inter (body), `--display`
  Space Grotesk (all `h1–h3`), `--mono` JetBrains Mono (labels, eyebrows, buttons), `--brand` Sora (logo only).
- **Accent: periwinkle**, not green. Dark: `--deep`/`--light` `#9aa8ff`, `--glow` `#5161d2`.
  Light theme: `--deep` `#3947b3`. Glows/shadows use `rgba(81, 97, 210, a)`.
  `--light` is for text on always-dark panels, so it stays light in both themes.
  `--amber`, `--green`, `--error` are status colours only (chips, demo), not brand.
- Background images: `services-bg.webp` was hue-shifted green → periwinkle;
  `process-satellite.webp` was already blue and left alone. New imagery should be dark with periwinkle/blue light.

## Design system

- **Dark by default**; light via toggle (`<html data-theme="light">`, saved in
  localStorage, applied before paint by the inline script in `layout.tsx`).
  Some panels stay dark in both themes (`.on-dark`: hero visual, How we work, Services band, Process, Contact, footer).
- Token names are historical: `--panel` = main surface, `--ink` = primary text,
  `--frame` = page background behind panels. Always use tokens, not raw hex.
- **Layout:** the page is a `.frame` with 12px padding and 12px gaps; every
  section is a rounded panel (`--r-panel` 28px). Cards `--r-card` 20px, buttons `--r-btn` 12px.
- `.spec` adds corner tick marks; `.on-dark.spec` adds the ruler ticks at the bottom.
- **Section labels:** `<Label n="0N" title=…>` renders "(F — 0N)". Numbers run
  01 Hero · 02 Services · 03 Work · 04 How we work · 05 Process · 06 FAQ · 07 Contact. Renumber if sections change.
- Headings: large, tight (`letter-spacing` about -0.03 to -0.045em, weight 700). Eyebrows/labels/buttons: mono, uppercase, letter-spaced 0.08em.
- Motion: `.reveal`, `.reveal-mask`, `.reveal-seq` scroll animations in `globals.css`; respect `prefers-reduced-motion`.

## Layout and scroll behaviour

- **Navbar** (`SiteHeader`): large and open at the top (`--header-h-top` 96px),
  becomes a floating capsule once scrolled (`--header-h` 64px). Left: socials,
  centre: logo, right: theme toggle + menu button that opens a left drawer
  (shows wordmark + `site.availability`, menu links, socials).
- **Full-window sections:** on desktop (`min-width: 900px` and `min-height: 560px`)
  `.screen` sections fill the window (`100svh - 24px`); the floating navbar sits
  over their top padding (`padding-top` ≥ header height + 20px).
- **Scroll snapping:** `html { scroll-snap-type: y proximity }` on desktop. Every
  main section except the Hero (and the footer) snaps to its top at 12px. Tall
  sections (Services, Work, Process, FAQ) scroll freely inside. Off for reduced motion and on phones.
  Gentle (`proximity`) on purpose; `mandatory` was considered too heavy for long sections.
- **Sticky split** (Work, Process): left panel is sticky; right track items are each about one screen tall.

## Section specifics

- **Hero:** headline, subline, single main CTA "Book a 30-min call" (the site's
  one call to action, LOCKED), secondary "See the work". Right side: dot grid with
  pointer glow and status chips that link to services.
- **Services:** dark band with heading, then six service cards (AI, Automation,
  Dashboards & Internal Tools, Product Development, Content Portfolios, Real Estate Websites).
  Each links to `/services/[slug]`. Portfolio and Real Estate have no images yet.
- **Work ("Real systems, real users."):** four items: Forte, Fleet dashboard,
  Yard inventory (Outrider), Mridul Pahwa portfolio. Card layout is a 2-column grid:
  **summary (number, title, line, case link) top-left, visual/live preview top-right,
  "What we built" bullets below the summary** (thin top border). Stacks
  summary → visual → bullets below 1100px. Live sites (Forte, portfolio) use
  `SitePreview` (iframe rendered at 1440px and scaled). Diagrams are illustrative, never real screenshots.
- **How we work:** interactive `LiveDemo` (made-up data, one story across 3 tabs) + quote.
- **Process:** six LOCKED steps; copy in "we" voice.
- **FAQ, Contact:** Contact form has 4 fields (name, email, message, optional budget), replies "within 24 hours" (LOCKED).

## Working conventions

- Change copy in `content/*.ts`, not in JSX. Respect LOCKED markers (ask before changing).
- Keep the brand/voice rules above for any new copy.
- After changes: `npx tsc --noEmit`, `npm run lint`, and check the page in the browser (desktop and a narrow width; dark and light theme).
- Git: work on a branch, PR into `main`.
