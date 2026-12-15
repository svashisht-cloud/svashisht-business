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
| `app/page.tsx` | Home section order: Hero, StyleExplorer, Compare, Services, Work, Reviews, Process, Faq, Contact, then Footer. |
| `app/layout.tsx` | Fonts, metadata, favicons, pre-paint theme script, `SiteHeader`. |
| `app/services/[slug]`, `app/work/[slug]` | Detail pages + their `opengraph-image.tsx`. |
| `app/faq` | Full FAQ page (every question, both audiences). The home FAQ shows the first few per tab. |
| `lib/need.ts` | The visitor's hero choice (`saveNeed` / `onNeed`), shared with the FAQ tabs and contact form. |
| `app/opengraph-image.tsx` | Home share image (drawn in JSX with inline styles). |
| `app/api/contact/route.ts` + `lib/contact.ts` + `lib/email.ts` | Contact form: size limit, honeypot (`company` field), validation, Resend send. |
| `components/` | One component per section, each with its own `.module.css`. |
| `components/demo/` | Interactive demo (Dashboard → AI agent → Automation), shown in the hero. Data in `site.demo`. |
| `components/Reviews.tsx` + `ReviewsCarousel.tsx` | Section 04 "Kind words" (customer reviews carousel). Data in `site.reviews`. |
| `components/services/AiAppMocks.tsx` | AI service page visuals: a dashboard and a staff assistant drawn in HTML/CSS (fictional "Northside Outfitters", made-up data). |
| `components/AiMock.tsx`, `SiteMock.tsx` | Illustrative mockups (CSS only) on the AI Solutions and Websites service cards. |
| `components/HeroRotator.tsx` + `CreatorChip.tsx` | Hero h1 + subline that rotate together through `site.hero.slides`; the rotating creator-kind chip. |
| `components/HeroDoors.tsx` | Hero row (client): the two doors and the visual panel they switch (demo or live Mridul site). |
| `components/work/` | Work visuals: `diagrams.ts` maps `item.diagram` (or a service's `preview`) → component. `SitePreview` = live iframe in a browser frame. `ForteDiagram` is an unused illustrative mockup. |
| `components/explorer/` | Section 02 "Find your style": `StyleExplorer` (pickers + features) and `CreatorSiteMock` (one CSS-drawn site layout per creator type; styles are CSS variables). Data in `site.styleExplorer`. |
| `components/creatorIcons.ts` | Icon paths for kinds of creator (hero chip + explorer). |
| `components/Accent.tsx` | `accent()` / `plain()` for the `*word*` heading accent. |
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
- **Code ownership is a paid add-on for AI software.** By default we host and maintain
  the software and the client has full use of it; owning the source outright is priced
  in the proposal. Process step 06 and the FAQ ("Do I own the software?") say this.
  **Creator websites are fully the creator's**: domain in their name, photos, content
  and the site itself. They run on Cloudflare's free plan, so the only running cost is
  the domain (~$15/yr), unlike Squarespace/Pixieset; the AI assistant add-on has a
  small running cost set out in the proposal. Keep every mention consistent.
- **Websites + AI:** the Websites offer has an optional **AI inquiry assistant add-on**
  (answers pricing/availability questions, sorts inquiries, sends follow-ups). It's an
  offer, not a shipped client project: never claim a client uses it.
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
  Space Grotesk (all `h1–h3`), `--mono` JetBrains Mono (labels, eyebrows, buttons), `--brand` Sora (logo only),
  `--serif` Instrument Serif italic (only the accent word in headings, and the creator-strip taglines).
- **Accent: periwinkle**, not green. Dark: `--deep`/`--light` `#9aa8ff`, `--glow` `#5161d2`.
  Light theme: `--deep` `#3947b3`. Glows/shadows use `rgba(81, 97, 210, a)`.
  `--light` is for text on always-dark panels, so it stays light in both themes.
  `--amber`, `--green`, `--error` are status colours only (chips, demo), not brand.
- **Warm creator palette** (coral → pink → violet: `--warm-1/2/3`, `--warm-grad`,
  `--warm-text`, `--warm-bg`; darker in the light theme for AA, bright again inside
  `.on-dark`). Periwinkle stays the brand accent; warm marks **creator-facing** things
  only: the hero creator door and its sunset glow, the websites service card, the
  style explorer (selected type, feature dots, real-example badge), the FAQ "For creators" label, the contact form's "A website" choice.
- **Accent word:** each section heading marks one word with `*…*` in `content/site.ts`;
  `accent()` (`components/Accent.tsx`) renders it as `.accent` (serif italic in the warm
  gradient). Use `plain()` for metadata/OG text. The asterisks only style; copy is unchanged.
- Background images: `services-bg.webp` was hue-shifted green → periwinkle
  (CoreImage `CIHueAdjust`, about 100°). `public/services/*.webp` (no longer used anywhere; the AI service page shows HTML/CSS mockups) were recoloured
  **selectively**: only pixels in the green band (~70–170°, judged on a blurred copy
  so glows move smoothly) shift toward periwinkle (~230°); warm hues (skin, wood,
  cardboard, 0–55°) are never touched. A global hue rotation turned hands green, so
  never use one on photos with people. Re-encode with `cwebp -q 82`.
  `process-satellite.webp` is no longer used (Process is a gradient now).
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
  01 Hero · 02 For creators (Find your style) · 03 Own it (Compare) · 04 Services · 05 Work ·
  06 Kind words (Reviews) · 07 Process · 08 FAQ · 09 Contact. (`/faq` uses 08.)
  Renumber if sections change.
- **Decorative labels, toned down:** keep "(F — 0N)" section labels, Work tags,
  Process "Step 0N" and the 001 / 00N counters. No numbers on service cards and
  no "Fig. 0N" captions anywhere; the demo shows only "Illustrative demo · made-up data".
  FAQ numbers are low contrast (`--muted-3`, reduced opacity).
- Headings: large, tight (`letter-spacing` about -0.03 to -0.045em, weight 700). Eyebrows/labels/buttons: mono, uppercase, letter-spaced 0.08em.
- Motion: `.reveal`, `.reveal-mask`, `.reveal-seq` scroll animations in `globals.css`; respect `prefers-reduced-motion`.
- **Interactive touches** (all off or still with reduced motion; hover-only effects have no
  touch equivalent and aren't needed there):
  - Style explorer: hovering a style previews it on the mockup; clicking keeps it.
    The mock sites react to hover like real ones (links take the accent, buttons lift and press
    in on click, cards rise, photos zoom, play buttons grow), in `CreatorSiteMock.module.css`.
    They get a hand cursor; clicking one (the `CLICKABLE` list in `CreatorSiteMock`) shows a short
    note where it was clicked, "Just a preview: this won't take you anywhere."
    (`site.styleExplorer.mockClick`), below the click near the top of the frame.
  - Live site previews (`SitePreview`): the frame lifts on hover and shows "Scroll inside to
    explore" (`site.previewCue`); off in the hero, which has its own hint. The page can't scroll
    another site itself (cross-origin, and taller frames only stretch their full-screen heroes).
  - Compare: hovering a row tints the Forte cell and fades the builder cell; ticks draw in row by
    row once the table is seen (`InViewFlag` sets `data-in`).
  - Buttons: the hero's main CTA gets a periwinkle light sweep and its arrow nudges; the secondary
    fills from the bottom; the header "Book a call" arrow nudges.
  - Theme toggle: the new theme spreads in a circle from the button (View Transitions,
    `html[data-vt="theme"]` in `globals.css`); plain switch where unsupported.
  - Hero proof strip: numbers like "1,000+" count up once (`CountUp`), width fixed.
  - `Spotlight` (global `.spotlight`, `usePanelPointer`): a faint periwinkle light follows the
    mouse on the Services band, the Process panel and Contact (the hero keeps its own glow).

## Layout and scroll behaviour

- **Navbar** (`SiteHeader`): open at the top (`--header-h-top` 76px, 64px on phones),
  becomes a floating 48px capsule once scrolled (`--header-h` 60px clearance).
  - **Desktop (≥1100px):** four inline links on the left, inside one capsule with a highlight pill that slides
    to the hovered link and rests on the current page's: **Websites** (warm dot)
    (`/services/websites`), **AI software** (`/services/ai`, periwinkle dot), Work, FAQ ("Book a call"
    covers Contact; Process is reached by scrolling); logo centred; theme toggle + solid "Book a call" (`site.nav.book`)
    on the right. No menu button. **No socials in the bar** (they live in the
    drawer and the footer).
  - **Below 1100px:** logo left; compact "Book a call" + round menu button that
    opens a left drawer (wordmark + `site.availability`, links Home, Websites,
    AI software, Work, Process, FAQ, Contact, booking/theme row, socials).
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
- **Process background:** no photo. The pinned panel is a dark gradient that goes from
  periwinkle (step 01) to a warm sunset (step 06) as the steps scroll by (`StepCounter`
  sets `--progress` on the `[data-progress]` panel), with fine grain. A gradient path
  line runs through the step numbers, each dot coloured by its place (`--t`).

## Section specifics

- **Hero:** `HeroRotator` rotates the h1 **and the subline together** (15s per slide); the old
  slide leaves to the left while the new one comes in from the right. One slide per
  service, **creators first** (`site.hero.slides`): "Custom websites that grow your
  brand, made for {creators}" / "AI-powered software that makes your business more
  efficient." The
  `{creators}` token renders `CreatorChip`: a chip that rolls up through
  `site.hero.creatorKinds` (YouTubers, Instagrammers, Photographers, TikTokers, Podcasters,
  Streamers, Realtors) every ~1.7s (looping within the slide), while its slide shows, each in its platform's colour with a small
  simple-icons mark (camera is our own). Platform colours + icons only, never
  recreated platform logos or wordmarks. All kinds share one cell, so the chip keeps
  the widest width; it ends the headline so shorter words leave space at the line
  end, not mid-sentence. The chip slot has a small top margin so the line above never touches it. Reduced motion shows "YouTubers" only. Each slide has its own subline ending "Fixed price, weekly demos,
  and a reply within 24 hours." Each block stacks its lines in one grid cell, so its
  height never changes and the doors/CTAs never move. Only the first slide is read by
  screen readers (the chip reads as "creators"), shown without JS and with reduced
  motion, and used by the OG image (token replaced by "creators.") (`site.seo` matches the pair).
  **Two doors** (`site.hero.doors`, a tablist, independent of the
  rotation) sit as a pill switch **at the top of the dark visual panel**, above what they switch
  (moved out of the copy column to lighten it; warm when creator is selected, periwinkle for AI), creators first and **selected by default**: "I'm a creator → Websites"
  shows the **live Mridul Pahwa site** (`PortfolioPreview`), "I run a business → AI
  software" shows the **interactive LiveDemo** (also selected when the URL hash is
  `#demo`, e.g. from the AI service page) in the dark visual panel (`id="demo"`, dot grid, periwinkle glow, pointer layer).
  Each door has its own hint above its visual. Both visuals stay mounted (inactive one
  `hidden`), so switching keeps the demo state, and `SitePreview` ignores width 0 so the
  iframe isn't reloaded. The chosen door is saved in `sessionStorage` (`forte-need`) and
  pre-selects the contact form's "What do you need?".
  Single main CTA "Book a 30-min call" (LOCKED), secondary "See the work". No chips.
  The copy panel ends with a **proof strip** of three figures (`site.hero.stats`):
  24/7 software support (issues fixed in minutes, not hours), 1,000+ Forte Resume
  signups, 24h reply. No founder photo or founder line in the hero. The copy is centred in the space above the strip, so a
  tall side-by-side panel never shows an empty block under the CTAs. The h1 is sized to its column
  (container query, `clamp(38px, 8.2cqi, 64px)`).
  Requirements: the CTA is fully visible at 1280×650, 1366×650, 1440×760 and 1536×730;
  copy and visual sit side by side (filling the window) only from 1100px; below that
  they stack at natural height (no full-screen min-height), so the visual follows the CTAs;
  at 390px no horizontal scroll. The OG image reads `site.hero.slides[0].headline`.
  **Demo on phones** (≤720px): the stage is 408px, sized to the dashboard so there's no
  empty space under the table; the chat clips older messages at the top.
- **Creators come first everywhere:** hero eyebrow, slides and doors, Services cards
  (websites on the left), Work (Mridul 001, Forte Resume 002), FAQ groups, contact
  "What do you need?" and `site.seo`.
- **For creators / "Find your style." (02):** replaced the old scrolling strip, which
  didn't say what a site does. Left: type picker (Photographer, YouTuber, Podcaster,
  Artist, Streamer, Videographer, Fitness creator, Realtor) and style picker (Minimal, Bold,
  Editorial, Neon, Playful, Brutalist, in a 3×2 grid; each label previews its look). "What
  this site does for you" is three numbered buttons under the mockup plus one line of text.
  **Pins appear only on demand:** hovering, focusing or tapping a button shows its numbered pin
  on the mockup and outlines the part it describes in pink; leaving hides it (a tap keeps it
  until tapped again). Until then the line shows a hint ("Hover/Tap a point to see it on the
  site", `site.styleExplorer.pinHint`). No auto-cycling. Each layout places its pins with
  `<Pin n corner flip>` inside the element it describes (`pinHost`). On Photographer the line
  also carries the "Real example" link. The mockup is aria-hidden; the buttons are the
  accessible version. On desktop the whole section fits the window: the mockup is sized from the window height. Right: a dark stage whose
  glow takes the type's colour, with `CreatorSiteMock`, a full illustrative site (made-up
  names, gradient "photos") that restyles live. Labelled "Illustrative designs · made-up
  names"; never present these as clients. Stacked below 1100px in the order pickers →
  mockup → features, so a tap shows its effect. **To add a type:** an entry in
  `site.styleExplorer.types` + a layout and palette in `CreatorSiteMock`, with three pins. **A style:** an
  entry in `styles` + one `[data-style]` block of CSS variables.
  **Type = structure, style = look:** each type has its own navbar, logo, hero and signature
  section so the sites never look like one template recoloured (Photographer: centred logo,
  full-bleed hero, masonry; YouTuber: portrait avatar + Subscribe, featured video beside its title, latest-videos row, brand strip (no banner, and no play-button logo as the avatar);
  Podcaster: "Listen on" icons, centred episode with waveform; Artist: left sidebar, offset
  artwork, prints hung at different heights; Streamer: live badge, stream + chat, weekly schedule;
  Videographer: menu-only nav, letterboxed showreel, projects listed like film credits; Fitness:
  promise headline with stats, program cards showing the training week; Realtor: utility bar,
  listing search, 3D building). Neon adds glows, Playful adds outlines with offset shadows,
  Brutalist uses mono caps, black rules, greyscale photos and yellow buttons.
  Eight types and six styles is about the limit for the wrapping pickers; beyond that, make
  the type row scroll sideways.
  Styles only change colours, fonts, corners and photo filters, so every type works in every style.
  The Realtor's `Building3D` is CSS 3D (no library): five floors that slowly turn (paused on
  hover, still with reduced motion); hover/tap a floor or legend row to pull it out and show its
  size. Made-up floor data.
- **Own it / "Own your site, don't rent it." (03, `Compare`):** a table comparing a Forte
  site with website builders (Squarespace, Wix, Pixieset) for creators: design, running cost,
  ownership, bookings, who builds it, time to launch (builders win: "an afternoon") and updates
  (a tie). Forte column is a warm-edged card. Data in `site.compare` (DRAFT); keep every claim
  about the builders true and general, no competitor prices. Rows become cards on phones.
- **Services ("Two things, done properly."):** two services, websites first.
  - `ai`, "AI Solutions": merges the old AI, Automation, Dashboards & Internal Tools
    and Apps & Custom Software. `/services/automation`, `/dashboards`, `/product-development`
    redirect to `/services/ai` (as do the older Portfolio/Real Estate → `/services/websites`).
  - `websites`, "Websites for creators" (card label) / "Custom websites for creators": creators only
    (photographers, YouTubers, podcasters, artists) **and realtors**, treated as creators who market
    listings on Instagram/YouTube (listing pages with 3D building views). No other local businesses.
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
  glow and badge style. Then title =
  the plain `label`, subline = `output`, `highlights` chips, one `example` line
  ("e.g. …") and "Explore →". No card numbers.
- **Work ("Real systems, real users."):** two items: the Mridul Pahwa portfolio and
  Forte Resume (`/work/forte`). Counter reads 001 / 002. Card layout is a 2-column grid:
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
- **Process:** six LOCKED steps; copy in "we" voice. Each step has a `when` (Day 1, Days 2–3,
  Week 1, Weeks 2–3, Week 4, Launch; DRAFT, a typical 2–4-week creator site) shown after its
  number, and a timeline in the pinned panel lights up step by step with `--progress`.
  "AI projects vary; your proposal sets the dates." 
- **FAQ:** on the home page, **tabs** "Creators | Businesses" show the first
  `site.faq.homeCount` (5) questions of one group, plus "See all questions (17) →" to
  **`/faq`**, which lists every question in both groups. The tab follows the hero
  choice until the visitor picks one. Order in `content/site.ts` decides which 5 show.
  Two groups (`site.faq.groups`), "For creators" (ownership, updating it yourself, 2–4 weeks, domain/hosting/email,
  Calendly/Instagram, monthly cost, AI assistant add-on), then "For businesses" (the
  approved 10). Numbering runs on across groups.
- **Contact:** the hero choice pre-selects "What do you need?" (also when picked after
  load) until the visitor chooses in the form. 5 fields: "What do you need?" (A website / AI software, required radios,
  `NEED_OPTIONS` in `lib/contact.ts`), name, email, message, optional budget. The message
  placeholder and budget options follow the need (`BUDGET_OPTIONS[need]`; the server checks
  the budget belongs to that need). The email subject says "website" or "AI software".
  Replies "within 24 hours" (LOCKED).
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

## Detail pages (services, case studies, FAQ)

- **One call to action per page: the footer** ("Book a 30-min call" / "Let's build it.").
  No extra dark CTA box and no big "Next" panel at the bottom; the next service or case
  study is a small "Next: … →" link at the right of the top link row.
- **Service visuals:** Websites shows the live Mridul Pahwa site (`preview`); AI Solutions
  shows `AiDashboardMock` + `AiAssistantMock` (`mockups: "ai"`), always-light app UI on a
  dark periwinkle stage, labelled "Illustrative · made-up data". No stock or AI-generated photos.
