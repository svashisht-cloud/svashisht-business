# Forte site: architecture and decisions

Read this before changing the site. It records how the project is laid out and
every decision made so far, so you rarely need to re-read the whole codebase.
**Keep it current:** when a decision changes, update this file in the same change.

## What this is

Marketing site for **Forte**, a small software studio with two offers: **AI
solutions** for small businesses (AI, automation, dashboards, apps) and **custom
websites for creators**. One home page, plus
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
| `app/page.tsx` | Home section order: Hero, Services, Work, Reviews, Process, Faq, Contact, then Footer. |
| `app/layout.tsx` | Fonts, metadata, favicons, pre-paint theme script, `SiteHeader`. |
| `app/services/[slug]`, `app/work/[slug]` | Detail pages + their `opengraph-image.tsx`. |
| `app/opengraph-image.tsx` | Home share image (drawn in JSX with inline styles). |
| `app/api/contact/route.ts` + `lib/contact.ts` + `lib/email.ts` | Contact form: size limit, honeypot (`company` field), validation, Resend send. |
| `components/` | One component per section, each with its own `.module.css`. |
| `components/demo/` | Interactive demo (Dashboard → AI agent → Automation), shown in the hero. Data in `site.demo`. |
| `components/Reviews.tsx` + `ReviewsCarousel.tsx` | Section 04 "Kind words" (customer reviews carousel). Data in `site.reviews`. |
| `components/AiMock.tsx`, `SiteMock.tsx` | Illustrative mockups (CSS only) on the AI Solutions and Websites service cards. |
| `components/HeroRotator.tsx` | Hero h1 + subline that rotate together through `site.hero.slides`. |
| `components/work/` | Work visuals: `diagrams.ts` maps `item.diagram` (or a service's `preview`) → component. `SitePreview` = live iframe in a browser frame. `ForteDiagram` is an unused illustrative mockup. |
| `components/Split.module.css` | Shared sticky-split layout (pinned left panel + scrolling right track) used by Work and Process. |
| `public/brand/` | Forte favicons copied from forteresume.com. |
| `next.config.ts` | Permanent redirects for removed/merged pages (see below). |

Env vars (see `.env.example`): `RESEND_API_KEY`, `CONTACT_TO_EMAIL`,
`CONTACT_FROM_EMAIL`, `NEXT_PUBLIC_SITE_URL`. Without Resend keys in dev, the
form logs to the console instead of sending.

**Email and domain:** site domain is `https://fortesolutions.in`; contact email is
`shubh@fortesolutions.in` (`links.email` and `CONTACT_TO_EMAIL`). `CONTACT_FROM_EMAIL`
must use a domain verified in Resend. The old gaming Gmail address must never reappear.

## Brand and voice

- Brand is **Forte** (`site.name`). It feeds header, drawer, footer, metadata and all OG images.
- Voice is **"we / us / our"** (a studio), never "I / me". Text in someone else's
  voice keeps its "I" (FAQ questions, demo customer messages, the prefilled WhatsApp text "Hi Forte, I'd like…").
- **No founder section, no About page.** The founder appears only in the hero
  proof strip (avatar `public/team/shubh.webp` via `site.hero.founder.photo`).
  The old "Who you'll work with" block (LOCKED quote, bio naming Outrider) was
  replaced by Reviews; Outrider is now not named anywhere on the site.
- Customer reviews are in the customer's voice and keep their "I".
- Goal for the home page: within 5 seconds a non-technical small-business owner
  understands what Forte builds, who it's for, and who they'd work with.
- The resume app (forteresume.com) is always called **"Forte Resume"** wherever it
  appears as a project (Work card, case study H1/title, OG image, menu label);
  the studio is "Forte". Its figures, everywhere: **1,000+ signups, about 100
  active users, 15 paying customers** (matches its live site's "1k+ users").
- **Outrider work is not published** (figures can't be shared): no case studies,
  diagrams, service-page mentions or copy about fleets, trucks, yards or dispatchers.
  `/work/fleet-dashboard` and `/work/yard-inventory` redirect to `/#work`.
- **Code ownership is a paid add-on.** By default we host and maintain the software
  and the client has full use of it; owning the source outright is priced in the
  proposal. Process step 06 and the FAQ say this; keep every mention consistent.
- **Plain language** on the home page and service pages, for a shop owner who has
  never hired a developer: no unexplained MVP, SaaS, RAG, API, IDX, CRM, ATS,
  Greenhouse/Lever. Explain a term in brackets if it must stay. Case-study pages
  may stay technical. Don't add claims the owner hasn't made.
- Personal links are kept for now: LinkedIn, GitHub, Calendly, email, WhatsApp number (in `links`).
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
- Background images: `services-bg.webp` was hue-shifted green → periwinkle
  (CoreImage `CIHueAdjust`, about 100°). `public/services/*.webp` were recoloured
  **selectively**: only pixels in the green band (~70–170°, judged on a blurred copy
  so glows move smoothly) shift toward periwinkle (~230°); warm hues (skin, wood,
  cardboard, 0–55°) are never touched. A global hue rotation turned hands green, so
  never use one on photos with people. Re-encode with `cwebp -q 82`.
  `process-satellite.webp` was already blue and left alone.
  New imagery should be dark with periwinkle/blue light.

## Design system

- **Dark by default**; light via toggle (`<html data-theme="light">`, saved in
  localStorage, applied before paint by the inline script in `layout.tsx`).
  Some panels stay dark in both themes (`.on-dark`: hero demo panel, Reviews, Services band, Process, Contact, footer).
- Token names are historical: `--panel` = main surface, `--ink` = primary text,
  `--frame` = page background behind panels. Always use tokens, not raw hex.
- **Layout:** the page is a `.frame` with 12px padding and 12px gaps; every
  section is a rounded panel (`--r-panel` 28px). Cards `--r-card` 20px, buttons `--r-btn` 12px.
- `.spec` adds corner tick marks; `.on-dark.spec` adds the ruler ticks at the bottom.
- **Section labels:** `<Label n="0N" title=…>` renders "(F — 0N)". Home order and numbers:
  01 Hero · 02 Services · 03 Work · 04 Kind words (Reviews) · 05 Process · 06 FAQ · 07 Contact.
  Renumber if sections change.
- **Decorative labels, toned down:** keep "(F — 0N)" section labels, Work tags,
  Process "Step 0N" and the 001 / 00N counters. No numbers on service cards and
  no "Fig. 0N" captions anywhere; the demo shows only "Illustrative demo · made-up data".
  FAQ numbers are low contrast (`--muted-3`, reduced opacity).
- Headings: large, tight (`letter-spacing` about -0.03 to -0.045em, weight 700). Eyebrows/labels/buttons: mono, uppercase, letter-spaced 0.08em.
- Motion: `.reveal`, `.reveal-mask`, `.reveal-seq` scroll animations in `globals.css`; respect `prefers-reduced-motion`.

## Layout and scroll behaviour

- **Navbar** (`SiteHeader`): large and open at the top (`--header-h-top` 96px),
  becomes a floating capsule once scrolled (`--header-h` 64px).
  - **Desktop (≥1100px):** inline links Services, Work, Process, FAQ, Contact on
    the left; logo centred; theme toggle + solid "Book a call" (`site.nav.book`)
    on the right. No menu button. **No socials in the bar** (they live in the
    drawer and the footer).
  - **Below 1100px:** logo left; compact "Book a call" + round menu button that
    opens a left drawer (wordmark + `site.availability`, links Home, Services,
    Work, Process, FAQ, Contact, booking/theme row, socials).
  - The capsule is more opaque in the light theme (`--panel` at 97%).
- **Back to top:** the logo always lands at the very top of the home page (on the
  home page it smooth-scrolls up and clears any `#section` from the URL). A
  refresh always starts at the top, even with a `#section` in the URL (inline
  script in `layout.tsx` + effect in `SiteHeader`); opening a shared `/#section`
  link and the Back button still behave normally.
- **Snap-point clearance:** content at every snap point clears the capsule
  (capsule ends ~62px down). `.screen` panels, the Services band and the first
  item of the Work/Process tracks get `padding-top` ≥ header height + 20px.
- **Full-window sections:** on desktop (`min-width: 900px` and `min-height: 560px`)
  `.screen` sections fill the window (`100svh - 24px`); the floating navbar sits
  over their top padding (`padding-top` ≥ header height + 20px).
- **Scroll snapping:** `html { scroll-snap-type: y proximity }` on desktop. Every
  main section except the Hero (and the footer) snaps to its top at 12px. Tall
  sections (Services, Work, Process, FAQ) scroll freely inside. Off for reduced motion and on phones.
  Gentle (`proximity`) on purpose; `mandatory` was considered too heavy for long sections.
- **Sticky split** (Work, Process): left panel is sticky; right track items are sized to their content (56px padding), never forced to a full screen.
- **Footer:** giant "Let's build it." link uses `--display` (it's an `<a>`, so it
  doesn't inherit the heading font), balanced wrapping and a smaller size on
  phones so "it." never sits alone; footer links wrap instead of clipping.
- **Process on phones:** a darker scrim over the satellite image keeps the intro readable.

## Section specifics

- **Hero:** `HeroRotator` rotates the h1 **and the subline together** (~5s, fade +
  slide), one slide per service (`site.hero.slides`): "AI-powered software that
  makes your business more efficient." / "Custom websites for creators looking to
  grow their brand.", each with its own subline ending "Fixed price, weekly demos,
  and a reply within 24 hours." Each block stacks its lines in one grid cell so the
  CTAs never move (a shorter headline sits on the subline). Only the first slide is
  read by screen readers, shown without JS and with reduced motion, and used by the
  OG image (`site.seo` matches the pair), single main CTA "Book a 30-min call" (LOCKED), secondary "See the work".
  Right side: the **interactive LiveDemo** (`id="demo"`) on the dark dot-grid
  panel with periwinkle glow and pointer layer, under the hint "Try it: click a
  low-stock item, then open the AI agent tab." (sentence case, body font, both
  sizes). No chips. The copy panel ends with a **proof strip** of three figures (`site.hero.stats`):
  24/7 software support (issues fixed in minutes, not hours), 1,000+ Forte Resume
  signups, 24h reply. No founder photo or founder line in the hero. The copy is centred in the space above the strip, so a
  tall side-by-side panel never shows an empty block under the CTAs. The h1 is sized to its column
  (container query, `clamp(38px, 8.2cqi, 64px)`), so it stays at two lines side by side.
  Requirements: the CTA is fully visible at 1280×650, 1366×650, 1440×760 and 1536×730;
  copy and demo sit side by side (filling the window) only from 1100px; below that
  they stack at natural height (no full-screen min-height), so the demo follows the CTAs;
  at 390px no horizontal scroll. The OG image reads `site.hero.slides[0].headline`.
- **Services ("Two things, done properly."):** two services.
  - `ai`, "AI Solutions": merges the old AI, Automation, Dashboards & Internal Tools
    and Apps & Custom Software. `/services/automation`, `/dashboards`, `/product-development`
    redirect to `/services/ai` (as do the older Portfolio/Real Estate → `/services/websites`).
  - `websites`, "Custom Websites" / "Custom websites for creators": creators only
    (photographers, filmmakers, artists, coaches), no realtors or local businesses.
    No images: its detail page shows the live Mridul Pahwa site via `preview`.
  Service-page "Relevant work": AI Solutions → Forte Resume + the interactive demo
  (`/#demo`) + the photographer's project dashboard; Websites → Mridul Pahwa. An entry
  links with `caseSlug` or `href` + `linkLabel`.
  **Layout:** on desktop the whole section (compact dark band + cards) fills the
  window (`100svh - 24px`); the card visuals take the spare height. Cards use a
  shared subgrid row so both visuals end on the same line. Stacked below 900px
  (visual 16:10).
  **Service cards:** an illustrative mockup on a dark stage, drawn in CSS with
  made-up data, never a real screenshot (AI: `AiMock`, an ops assistant + the
  automation it runs; Websites: `SiteMock`, a creator site). Both share one frame,
  glow and badge style. (Service detail pages still use the photos in `images`.), then title =
  the plain `label`, subline = `output`, `highlights` chips, one `example` line
  ("e.g. …") and "Explore →". No card numbers.
- **Work ("Real systems, real users."):** two items: Forte Resume
  (`/work/forte`) and the Mridul Pahwa portfolio. Counter reads 001 / 002. Card layout is a 2-column grid:
  **summary (number, title, line, case link) top-left, visual/live preview top-right,
  "What we built" bullets below the summary** (thin top border). Stacks
  summary → visual → bullets below 1100px. Live sites (Forte, portfolio) use
  `SitePreview` (iframe rendered at 1440px and scaled). Diagrams are illustrative, never real screenshots.
- **Reviews / Kind words (04):** dark `screen` panel, centred heading "In their
  words." in the standard section-heading style (sentence case, `--display` 700,
  no caps or italics), quotes in `--display` 500, five stars, crossfading quote (all slides in
  one grid cell), initials avatar + name + "Role · City", ← dots → controls.
  Autoplays every 7s while on screen; stops once the visitor uses a control, pauses on
  hover/focus, never autoplays with reduced motion. No "Trusted by" logos or
  "read all reviews" links (they'd be made-up claims or dead links).
  **The current reviews are fictional placeholders (PENDING): replace them with
  real, permitted reviews before deploying to production.**
- **Process:** six LOCKED steps; copy in "we" voice.
- **FAQ, Contact:** Contact form has 4 fields (name, email, message, optional budget), replies "within 24 hours" (LOCKED).
  "Text us on WhatsApp" sits in Contact next to "Prefer to talk first?" (and in the
  footer and drawer), not in the Work panel.
- **Readability:** small secondary text (service "e.g." lines, founder bio, hints)
  must pass WCAG AA in both themes: `--muted-2` on light/dark panels, `--muted-dark-4`
  on always-dark panels; nothing under 13px.

## Working conventions

- Change copy in `content/*.ts`, not in JSX. Respect LOCKED markers (ask before changing).
- Keep the brand/voice rules above for any new copy.
- After changes: `npx tsc --noEmit`, `npm run lint`, and check the page in the browser (desktop and a narrow width; dark and light theme).
- Git: work on a branch, PR into `main`.
