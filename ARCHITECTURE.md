# Forte site: architecture and decisions

Read this before changing the site. It records how the project is laid out and
every decision made so far, so you rarely need to re-read the whole codebase.
**Keep it current:** when a decision changes, update this file in the same change.

## What this is

Marketing site for **Forte**, a small software studio. **The main site is for
creators only.** It's pitched as a way to **get found** by the brands and clients looking
for them (own site + Google + AI answers + inquiries), with the custom website as the core;
see "Get found" below. A second offer, **AI software** for small
businesses (AI, automation, dashboards, apps), has its own standalone landing page,
`/solutions/ai`, linked from the footer and not from the navigation. One home page,
plus the websites service page, four creator landing pages, case studies, `/faq` and `/solutions/ai`. Contact
form emails enquiries.

- Next.js 16 (App Router, Turbopack), React 19, TypeScript. Next 16 differs from
  older versions: check `node_modules/next/dist/docs/` before using Next APIs.
- Styling: plain **CSS Modules** + global tokens in `app/globals.css`. No Tailwind.
- Deps: `resend` (contact email), `@vercel/analytics` (cookieless Web Analytics, `<Analytics />` in
  `layout.tsx`; turn it on in the Vercel project), `simple-icons` (social/WhatsApp SVG paths), `cobe` (the
  WebGL globe in Get discovered, ~7 KB gzipped, imported only when the section nears the screen).
- Deploys on Vercel. Commands: `npm run dev`, `npm run build`, `npm run lint`, `npx tsc --noEmit`.

## Where things live

| Path | What |
| --- | --- |
| `content/site.ts` | **All home-page copy and data** (`links`, `site.*`). Edit copy here, not in components. Comments mark copy LOCKED (approved), DRAFT, PENDING. |
| `content/servicePages.ts` | Extra copy for `/services/[slug]` (service basics come from `site.services.items`). |
| `content/caseStudies.ts` | Copy for `/work/[slug]` case studies. `null` fields render a visible placeholder. |
| `app/page.tsx` | Home section order: Hero, StyleExplorer, Discover, Compare, Services, Work, Reviews, Process, Faq, Contact, then Footer. |
| `app/layout.tsx` | Fonts, metadata, favicons, pre-paint theme script, `SiteHeader`. |
| `app/services/[slug]`, `app/work/[slug]` | Detail pages + their `opengraph-image.tsx`. |
| `app/websites/[slug]` + `content/creatorPages.ts` | Landing page per kind of creator (photographers, youtubers, realtors, podcasters) and all its copy. |
| `app/websites/seo` + `content/seoPage.ts` | `/websites/seo`, "SEO and AI search for creators": the Get found offer as its own page (a static route beside `[slug]`). |
| `components/GetFoundTiers.tsx` | The three Get found layers (cards), shared by `/services/websites#get-found` and `/websites/seo`. |
| `app/guides` + `content/guides.ts` | `/guides` (list) and `/guides/[slug]`: plain answers to questions creators search, with `Article` + `FAQPage` data. |
| `app/llms.txt/route.ts` | `/llms.txt`: a plain summary of Forte for AI assistants, built from the content files (static). |
| `app/sitemap.ts`, `app/robots.ts` | Built from the content files, so a new service, case study or creator page is listed automatically. |
| `app/faq` | Full FAQ page (every creator question). The home FAQ shows the first few. |
| `app/solutions/ai` + `content/ai.ts` | AI software landing page and all its copy (hero, what we deliver, business FAQ, contact). |
| `app/not-found.tsx` | 404 page (copy in `site.notFound`). |
| `components/JsonLd.tsx` | schema.org structured data: `ProfessionalService` + `WebSite` (home), `Service` (service, creator and AI pages), `FAQPage` (`/faq`, creator and AI pages), `BreadcrumbList` (every inner page). No review markup: Google ignores reviews a business posts about itself. |
| `lib/og.tsx` | One share-image layout (`ogImage`) used by every `opengraph-image.tsx`; warm for creator pages, periwinkle for software. |
| `lib/siteUrl.ts` | Absolute site URL (metadata base, JSON-LD). |
| `app/opengraph-image.tsx` | Home share image: a small copy of the hero with the Kai Rivers site (JSX, inline styles). |
| `app/api/contact/route.ts` + `lib/contact.ts` + `lib/email.ts` | Contact form: size limit, honeypot (`company` field), validation, Resend send. |
| `components/` | One component per section, each with its own `.module.css`. |
| `components/demo/` | Interactive demo (Dashboard → AI agent → Automation), shown in the AI page's hero. Data in `site.demo`. |
| `components/Reviews.tsx` + `ReviewsCarousel.tsx` | Section 04 "Kind words" (customer reviews carousel). Data in `site.reviews`. |
| `components/services/AiAppMocks.tsx` | AI page visuals: a dashboard and a staff assistant drawn in HTML/CSS (fictional "Northside Outfitters", made-up data). |
| `components/SiteMock.tsx` | Illustrative mockup (CSS only) on the Websites service card. |
| `components/HeroRotator.tsx` + `CreatorChip.tsx` | Hero h1 + subline from `site.hero.slides` (one slide now; it rotates only if there are more); the rotating creator-kind chip. |
| `components/HeroShell.tsx` | Hero row shared by home and the AI page: copy panel + proof strip (`HeroProof`) + dark visual panel (`tone` warm/cool). |
| `components/Logo.tsx` | The Sora logo ("F" tile letter + "forte" wordmark) as SVG paths, so Sora isn't loaded. Also used by share images. |
| `components/work/` | Work visuals: `diagrams.ts` maps `item.diagram` (or a service's `preview`) → component. `SitePreview` = a screenshot (`public/previews/*.webp`, 1440px wide) in a browser frame that loads the live site in an iframe on click. `ForteDiagram` is an unused illustrative mockup. |
| `components/Discover.tsx` + `components/discover/` | Get discovered: a brand finds a creator on a globe (`DiscoverStory`: cobe globe, timeline, cards). Data in `site.discover`. |
| `components/OwnStack.tsx` | Compare's exploded view: four 3D plates (domain, design, content, hosting) with who owns each; switch Forte / builder. Data in `site.compare.stack`. |
| `components/ProcessBuild.tsx` | Process: a CSS 3D site mockup in the pinned panel that builds up step by step from `--progress`. |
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
  diagrams, service-page mentions or copy about it, and Outrider is never named.
  **Exception: Arcfield** (`/work/arcfield`, arcfield-autonomy.vercel.app), the owner's own
  platform for selling fleet software to robotics teams, is shown (owner's call). Our copy
  describes its simulated dashboard and names no past employer and none of its figures.
  `/work/fleet-dashboard` and `/work/yard-inventory` redirect to `/#work`.
- **Code ownership is a paid add-on for AI software.** By default we host and maintain
  the software and the client has full use of it; owning the source outright is priced
  in the proposal. The AI page (its step 06 and its FAQ "Do I own the software?") says this.
  **Creator websites are fully the creator's**: domain in their name, photos, content
  and the site itself. They run on Cloudflare's free plan, so the only running cost is
  the domain (~$15/yr), unlike Squarespace/Pixieset; the AI assistant add-on has a
  small running cost and the Get found monthly plan is optional, both set out in the proposal. Keep every mention consistent.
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
  wordmark **"forte" in lowercase, Sora 600**, both drawn as SVG paths outlined from Sora
  (`components/Logo.tsx`; `site.name` stays "Forte"). OG images use the same paths.
- **Favicons:** `public/brand/forte-icon-sora-{dark,light}.svg` (the F is an outlined path), switched by
  `prefers-color-scheme` in `layout.tsx` metadata. No `favicon.ico`.
- **Fonts** (next/font, CSS vars in `:root`): `--sans` Inter (body), `--display`
  Space Grotesk (all `h1–h3`), `--mono` JetBrains Mono (labels, eyebrows, buttons). **Three fonts only**;
  the logo is SVG. `--serif` is a system serif stack used only inside the creator-site
  mockups (Editorial style, signatures), never for site text. Buttons stay mono uppercase.
- **Accent: periwinkle**, not green. Dark: `--deep`/`--light` `#9aa8ff`, `--glow` `#5161d2`.
  Light theme: `--deep` `#3947b3`. Glows/shadows use `rgba(81, 97, 210, a)`.
  `--light` is for text on always-dark panels, so it stays light in both themes.
  `--amber`, `--green`, `--error` are status colours only (chips, demo), not brand.
- **Warm creator palette** (coral → pink → violet: `--warm-1/2/3`, `--warm-grad`,
  `--warm-text`, `--warm-bg`; darker in the light theme for AA, bright again inside
  `.on-dark`). Periwinkle stays the brand accent; warm marks **creator-facing** things
  only: the home hero's sunset glow and eyebrow dot, the websites service card, the
  style explorer (selected type, feature dots, real-example badge), the FAQ "For creators" label.
- **Accent word:** each section heading marks one word with `*…*` in `content/site.ts`;
  `accent()` (`components/Accent.tsx`) renders it as `.accent` (the heading's own font, upright, in the warm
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
  Some panels stay dark in both themes (`.on-dark`: hero visual panel, Reviews, Services band, Process, Contact, footer).
- Token names are historical: `--panel` = main surface, `--ink` = primary text,
  `--frame` = page background behind panels. Always use tokens, not raw hex.
- **Layout:** the page is a `.frame` with 12px padding and 12px gaps; every
  section is a rounded panel (`--r-panel` 28px). Cards `--r-card` 20px, buttons `--r-btn` 12px.
- `.spec` gives a panel its hairline edge (the old corner and ruler ticks are gone).
- **One decorative motif: the section eyebrow.** `<Label title warm? tone?>` renders a 6px dot
  (periwinkle, or the warm gradient on creator sections) + mono caps title. No section numbers,
  no "(F — 0N)", no Work counter, no FAQ or deliverable numbers, no "Fig." captions; detail-page
  row titles use the same dot. Numbers stay only where they mean an order: Process "Step 0N",
  its 01/06 counter and timeline, and numbered steps on detail pages.
- **Spacing:** a 4px scale (`--space-1` … `--space-9` = 4 8 12 16 24 32 48 64 96) and three
  section tokens used by every panel: `--pad-x`/`--pad-y` (64 desktop, 48 below 1100px,
  24/40 on phones), `--head-gap` (16, eyebrow → heading → intro) and `--section-gap` (48, 32 on
  phones; heading block → content). Section headings are all `clamp(40px, 4.4vw, 64px)`. Use
  tokens, not one-off values, for layout spacing.
- Headings: large, tight (`letter-spacing` about -0.03 to -0.045em, weight 700). Eyebrows/labels/buttons: mono, uppercase, letter-spaced 0.08em.
- Motion: `.reveal`, `.reveal-mask`, `.reveal-seq` scroll animations in `globals.css`; respect `prefers-reduced-motion`.
- **Interactive touches** (all off or still with reduced motion; hover-only effects have no
  touch equivalent and aren't needed there):
  - Style explorer: hovering a style previews it on the mockup; clicking keeps it.
    The mock sites react to hover like real ones (links take the accent, buttons lift and press
    in on click, cards rise, photos zoom, play buttons grow), in `CreatorSiteMock.module.css`.
    They get a hand cursor; clicking one (the `CLICKABLE` list in `CreatorSiteMock`) shows a short
    note where it was clicked, "Just a preview. Book a call and we'll build the real one for you."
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
  - Hero proof strip: figures with one number ("$15/yr", "24h", "1,000+") count up once on
    load (`CountUp`), width fixed; ranges and ratios ("2–4 wks", "24/7") stay still.
  - Hero 3D tilt (`HeroShowcase`): the Kai Rivers desktop leans toward the mouse (`--tx`/`--ty`,
    eased in JS) with a faint glare, and the phone and its notification drift the other way
    (parallax). Mouse only; still with reduced motion.
  - **Panels recede** (`globals.css`, `panel-recede`): on desktop each main panel shrinks to 93%
    and dims over its last screen of scrolling (CSS `animation-timeline: view()`, range `exit`),
    so the next one seems to slide over it. Off for reduced motion, phones and unsupported browsers.
  - **Page transitions** (React `<ViewTransition>`): a Work card's preview and title morph into the
    case study's (`work-visual-{slug}`, `work-title-{slug}`, `share="morph"`, blur mid-flight);
    other page changes crossfade (260ms). The theme toggle keeps its own circle (`data-vt`).
  - **Work laptop**: each Work preview sits in a CSS laptop (bezel, camera, deck) whose lid opens
    from -72° as the card scrolls in (scroll-driven; open where unsupported). Screenshots are one
    screen tall, so there's no scrolling inside the screen.
  - **Contact sent**: the fields blur back, a letter drops into an envelope, the flap folds and it
    flies off (~2s, `ContactForm`), then the success line shows. Not shown with reduced motion.
  - **Find your style**: a new type swings in (`.flip`, keyed by type); a new style sweeps a band of
    light across the mockup while its colours blend (the mockup's palette variables are registered
    with `@property` in `globals.css` and transition on `.frame`).
  - `Spotlight` (global `.spotlight`, `usePanelPointer`): a faint periwinkle light follows the
    mouse on the Services band, the Process panel and Contact (the hero keeps its own glow).

## Layout and scroll behaviour

- **Navbar** (`SiteHeader`): open at the top (`--header-h-top` 76px, 64px on phones),
  becomes a floating 48px capsule once scrolled (`--header-h` 60px clearance).
  - **Desktop (≥1100px):** four inline links on the left, inside one capsule with a highlight pill that slides
    to the hovered link and rests on the current page's: **Websites** (warm dot)
    (`/services/websites`), Work, Process, FAQ ("Book a call" covers Contact; AI software is
    not in the navigation, only the footer); logo centred; theme toggle + solid "Book a call" (`site.nav.book`)
    on the right. No menu button. **No socials in the bar** (they live in the
    drawer and the footer).
  - **Below 1100px:** logo left; compact "Book a call" + round menu button that
    opens a left drawer (wordmark + `site.availability`, links Home, Websites,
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
- **Phones only (≤720px; desktop is untouched):**
  - **One panel per section:** sections that are two panels on desktop join into one on phones,
    so they don't read as separate islands: Find your style (light panel, dark stage inset),
    Services (the dark band holds the card), Work and Process (heading panel and track butt
    together; Process's gradient fades into the steps).
  - **Bottom bar** (`MobileCta`, in `layout.tsx`): "Book a 30-min call" + WhatsApp, fixed to the
    bottom. Shows after the first screen, hides while Contact or the footer is in view.
  - **Shorter page** with `Fold` (`components/Fold.tsx`, phone-only toggle; on desktop it renders
    the content as before): Work's "What we built" folds behind a toggle; Process is a list of step
    titles, tap one to read it. The Services card drops its drawing.
  - **Touch:** swipe the review quote (no arrows on phones, bigger dots); swipe the Find your style
    mockup to change style ("Swipe the site…" hint). Form: email keyboard, no autocaps on email.
  - **Safe areas:** `viewportFit: "cover"`; the frame, header and bar pad with
    `env(safe-area-inset-*)` (0 on desktop). `usePhone()` (`lib/usePhone.ts`) is the shared check.
  - Weight on a phone (production build, compressed): about 370 KB in all, of which JS 171 KB and
    fonts 108 KB.
- **Phones (≤720px):** `.screen` panels (Compare, Reviews, FAQ, Contact), the hero copy panel and
  the Find your style stage are at least one screen tall (`100svh - 24px`).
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

- **Hero:** one headline (`site.hero.slides`, a single slide; `HeroRotator` only rotates if
  more are added): "Get *found* by the brands and clients looking for {creators}" (owner's
  pick, December 2026; replaced "Custom websites that grow your *brand*…"). Eyebrow
  "Get found · for creators". The
  `{creators}` token renders `CreatorChip`: a chip that rolls up through
  `site.hero.creatorKinds` (YouTubers, Instagrammers, Photographers, TikTokers, Podcasters,
  Streamers, Realtors) every ~1.7s, each in its platform's colour with a small
  simple-icons mark (camera is our own). Platform colours + icons only, never
  recreated platform logos or wordmarks. All kinds share one cell, so the chip keeps
  the widest width; it ends the headline so shorter words leave space at the line
  end, not mid-sentence. Reduced motion shows "YouTubers" only; screen readers hear "creators".
  Subline: "Your own site, set up to show up on Google and in AI answers, with every inquiry sent
  straight to your inbox. Fixed price, yours to keep." (the strip covers time and reply).
  The visual panel (`HeroShell`, warm glow) is `HeroShowcase`: a **made-up YouTuber's site**
  (Kai Rivers, kairivers.com, the YouTuber mockup from Find your style, `CreatorSiteMock` desktop + `device="mobile"`)
  with the phone overlapping the desktop's corner, told in **three steps**: one caption at a time
  under them, the part it names lit and the rest dimmed: (1) "Found when brands search"
  (desktop), (2) "Looks right on every phone" (phone), (3) "Built to turn viewers into inquiries",
  as a "New collab request from your website" Mail notification drops onto the phone. No label
  under it (the owner's call). No promise of results ("more clients"). ~3.8s a step,
  only while on screen; the dots jump to a step and stop the cycle. Reduced motion: all lit, the
  three lines listed. Copy in `site.hero.showcase`. The real site (Mridul Pahwa) lives in Work,
  not the hero. No hint pill above it on the home page (the caption does that job).
  The mockup's phone status and address bars are sized in cqi, so they scale with any phone size.
  The hero renders it with `vivid` (`data-vivid`): a sunset palette (cream page, orange → pink →
  violet photos, gradient buttons, coloured kicker/badge, ringed avatar) and its own content
  (`YT.vivid` in `CreatorSiteMock`): river/glacier/summit/camp thumbnail art (`Thumb scene`),
  different videos, and calls to action aimed at sponsors: "Work with me" as the main nav button
  (Subscribe quieter beside it), "Sponsor a video" by the featured video, and a dark "Sponsor a
  video" strip (audience line, made-up brand marks, "Get the media kit") right under it. Find your
  style keeps the plain styles and the original hiking videos.
  Single main CTA "Book a 30-min call" (LOCKED), secondary "See the work". No chips.
  The copy panel ends with a **proof strip** of three figures (`site.hero.stats`), all backed
  by the FAQ/Compare, with short labels: "2–4 wks to launch", "$15/yr to run it", "24h to reply".
  **Phones:** the copy panel fills the first screen (bigger h1, copy at the top, both buttons at the
  bottom just above the figures), the three figures stay in one row, the main CTA is full width and "See the work" is
  a quiet text link; the home hint above the preview is hidden (the preview has its own button;
  the AI page keeps its demo hint).
  No founder photo or founder line in the hero. The copy is centred in the space above the strip, so a
  tall side-by-side panel never shows an empty block under the CTAs. The h1 is sized to its column
  (container query, `clamp(38px, 8.2cqi, 64px)`).
  Requirements: the CTA is fully visible at 1280×650, 1366×650, 1440×760 and 1536×730;
  copy and visual sit side by side (filling the window) only from 1100px; below that
  they stack at natural height (no full-screen min-height), so the visual follows the CTAs;
  at 390px no horizontal scroll.
  **Share image** (`app/opengraph-image.tsx`, home only): a small copy of the hero, drawn for
  next/og: logo, eyebrow, the headline with its accent word in the warm gradient (reads
  `site.hero.slides[0].headline`), the three figures, and the Kai Rivers site (desktop + phone with
  the collab request). Share text: `site.seo.shareTitle` + `site.seo.description` (~155 characters).
  Headings use Space Grotesk Bold from `assets/fonts/SpaceGrotesk-Bold.ttf` (static TTF, since
  next/og can't read variable fonts; OFL licence beside it). It's the image's only font.
- **AI software page (`/solutions/ai`, `content/ai.ts`):** a standalone landing page for small
  businesses, same parts as home: `HeroShell` (cool tone) with "AI-powered software that makes
  your business more *efficient*.", proof strip (24/7 support, 1,000+ Forte Resume signups, 24h)
  and the interactive **LiveDemo** (`id="demo"`); the app mockups (`#build`); what we deliver,
  where it helps, relevant work (Forte Resume, Mridul's project dashboard, Arcfield), how we'll work
  (Process steps, step 06 with the source-code add-on wording), tools; the business FAQ (all 10)
  and Contact asking about AI software. `/services/ai` and the older AI service URLs redirect here.
  **Demo on phones** (≤720px): the stage is 408px, sized to the dashboard so there's no
  empty space under the table; the chat clips older messages at the top.
- **Creators only on the main site:** hero, Services, FAQ, contact and `site.seo` are all about
  creator websites. Work keeps Forte Resume, labelled "our own product".
- **For creators / "Find your style.":** replaced the old scrolling strip, which
  didn't say what a site does. Left: type picker (Photographer, YouTuber, Podcaster,
  Artist, Streamer, Videographer, Fitness creator, Realtor) and style picker (Minimal, Bold,
  Editorial, Neon, Playful, Brutalist, in a 3×2 grid; each label previews its look). "What
  this site does for you" is three numbered buttons under the mockup plus one line of text.
  **Pins appear only on demand:** hovering, focusing or tapping a button shows its numbered pin
  on the mockup and outlines the part it describes in pink; leaving hides it (a tap keeps it
  until tapped again). Until then the line shows a hint ("Hover/Tap a point to see it on the
  site", `site.styleExplorer.pinHint`). No auto-cycling. Each layout places its pins with
  `<Pin n corner flip>` inside the element it describes (`pinHost`). On Photographer (Mridul Pahwa)
  and Videographer (BoujeeWorks) the line also carries a "Real example" link (`real` on the type). The mockup is aria-hidden; the buttons are the
  accessible version. On desktop the whole section fits the window: the mockup is sized from the window height. Right: a dark stage whose
  glow takes the type's colour, with `CreatorSiteMock`, a full illustrative site (made-up
  names, gradient "photos") that restyles live. Labelled "Illustrative designs · made-up
  names"; never present these as clients. Stacked below 1100px in the order pickers →
  mockup → features, so a tap shows its effect. **Phones (≤720px):** the pill pickers are
  replaced by two dropdowns ("I'm a", "Style") at the top of the dark stage, right above the mockup;
  the stage fills the screen and shows the mockup's **mobile view** only, with no
  feature buttons or caption under it (only the "Real example" link, on types that have one).
  **Mobile view:** every layout has a phone version (`<CreatorSiteMock device="mobile">`: phone frame,
  status bar, address bar at the bottom). Desktop shows the desktop site by default with a
  "Desktop / Mobile" switch under the mockup (`site.styleExplorer.devices`). How it works: the page
  becomes a container 2.5× the screen width and only `.site` (its first 40%) shows, so every cqi
  size grows to phone proportions; `.frame[data-device="mobile"]` rules restack each layout (nav
  links in a second row, rows of cards scroll sideways, the Artist sidebar becomes a header, the
  podcast episode reads like a now-playing screen: cover, player, then title and guest; the
  Realtor hero is short with a one-line search so the 3D building shows on the first screen).
  A new type needs its mobile rules too. **To add a type:** an entry in
  `site.styleExplorer.types` + a layout and palette in `CreatorSiteMock`, with three pins. **A style:** an
  entry in `styles` + one `[data-style]` block of CSS variables.
  **Type = structure, style = look:** each type has its own navbar, logo, hero and signature
  section so the sites never look like one template recoloured (Photographer: centred logo,
  full-bleed hero, masonry; YouTuber: portrait avatar + Subscribe, featured video beside its title
  and chapters, latest-videos row, brand strip with made-up brand marks (no banner, and no
  play-button logo as the avatar); Podcaster: "Listen on" icons, the episode beside its cover art
  (guest, waveform player, show notes, rating), episode list with mini covers; Artist: left
  sidebar with a newsletter signup, offset artwork with edition and print sizes, prints hung at
  different heights with "3 left"/"Sold out"; Streamer: live badge, stream (game, split timer,
  webcam) + chat (badges, emotes, a sub alert), stream info bar, weekly schedule; Videographer:
  menu-only nav, letterboxed showreel (timecode, scrubber, festival laurel), filter chips,
  projects listed like film credits; Fitness:
  promise headline with stats, program cards showing the training week; Realtor: utility bar,
  listing search, 3D building). Neon adds glows, Playful adds outlines with offset shadows,
  Brutalist uses mono caps, black rules, greyscale photos and yellow buttons.
  Eight types and six styles is about the limit for the wrapping pickers; beyond that, make
  the type row scroll sideways.
  Styles only change colours, fonts, corners and photo filters, so every type works in every style.
  **Illustrations** (CSS only, in `CreatorSiteMock`): `Pic` (generic gradient scene), `Person` /
  `Avatar` (made-up head and shoulders, four looks), `Thumb` (video thumbnail: scene, person, big
  title text, duration, watched bar), `CoverArt` (podcast cover: a table setting), `Art` (paintings:
  river, herons, fog, dusk), `Film` (film stills: dusk with a couple, morning, night) and `Game`
  (a platform game for the stream). Each image should show something specific to the creator,
  not an empty gradient. Scenes use `.pic` so the style filters (greyscale, saturation) apply.
  The Realtor's `Building3D` is CSS 3D (no library): five floors that slowly turn (paused on
  hover, still with reduced motion); hover/tap a floor or legend row to pull it out and show its
  size. Made-up floor data.
- **Get discovered / "Brands search. They find *you*." (`Discover`):** always-dark `screen`
  panel between Find your style and Compare. Left: heading + three numbered steps (A brand goes
  looking, They land on your site, They get in touch); right: a dotted `cobe` globe telling the
  same story in a ~13.6s loop: a made-up brand ("Alpine Gear Co.", Berlin) types a search and
  picks kairivers.com, a warm arc flies Berlin → Vancouver as the globe turns, Kai Rivers' site
  card rises (media kit → "Downloaded"), then the hero's mail notification arrives; faint
  periwinkle dashes run between other cities. **Search / Ask AI:** the search card alternates each
  loop between a search engine (results list) and an AI assistant (the question, an answer naming
  Kai Rivers and a "Source kairivers.com" chip the arc flies from), so the section shows SEO and
  GEO without the jargon. Generic labels and a sparkle icon only, never a real product's logo or
  look. Clicking a tab switches and restarts the story (tabs are out of the keyboard order, like
  the rest of the aria-hidden stage); reduced motion shows the AI answer. The intro and steps 1–2
  name Google and AI assistants. Under the steps, "How we get you found →" links to
  `/websites/seo` (last, after the steps, when stacked). The steps light with the story; clicking one jumps
  there and holds it (click again to resume). Cards are fixed HTML over the canvas (no CSS anchor
  positioning needed); the globe is aria-hidden, the steps are the accessible version. Runs only
  while on screen; a drawn sphere shows while cobe loads or without WebGL. Reduced motion: the
  finished scene, drawn once, all steps lit. Stacks below 1100px as heading → globe → steps.
  No "illustrative" label under it (the owner's call); it shows how discovery works, never
  promises sponsors. Copy in `site.discover` (DRAFT).
  **Exploded view (`OwnStack`)** under Compare's heading: "What's inside your site", four
  isometric CSS 3D plates (your domain, the design, your content, hosting) collapsed into one
  block until seen (`InViewFlag`), then spread apart, each with a tag. A switch shows "A Forte
  site" (all warm, tagged Yours / $0) or "Website builder" (greyed; design and hosting "Rented"
  and slid off the stack, domain "On their plan", content "Locked in"). Claims match the rows.
- **Own it / "Own your site, don't rent it." (`Compare`):** a table comparing a Forte
  site with website builders (Squarespace, Wix, Pixieset) for creators: design, running cost,
  ownership, being found (set up for Google and AI answers vs search settings you fill in), bookings, who builds it, time to launch (builders win: "an afternoon") and updates
  (a tie). Forte column is a warm-edged card. Under the table, beside the note, links to the
  two comparison guides (`site.compare.guides`: Squarespace vs a custom site, Pixieset vs your own
  site; 28px rows with a mouse, 44px on touch). Data in `site.compare` (DRAFT); keep every claim
  about the builders true and general, no competitor prices. On phones a warm key card
  (A Forte site ✓ / Website builders ○, with the builder names) replaces the column headings, then
  each row is its label, our answer and the builders' answer muted underneath, marks in a fixed column.
- **Services ("Everything it takes to be *found*."):** one service, `websites`, "Websites for creators"
  (card label) / "Custom websites for creators": creators only (photographers, YouTubers,
  podcasters, artists) **and realtors**, treated as creators who market listings on
  Instagram/YouTube (listing pages with 3D building views). No other local businesses.
  Card chips include "Found on Google & AI answers". Its detail page shows the Mridul Pahwa site via `preview`,
  then "What we deliver", then **"How we get you found"** (`#get-found`, see Get found below); "Relevant work" → Mridul Pahwa and BoujeeWorks
  (`content/servicePages.ts`; an entry links with `caseSlug` or `href` + `linkLabel`).
  Old Portfolio/Real Estate URLs redirect to `/services/websites`.
  **Layout:** on desktop the whole section (compact dark band + card) fills the
  window (`100svh - 24px`). One wide card: `SiteMock` (illustrative creator site drawn in CSS,
  made-up data) on a warm dark stage beside title = `label`, subline = `output`, `highlights`
  chips, one `example` line ("e.g. …") and "Explore →". Stacked below 900px (visual 16:10).
- **Work ("Real systems, real users."):** four items: the Mridul Pahwa portfolio, BoujeeWorks
  (a YouTube video editor's site, `/work/boujeeworks`: replaced a Canva site, own domain, overall
  leads up 60%, the owner's figure), Arcfield (`/work/arcfield`, "our own product": fleet
  software for robotics teams with a live simulated dashboard) and Forte Resume (`/work/forte`, labelled "our own product"). No counter. Card layout is a 2-column grid:
  **summary (name, title, line, case link) top-left, visual/live preview top-right,
  "What we built" bullets below the summary** (thin top border). Stacks
  summary → visual → bullets below 1100px. Live sites (Forte, portfolio, BoujeeWorks, Arcfield) use
  `SitePreview` (screenshot first, live iframe at 1440px scaled on click). Diagrams are illustrative, never real screenshots.
- **Reviews / Kind words:** dark `screen` panel, centred heading "In their
  words." in the standard section-heading style (sentence case, `--display` 700,
  no caps or italics), quotes in `--display` 500, five stars, crossfading quote (all slides in
  one grid cell), initials avatar + name + "Role · City", ← dots → controls.
  Autoplays every 7s while on screen; stops once the visitor uses a control, pauses on
  hover/focus, never autoplays with reduced motion. No "Trusted by" logos or
  "read all reviews" links (they'd be made-up claims or dead links).
  The reviews are real customer reviews (confirmed by the owner, December 2026). Only add
  real ones, with the customer's permission.
- **Process:** six LOCKED steps; copy in "we" voice. Each step has a `when` (Day 1, Days 2–3,
  Week 1, Weeks 2–3, Week 4, Launch; DRAFT, a typical 2–4-week creator site) shown after its
  number, and a timeline in the pinned panel lights up step by step with `--progress`.
  "Your proposal sets the exact dates." Step 06 ends "The domain, the content and the site
  itself are all yours." (approved change; the AI page keeps the source-code add-on wording).
- **Process mockup (`ProcessBuild`):** in the pinned panel between the heading and the timeline,
  a tilted Kai Rivers site that builds itself from `--progress`: dashed sketch (01), grey layout
  blocks (02), cream page with gradient hero and buttons (03), name, title and thumbnails (04),
  review notes (05), then at Launch the layers settle together, the address bar shows
  kairivers.com with a green "Live" chip and the frame glows. Layers float apart in 3D until
  launch. Only where the panel is pinned (≥900px wide, ≥560px tall) and when it has ≥120px of
  height; in windows under 880px tall it takes the intro paragraph's place (intro hidden there).
  Steps turn current at 40% from the top (`StepCounter line`), and step 06 has a 30svh tail on
  desktop, so the panel stays pinned while the launch finishes.
- **FAQ:** the home page shows the first `site.faq.homeCount` (5) creator questions (heading left,
  list right from 1100px), plus "See all questions (8) →" to **`/faq`**, which lists them all.
  Order in `content/site.ts` decides which 5 show. One group, "For creators" (ownership,
  being found on Google/ChatGPT (no ranking promised), monthly cost, 2–4 weeks, updating it yourself, domain/hosting/email, Calendly/Instagram, AI
  assistant add-on). The approved 10 business questions are on `/solutions/ai`.
- **Get found (`site.getFound`, DRAFT):** the creator offer packaged as SEO + GEO/AEO (being found
  in AI answers), in plain words. Three layers, shown as cards on `/services/websites#get-found`:
  **The basics** (in every site: titles, sitemap, structured data tying the site to the creator's
  profiles via `sameAs`, an About facts block, Search Console in their name), **Get discovered
  setup** (one-time add-on: niche search research, pages for those searches, media kit as a web
  page, "Work with me" page, profile consistency, Google Business Profile for photographers and
  realtors) and **Discovery care** (optional monthly: new pages, a monthly AI visibility check in
  ChatGPT/Perplexity/Google AI answers, plain-English report, cancel any time). Prices are in the
  proposal, not on the site. Never promise a ranking or an AI mention; it's an offer, so never
  claim a client uses the add-on or the plan. The running-cost FAQ says the plan is optional, so
  "the only running cost is the domain" stays true. Each creator page has its own SEO row
  (`foundTitle` + `found` in `content/creatorPages.ts`), linking to `/websites/seo`.
  **Keywords:** use the words people search, "SEO" and "AI search"; GEO/AEO appear only once,
  explained, on `/websites/seo`. Never on the home hero or in Discover (plain language there), and
  never repeated for its own sake. They sit in: the `/websites/seo` page (title, h1, FAQ with
  FAQPage data), the services title ("Custom websites and SEO for creators"), the services row
  "SEO and AI search: how we get you found", each creator page's `foundTitle` ("SEO for
  photographers: how people find you", "Realtor SEO…", "Podcast SEO…") and the FAQ answer.
  **`/websites/seo`** order: what SEO and AI search mean, the three layers, SEO by kind of creator
  (links to the creator pages), what to expect (no ranking promise; weeks to months), real work
  (Mridul), questions. Linked from the services row, every creator page's SEO row, Discover's
  "How we get you found →", the footer ("SEO & AI search"), the sitemap and `llms.txt`.
  Forte practises it too: `/llms.txt` and `knowsAbout`/`areaServed` in the organisation JSON-LD.
  Not built yet: a free "Discovery check" lead magnet and a "found by brands" pin in Find your style.
- **Contact:** 4 fields: name, email, message, optional budget. What the visitor needs comes
  from the page (hidden `need` field): "A website" on the main site, "AI software" on the AI
  page (`<Contact need>`). The message placeholder and budget options follow it
  (`BUDGET_OPTIONS[need]`; the server checks the budget belongs to that need). The email
  subject says "website" or "AI software". Replies "within 24 hours" (LOCKED).
  "Text us on WhatsApp" sits in Contact next to "Prefer to talk first?" (and in the
  footer and drawer), not in the Work panel.
- **Readability:** small secondary text (service "e.g." lines, founder bio, hints)
  must pass WCAG AA in both themes: `--muted-2` on light/dark panels, `--muted-dark-4`
  on always-dark panels; nothing under 13px.

## Search (SEO)

- **Titles** put what people search first and the brand last ("Website design for photographers · Forte").
  They live in `content/` (`site.seo`, `seoTitle`, `faq.page.seo`, `creatorPages[].seo`), separate from
  the visible headings. Every page has its own title, description and canonical.
- **Creator pages (`/websites/[slug]`)** target one kind of creator each; `/services/websites` stays the
  general page. Order: mockup, what it does, what to put on the site, comparison table, real work (only
  where there is a case study), cost and timeline, questions, links to the other pages. **Each needs its
  own useful copy**; never clone one and swap the creator type. Realtors and podcasters have no
  client yet, so nothing there may imply one. They aren't in the navbar: the footer, `/services/websites`
  ("Made for"), Find your style and the matching case studies link to them.
- Never promise a search position. Audience is worldwide, so no city targeting.
- `GOOGLE_SITE_VERIFICATION` (optional env var) adds the Search Console tag; `BING_SITE_VERIFICATION`
  adds Bing Webmaster Tools' `msvalidate.01` tag (ChatGPT search and Copilot draw on Bing's index).
- **Name off-site: "Forte Solutions"** (`site.legalName`, matches the domain), so search and AI tools
  don't confuse the studio with other "Forte"s or with Forte Resume. It's the `alternateName` in the
  organisation and website JSON-LD and in `llms.txt`; use it on LinkedIn and in directories.
  On the site itself the brand stays "Forte".
- **Guides (`/guides`, `content/guides.ts`, DRAFT):** one real question per guide, the short answer
  first in a warm-edged box (AI assistants quote it), then sections, questions and "Read next".
  Only facts the site already states; other tools described truly and generally, no competitor prices;
  one mention of our offer at the end. Dated (`published`/`updated`; update when facts change).
  Linked from the footer, the sitemap, `llms.txt`, home Compare (the two comparison guides), and from creator pages a guide lists in `related`
  (a "Guide: …" link in the row its `topic` names: `cost` → "Cost and timeline", `found` → the SEO
  row, `include` → "What to put on…", `compare` → the comparison table). Not in the navbar. Guides
  so far: "How much does a photographer website cost to run?" (cost; photographers), "How do brands
  find creators to sponsor?" (found; YouTubers, podcasters), "What should a YouTuber's media kit
  include?" (include; YouTubers) and "Pixieset or your own website…" (compare; photographers; says
  what Pixieset is good at and recommends using both) and "Squarespace or a custom website…" (compare;
  photographers; says when Squarespace is the better pick, no prices, covers moving with redirects). PNG icons in
  `public/brand/` back up the SVG favicons for search results and phones.

## Working conventions

- Change copy in `content/*.ts`, not in JSX. Respect LOCKED markers (ask before changing).
- Keep the brand/voice rules above for any new copy.
- After changes: `npx tsc --noEmit`, `npm run lint`, and check the page in the browser (desktop and a narrow width; dark and light theme).
- Git: work on a branch, PR into `main`.

## Detail pages (services, case studies, FAQ)

- **One call to action per page: the footer** ("Book a 30-min call" / "Let's build it.").
  No extra dark CTA box and no big "Next" panel at the bottom; the next service or case
  study is a small "Next: … →" link at the right of the top link row.
- **Service visuals:** Websites shows the Mridul Pahwa site (`preview`); the AI page
  shows `AiDashboardMock` + `AiAssistantMock`, always-light app UI on a
  dark periwinkle stage, labelled "Illustrative · made-up data". No stock or AI-generated photos.
- The AI page is a landing page, so it also has its own FAQ and Contact sections.
- **Booking link:** `links.booking` is `/book`, a redirect (`next.config.ts`) to
  `links.calendly`, so the address people see is ours. It opens in a new tab (`linkProps`).
- Share images: every page has one (`lib/og.tsx`), including `/faq` and `/solutions/ai`.
