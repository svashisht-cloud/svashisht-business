/**
 * All site copy and mockup data lives here.
 *
 * LOCKED  = approved copy from the brief. Do not change without approval.
 * DRAFT   = taken from the Direction D design; awaiting approval.
 * PENDING = placeholder for an open decision (see comments).
 */


export const links = {
  // Branded booking link: /book redirects to `calendly` (next.config.ts), so the
  // address people see and share is ours, and the booking tool can change later.
  booking: "/book",
  calendly: "https://calendly.com/shubhv2/30min",
  email: "mailto:shubh@fortesolutions.in",
  linkedin: "https://www.linkedin.com/in/shubh-vashisht/",
  github: "https://github.com/svashisht-cloud",
  // International format, digits only.
  whatsappNumber: "14134099810",
  whatsappMessage: "Hi Forte, I'd like to talk about a project.", // DRAFT
};

/** Booking link that works from any page (falls back to the home contact form). */
export function bookingHref() {
  return links.booking.startsWith("#") ? `/${links.booking}` : links.booking;
}

export function whatsappHref() {
  if (!links.whatsappNumber) return null;
  return `https://wa.me/${links.whatsappNumber}?text=${encodeURIComponent(links.whatsappMessage)}`;
}

/** Props for a link: external URLs (and the booking redirect) open in a new tab. */
export function linkProps(href: string) {
  return /^https?:\/\//.test(href) || href === links.booking
    ? { href, target: "_blank", rel: "noopener noreferrer" }
    : { href };
}

export const site = {
  name: "Forte",
  /** The name to use off-site too (directories, LinkedIn), so search and AI tools don't
   *  confuse the studio with other "Forte"s or with Forte Resume. Matches the domain. */
  legalName: "Forte Solutions",
  /** Shown on hover over a live site preview (Work, service pages). */
  previewCue: "Scroll inside to explore",
  /** Button over a site screenshot; clicking loads the live site. DRAFT */
  previewLoad: "Explore the live site",
  // Navbar button (short form of the hero CTA). DRAFT
  nav: { book: "Book a call" },
  // DRAFT: shown at the top of the menu drawer. Update it as your calendar changes.
  availability: "Taking new projects for January",

  seo: {
    // DRAFT: page title and description match the hero.
    title: "Custom websites for creators, YouTubers & photographers · Forte", // DRAFT (keeps "websites": it's what people search for) (what people search first, brand last)
    // Shown under the link preview when the site is shared (keep it ~155 characters).
    description:
      "Custom websites for YouTubers, photographers and creators, built to be found on Google and in AI answers by the brands and clients looking for you.", // DRAFT
    // The share card's title (bigger and friendlier than the tab title). DRAFT
    shareTitle: "Forte: get found by the brands and clients looking for you",
  },

  // Phones only: the bar fixed to the bottom of the screen (booking uses hero.cta). DRAFT
  mobileCta: {
    whatsapp: "Text us on WhatsApp",
  },

  hero: {
    eyebrow: "Get found · for creators", // DRAFT
    // One headline (the site is for creators; AI software has its own page,
    // /solutions/ai). Kept as a list for HeroRotator, which rotates only when
    // there's more than one slide.
    slides: [
      {
        // "{creators}" becomes a chip that cycles through `creatorKinds`.
        // It sits last, so shorter kinds leave space at the end of the line, not mid-sentence.
        headline: "Get *found* by the brands and clients looking for {creators}", // DRAFT (option B, chosen by the owner)
        subline:
          "Your own site, set up to show up on Google and in AI answers, with every inquiry sent straight to your inbox. Fixed price, yours to keep.",
      },
    ],
    // DRAFT: kinds of creator shown in the rotating chip,
    // in their platform's colours (icon from simple-icons; "camera" is our own).
    creatorKinds: [
      { label: "YouTubers", icon: "youtube" },
      { label: "Instagrammers", icon: "instagram" },
      { label: "Photographers", icon: "camera" },
      { label: "TikTokers", icon: "tiktok" },
      { label: "Podcasters", icon: "spotify" },
      { label: "Streamers", icon: "twitch" },
      { label: "Realtors", icon: "home" },
    ],
    // Above the site preview in the hero visual. DRAFT
    hint: "What we build for you",
    // The hero visual: a made-up YouTuber's site (the Kai Rivers mockup from
    // Find your style), desktop + phone, told in three steps. One caption at a
    // time; the part it names lights up and the rest dims. No claims of results.
    // DRAFT
    showcase: {
      label: "What we build for you",
      steps: [
        { text: "Found when brands search" },
        { text: "Looks right on every phone" },
        { text: "Built to turn viewers into inquiries" },
      ],
      notification: {
        app: "Mail",
        time: "now",
        title: "New collab request from your website",
        text: "“Outdoor brand, June launch. Budget $2–3K.”",
      },
    },
    cta: "Book a 30-min call", // LOCKED (the site's one call to action)
    secondaryCta: { label: "See the work", href: "#work" }, // DRAFT
    // Strip at the bottom of the hero panel: three figures we can back (they
    // match the FAQ and Compare). Numbers count up once on load. DRAFT
    stats: [
      { value: "2–4 wks", label: "to launch" },
      { value: "$15/yr", label: "to run it" },
      { value: "24h", label: "to reply" },
    ],
  },

  // Section 02: "Find your style". Pick a kind of creator and a style; an
  // illustrative site (drawn in CSS, made-up names) restyles live. DRAFT.
  // Add a type: a new entry here + a layout and palette in components/explorer/CreatorSiteMock.
  styleExplorer: {
    label: "For creators",
    heading: "Find your *style*.",
    intro: "Pick what you make and how you want it to feel. Every site we build is designed around you, not a template.",
    typesLabel: "I'm a",
    stylesLabel: "Style",
    featuresLabel: "What this site does for you",
    note: "Illustrative designs · made-up names",
    // Desktop only: switch the mockup between its desktop and phone view (phones always show the phone view).
    swipeHint: "Swipe the site to try another style", // phones only
    deviceLabel: "Preview on",
    devices: { desktop: "Desktop", mobile: "Mobile" },
    // Shown under the mockup until a feature button is hovered or tapped. DRAFT
    pinHint: { hover: "Hover a point to see it on the site.", tap: "Tap a point to see it on the site." },
    // Shown where a visitor clicks a button or link inside the mockup. DRAFT
    mockClick: "Just a preview. Book a call and we'll build the real one for you.",
    types: [
      {
        id: "photographer",
        page: { label: "Websites for photographers", href: "/websites/photographers" },
        label: "Photographer",
        icon: "camera",
        features: [
          { title: "A “Check my dates” form", text: "Couples pick a date and a package, and the inquiry lands in your inbox, not your DMs." },
          { title: "Galleries that load fast", text: "Full-quality photos that stay sharp and load quickly on phones." },
          { title: "Packages and prices", text: "Clear options up front, so people arrive ready to book." },
        ],
        real: { label: "See a real one: Mridul Pahwa", href: "/work/photographer-portfolio" },
      },
      {
        id: "youtuber",
        page: { label: "Websites for YouTubers", href: "/websites/youtubers" },
        label: "YouTuber",
        icon: "youtube",
        features: [
          { title: "Your latest videos, automatically", text: "New uploads show up on your site without you lifting a finger." },
          { title: "A “Work with me” form for brands", text: "Sponsors send their budget and dates in one place, ready to reply to." },
          { title: "An audience you own", text: "A newsletter signup, so you reach fans without fighting the algorithm." },
        ],
      },
      {
        id: "podcaster",
        page: { label: "Websites for podcasters", href: "/websites/podcasters" },
        label: "Podcaster",
        icon: "spotify",
        features: [
          { title: "Every episode in one place", text: "A player, show notes and links for each episode." },
          { title: "Guest applications", text: "Would-be guests apply with a short form instead of cold DMs." },
          { title: "Found on Google", text: "Each episode gets its own page that people can search for." },
        ],
      },
      {
        id: "artist",
        label: "Artist",
        icon: "palette",
        features: [
          { title: "Sell prints directly", text: "A simple shop on your own site, with no marketplace taking a cut." },
          { title: "A commissions form", text: "Collectors describe what they want, with their budget and deadline." },
          { title: "Your work, shown like a gallery", text: "Series and collections laid out the way you'd hang them." },
        ],
      },
      {
        id: "streamer",
        label: "Streamer",
        icon: "twitch",
        features: [
          { title: "Live status on your site", text: "A “Live now” badge and your stream on the home page the moment you go live." },
          { title: "Your schedule, always current", text: "Viewers see when you're on next, so they turn up on time." },
          { title: "Merch and support you own", text: "Sell merch and take support directly, without a platform taking its cut." },
        ],
      },
      {
        id: "videographer",
        label: "Videographer",
        icon: "videocam",
        features: [
          { title: "A showreel that plays instantly", text: "Full-screen and sharp, with no ads or suggested videos from other people." },
          { title: "Projects with credits", text: "Each film with the client, your role and the story behind it." },
          { title: "A “Check my dates” form", text: "Clients send the date, location and budget in one go." },
        ],
        real: { label: "See a real one: BoujeeWorks", href: "/work/boujeeworks" },
      },
      {
        id: "fitness",
        label: "Fitness creator",
        icon: "dumbbell",
        features: [
          { title: "Programs people can buy", text: "Sell training plans and memberships right from your own site." },
          { title: "A week at a glance", text: "Each program shows what a training week looks like before people sign up." },
          { title: "Followers into clients", text: "A free workout in exchange for an email, so you can follow up." },
        ],
      },
      {
        id: "realtor",
        page: { label: "Websites for realtors", href: "/websites/realtors" },
        label: "Realtor",
        icon: "home",
        features: [
          { title: "Every listing, explorable in 3D", text: "Buyers see each floor and its size before they book a viewing." },
          { title: "Book a viewing in two taps", text: "Buyers pick a time, and the request lands in your inbox with their details." },
          { title: "Your listings and your face, everywhere", text: "A site that matches your Instagram and YouTube, so followers become clients." },
        ],
      },
    ],
    styles: [
      { id: "minimal", label: "Minimal", text: "Quiet and airy. Your work does the talking." },
      { id: "bold", label: "Bold", text: "Big type and strong colour that stands out in a feed." },
      { id: "editorial", label: "Editorial", text: "Magazine-style serif type that feels crafted." },
      { id: "neon", label: "Neon", text: "Dark, with glowing colour. Made for late-night streams and sets." },
      { id: "playful", label: "Playful", text: "Bright colour blocks, chunky shapes and a sense of fun." },
      { id: "brutalist", label: "Brutalist", text: "Raw and loud: hard edges and mono type, unpolished on purpose." },
    ],
  },

  // "Get discovered": a globe on which a made-up brand in Berlin searches,
  // flies to a made-up creator's site (Kai Rivers, the hero's YouTuber) and
  // sends a collab request. Shows how discovery works; never promise results.
  // DRAFT
  discover: {
    label: "Get discovered",
    heading: "Brands search. They find *you*.",
    intro: "Sponsors search Google and ask AI assistants like ChatGPT before they reach out. We set your site up so both can find you, and send them your way.",
    steps: [
      {
        title: "A brand goes looking",
        text: "They search Google or ask an AI assistant for creators in your niche. Your site gives both something clear to find.",
      },
      {
        title: "They land on your site",
        text: "Your best videos, your audience and your media kit: the same facts AI assistants read when they recommend creators.",
      },
      {
        title: "They get in touch",
        text: "A collab form sends the request straight to your inbox, with the details you need to reply.",
      },
    ],
    scene: {
      brand: "Alpine Gear Co.",
      brandCity: "Berlin",
      // The search card alternates each loop between a search engine and an AI
      // assistant (generic labels; never a real product's logo or look).
      modes: { search: "Search", ai: "Ask AI" },
      query: "outdoor hiking creator",
      ai: {
        query: "Hiking creators for brands?",
        // {creator} is shown in bold.
        answer: "{creator}: hiking and outdoor films, 214K subscribers, open to brand work.",
        sourceLabel: "Source",
      },
      results: [
        { title: "Kai Rivers · Hiking films", url: "kairivers.com" },
        { title: "Trail lists and gear guides", url: "" },
      ],
      creator: "Kai Rivers",
      domain: "kairivers.com",
      niche: "Hiking & outdoor films",
      audience: "214K subscribers",
      mediaKit: "Media kit",
      mediaKitDone: "Downloaded",
      workWithMe: "Work with me",
      notification: {
        app: "Mail",
        time: "now",
        title: "New collab request from your website",
        text: "“Alpine Gear Co. · Spring hiking line, 2 videos.”",
      },
    },
  },

  // "Get found": how we help brands, clients and AI assistants find a creator.
  // Shown on /services/websites (#get-found), linked from Get discovered and the
  // creator pages. Three layers: included, one-time add-on, optional monthly.
  // Offers, not results: never promise a ranking or claim a client uses an add-on. DRAFT
  getFound: {
    label: "Get found",
    title: "SEO and AI search: how we get you found",
    link: "How we get you found",
    intro:
      "Brands and clients search on Google, and more of them now ask AI assistants like ChatGPT. We set your site up so both can find you, understand what you do and send people your way.",
    tiers: [
      {
        name: "The basics",
        when: "In every site",
        items: [
          "Clear page titles and descriptions for what you do, your niche and where you work.",
          "Fast pages and a sitemap (a list of your pages for search engines), so every page gets read.",
          "Structured data (labels search engines read) that ties your site to your YouTube, Instagram and other profiles, so Google and AI tools know they're all you.",
          "A short facts block on your About page: who you are, what you make and who for. AI assistants quote clear passages like this.",
          "Google Search Console in your name, so you can see what people search to find you.",
        ],
      },
      {
        name: "Get discovered setup",
        when: "One-time add-on",
        items: [
          "Research into what brands and clients in your niche actually search for.",
          "Pages built for those searches: a page per key video or episode, galleries by city or venue, area guides for realtors.",
          "Your media kit as a web page, not only a PDF: your audience, past partners and what you offer.",
          "A “Work with me” page that answers the questions brands ask before they reach out.",
          "One name, bio and link across all your profiles, all pointing back to your site.",
          "For photographers and realtors: a Google Business Profile, so you show up in local searches and on Maps.",
        ],
      },
      {
        name: "Discovery care",
        when: "Optional, monthly",
        items: [
          "One or two new pages a month, for a new video, shoot, episode or listing.",
          "A monthly check of whether ChatGPT, Perplexity and Google's AI answers mention you for the searches that matter to you.",
          "A short report in plain English: what people searched, what brought them, and what we'll do next.",
          "Cancel any time. Your site and everything on it stays yours.",
        ],
      },
    ],
    note: "Nobody can promise a ranking, or that an AI tool will mention you. We make sure they have the facts to work with. The setup and the monthly plan are priced in your proposal.",
  },

  // Section 03: a custom site vs a website builder. DRAFT. Keep every claim
  // true for Squarespace, Wix and Pixieset; `tie` marks rows where both match.
  compare: {
    label: "Own it",
    heading: "Own your site, don't *rent* it.",
    intro: "Website builders are a fine start. Here's what changes when the site is built for you and belongs to you.",
    us: "A Forte site",
    them: "Website builders",
    themNote: "Squarespace, Wix, Pixieset",
    rows: [
      { label: "Design", us: "Designed around you and your work", them: "A template other people use too" },
      { label: "Running cost", us: "Your domain, about $15 a year", them: "A monthly plan to use your own domain" },
      { label: "Ownership", us: "Yours: the domain, your content and the site itself", them: "Lives on their platform and is hard to take with you" },
      { label: "Being found", us: "Set up for Google and AI answers from day one", them: "Search settings you fill in yourself" },
      { label: "Bookings", us: "Inquiry and booking forms set up for how you work", them: "General form blocks you set up yourself" },
      { label: "Who builds it", us: "We do, with a demo every week", them: "You do, in your spare time" },
      { label: "Time to launch", us: "2–4 weeks", them: "An afternoon, if a template is enough" },
      { label: "Updates", us: "You can update it yourself", them: "You can update it yourself", tie: true },
    ],
    note: "Prices and features of other platforms change; this compares the usual setup.",
    // Guides that go deeper (content/guides.ts slugs), linked under the table.
    guides: [
      { label: "Squarespace vs a custom site", slug: "squarespace-vs-custom-website" },
      { label: "Pixieset vs your own site", slug: "pixieset-vs-own-website" },
    ],
    // The exploded stack under the heading: what a site is made of, and who
    // owns each layer. Same claims as the rows above, kept general. DRAFT
    stack: {
      label: "What's inside your site",
      views: { us: "A Forte site", them: "Website builder" },
      layers: [
        {
          name: "Your domain",
          us: { text: "kairivers.com, registered in your name", tag: "Yours" },
          them: { text: "Connected through their monthly plan", tag: "On their plan" },
        },
        {
          name: "The design",
          us: { text: "Designed around you and your work", tag: "Yours" },
          them: { text: "A template other people use too", tag: "Rented" },
        },
        {
          name: "Your content",
          us: { text: "Photos, videos and words, yours to keep", tag: "Yours" },
          them: { text: "Yours, but hard to take with you", tag: "Locked in" },
        },
        {
          name: "Hosting",
          us: { text: "Runs on Cloudflare's free plan", tag: "$0" },
          them: { text: "Their platform, paid every month", tag: "Rented" },
        },
      ],
    },
  },

  // Section 04: customer reviews. Customers' own voice, so they keep "I".
  reviews: {
    label: "Kind words", 
    heading: "In their *words*.", 
    items: [
      {
        quote: "We used to count stock in three spreadsheets every Monday. Now one dashboard shows it live, and reorders go out on their own.",
        name: "Priya M.",
        role: "Boutique owner · Toronto",
      },
      {
        quote: "My audience lived on YouTube and I had nowhere to send them. Six months after launch, site visits are up 3x and twice as many brands fill in my collab form.",
        name: "Jordan L.",
        role: "Content creator · Toronto",
      },
      {
        quote: "The showreel loads instantly now and the ‘Check my dates’ button is right where people look. Inquiries went from about 4 a month to 11.",
        name: "Ethan P.",
        role: "Videographer · Brampton",
      },
      {
        quote: "Our old site got traffic but nobody got in touch. After the rebuild, 2.5x more visitors book a discovery call, and organic traffic is up 60% in a quarter.",
        name: "Sofia G.",
        role: "Owner, media agency · Ottawa",
      },
      {
        quote: "My new site finally looks like my work. Couples find me on Google now, not just Instagram, and the inquiries come straight to my inbox.",
        name: "Aisha R.",
        role: "Wedding photographer · Mississauga",
      },
      {
        quote: "Weekly demos meant I always knew where things stood. Clients now book and pay for sessions on my site without a single back-and-forth email.",
        name: "Marcus T.",
        role: "Fitness coach · Calgary",
      },
    ],
  },

  // Interactive demo shown in the hero (id="demo").
  demo: {
    // DRAFT: illustrative interactive demo, made-up data. One story runs
    // through all three scenes: a low-stock item, a refund on that item, and
    // the automation the refund sets off.
    caption: "Illustrative demo · made-up data", // DRAFT
    tabs: ["Dashboard", "AI agent", "Automation"],
    titles: ["Inventory · all locations", "Support agent", "Workflow · returns"],
    dashboard: {
      orders: "38",
      rows: [
        { name: "Trail Runner · Size 9", loc: "Location B", qty: 4, par: 10, perDay: 3, reorder: 24 },
        { name: "Court Classic · Size 8", loc: "Location A", qty: 26, par: 12, perDay: 2, reorder: 0 },
        { name: "Merino Crew · M", loc: "Location C", qty: 7, par: 10, perDay: 1, reorder: 12 },
        { name: "Day Pack 20L", loc: "Location B", qty: 14, par: 8, perDay: 1, reorder: 0 },
      ],
    },
    chat: {
      ask: "Hi, can I get a refund on the Trail Runners from order #1042? They're too small.",
      tools: [
        { call: "lookup_order(#1042)", result: "Delivered 6 days ago · $129" },
        { call: "check_return_policy()", result: "Inside 30-day window" },
      ],
      answer:
        "Sorry they didn't fit. Order #1042 arrived 6 days ago, so it's inside the 30-day window. How would you like it handled?",
      choices: [
        {
          label: "Refund to my card",
          reply: "Done. $129 is on its way back to your card (3–5 days). A prepaid return label is in your inbox.",
          trigger: "refund.approved",
        },
        {
          label: "Swap for a size 10",
          reply: "Size 10 is in stock at Location A. I've set up the exchange and emailed you a return label.",
          trigger: "exchange.created",
        },
      ],
    },
    automation: {
      name: "Returns handler",
      steps: [
        { label: "Restock Trail Runner · +1 Location B", ms: "0.3s" },
        { label: "Sync inventory dashboard", ms: "0.2s" },
        { label: "Email customer a return label", ms: "0.6s" },
        { label: "Post summary to #ops on Slack", ms: "0.4s" },
        { label: "Add to weekly returns report", ms: "0.2s" },
      ],
      total: "1.7s",
    },
  },

  services: {
    label: "Services",
    heading: "Everything it takes to be *found*.", // DRAFT (the site offers creator websites; AI software lives on /solutions/ai)
    intro: "Every site is scoped on a call and quoted as a fixed proposal.", // DRAFT
    cta: "Book a 30-min call", // LOCKED
    deliverLabel: "What we deliver", // DRAFT
    explore: "Explore", // DRAFT (card link: "Explore Websites for creators")
    // DRAFT: one service on the main site. AI software has its own landing page
    // (content/ai.ts, /solutions/ai).
    items: [
      // The detail page shows the live Mridul Pahwa site (`preview`).
      {
        label: "Websites for creators",
        slug: "websites",
        preview: "portfolio",
        output: "A site that gets you found and turns visitors into clients",
        highlights: ["Portfolios & galleries", "Found on Google & AI answers", "Booking & inquiry forms", "AI inquiry assistant (add-on)"], // DRAFT (card chips)
        example: "e.g. a portfolio that turns visitors into booked calls", // DRAFT
        title: "Custom websites for creators",
        seoTitle: "Custom websites and SEO for creators · Forte", // DRAFT (browser tab and search result)
        desc: "Fast, good-looking websites for photographers, YouTubers, podcasters, artists and realtors, set up to be found on Google and in AI answers, and to turn visitors into inquiries and bookings. You can update it yourself.",
        bullets: [
          "Full-bleed galleries and showreels that load fast and stay sharp.",
          "For realtors: listing pages with 3D building views and a “Book a viewing” form.", // DRAFT
          "A site designed around your brand, not a template everyone else uses.",
          "Inquiry and booking forms routed to your inbox or phone.",
          "A site you can update yourself: add projects, packages and prices without a developer.",
          "Set up to be found on Google and in AI answers, with polished previews when your links are shared.",
          "Optional “Get discovered” setup and monthly plan (add-ons): pages for what brands and clients search for, and a monthly check of where you show up.", // DRAFT
          "Optional AI assistant (add-on) that answers pricing and availability questions, sorts inquiries and sends follow-ups.", // DRAFT
        ],
      },
    ],
  },

  work: {
    label: "Selected work",
    heading: "Real systems, real *users*.", // DRAFT
    caseLink: "Read the case study", // DRAFT
    // Diagrams are illustrative mockups with made-up data — never real screenshots.
    items: [
      // DRAFT, from the live site (mridulpahwa.com).
      {
        n: "Mridul Pahwa",
        tag: "Website", // DRAFT
        title: "Portfolio site for a wedding and film photographer",
        line: "A gallery-first site that shows the work and turns visitors into booked calls.",
        slug: "photographer-portfolio",
        short: "Mridul Pahwa", // menu label
        diagram: "portfolio",
        bullets: [
          "Built fast category galleries, a filterable projects index and a homepage showreel.",
          "Replaced Instagram and Pixieset with his own site and a custom dashboard for every project.",
          "Search visibility and clear calls to action brought in new clients beyond his followers.", // DRAFT
        ],
      },
      // DRAFT, from the live site (boujeeworks.com) and the owner's figures.
      {
        n: "BoujeeWorks",
        tag: "Website", // DRAFT
        title: "Custom website for a YouTube video editor",
        line: "Replaced a Canva site with their own, and grew leads by 60%.",
        slug: "boujeeworks",
        short: "BoujeeWorks", // menu label
        diagram: "boujee",
        bullets: [
          "Moved off a Canva website onto a custom site on their own domain.",
          "Their edits play right on the page, sorted into long videos, Shorts and 3D effects, beside the channels' real results.",
          "Overall lead generation up 60%: the site now brings them new clients.",
        ],
      },
      // DRAFT, from the live site (arcfield-autonomy.vercel.app). The owner's own platform.
      // Our copy names no past employer and none of its figures.
      {
        n: "Arcfield · our own product",
        tag: "Dashboard · Website", // DRAFT
        title: "Arcfield, fleet software for robotics teams",
        line: "Our own site for selling fleet software, with a live dashboard robotics teams can try.",
        slug: "arcfield",
        short: "Arcfield", // menu label
        diagram: "arcfield",
        bullets: [
          "A live, simulated fleet dashboard: robots move on a map while their telemetry and service logs update as they go.",
          "Three scenarios (a truck yard, a warehouse and a city) show the same tools at work in different settings.",
          "A terminal-style design that robotics engineers feel at home in, with one next step: book a 30-minute call.",
        ],
      },
      {
        n: "Forte Resume · our own product",
        tag: "AI · App", // DRAFT
        title: "Forte Resume, an AI resume tailoring app",
        line: "Built solo from idea to launch, with paying customers.", // LOCKED
        slug: "forte",
        short: "Forte Resume", // menu label
        diagram: "forte",
        // DRAFT: figures match the live site (1,000+ signups).
        bullets: [
          "1,000+ signups, about 100 active users and 15 paying customers.",
          "Cut the AI cost of each resume by 80% by sending simpler steps to cheaper AI models.",
          "Matches users to fresh job listings pulled from thousands of company career pages.",
        ],
      },
    ],
  },

  // LOCKED: all Process copy is yours, verbatim.
  process: {
    label: "Process",
    heading: "From first call to *handoff*.", // copy LOCKED; *…* only styles the word
    intro: "A straightforward process. No surprises, no unnecessary meetings, and no guessing about progress.",
    // DRAFT: when each step happens on a typical creator site (2–4 weeks).
    timelineLabel: "A typical creator site",
    timelineNote: "Your proposal sets the exact dates.",
    steps: [
      {
        n: "Step 01",
        when: "Day 1",
        title: "A 30-minute call",
        text: "Tell us what you need. We'll ask questions, understand your goals, and tell you honestly if we're the right fit.",
      },
      {
        n: "Step 02",
        when: "Days 2–3",
        title: "A clear proposal",
        text: "Scope, deliverables, milestones, timeline, and a fixed price in writing, before any work starts.",
      },
      {
        n: "Step 03",
        when: "Week 1",
        title: "Design and alignment",
        text: "We'll agree on how the product should look, feel, and function before development begins.",
      },
      {
        n: "Step 04",
        when: "Weeks 2–3",
        title: "Build and weekly demos",
        text: "See your product take shape through weekly demos. Share feedback and make adjustments as we go, rather than waiting until the end.",
      },
      {
        n: "Step 05",
        when: "Week 4",
        title: "Final review and refinement",
        text: "Explore the completed product, test its functionality, and request final refinements within the agreed scope before launch.",
      },
      {
        n: "Step 06",
        when: "Launch",
        title: "Launch, handoff and support",
        // LOCKED (last sentence changed with approval when the site went creators-only:
        // creator sites are fully the creator's; the AI page keeps the add-on wording).
        text: "We'll handle deployment and provide documentation and a walkthrough so your team can confidently run the product. Post-launch support helps ensure a smooth transition. The domain, the content and the site itself are all yours.",
      },
    ],
  },

  // 404 page. DRAFT
  notFound: {
    label: "Error 404",
    heading: "This page doesn't *exist*.",
    text: "The link may be old or mistyped. Head back to the home page, or book a call and tell us what you were looking for.",
    home: "Back to home",
  },

  // Giant closing footer. LOCKED (your choice).
  footer: {
    kicker: "Book a 30-min call",
    giant: "Let's build it.",
  },

  faq: {
    label: "FAQ",
    heading: "Common *questions*.", // DRAFT
    // Home shows the first few; /faq shows them all. DRAFT
    homeCount: 5,
    allLink: "See all questions",
    page: {
      title: "Every *question*, answered.",
      intro: "Everything creators ask us before we start. Can't find yours? Ask us on a call.",
      back: "← Back to home",
      // Browser tab and search result. DRAFT
      seo: {
        title: "Creator website FAQ: cost, timeline, ownership · Forte",
        description:
          "What a custom creator website costs to run, how long it takes, who owns the domain and content, and whether you can update it yourself.",
      },
    },
    // Creator questions (DRAFT, added in the site review). Business questions
    // live on the AI page (content/ai.ts).
    groups: [
      {
        id: "creators",
        title: "For creators",
        tab: "Creators",
        warm: true, // creator-facing: warm palette
        items: [
          {
            q: "Is my website mine? My domain, my photos, my content?",
            a: "Yes. Your domain is registered in your name, your photos and words stay yours, and so does the site itself.",
          },
          {
            // DRAFT (Get found). Never promise a ranking.
            q: "Will brands and clients find me on Google or ChatGPT?",
            a: "That's what SEO and AI search are about. We set your site up so search engines and AI assistants can read it and know who you are: clear pages for what you do and where you work, a media kit page, and your profiles linked together. Nobody can promise a ranking, or that an AI tool will mention you, but this gives them the facts to work with. Our optional monthly plan adds pages and checks where you show up each month.",
          },
          {
            q: "What does it cost to run each month?",
            a: "Usually nothing. We host creator sites on Cloudflare's free plan, so you only pay for your domain, about $15 a year. No monthly fee like Squarespace or Pixieset. (The AI assistant add-on has a small running cost, and the monthly Get found plan is optional; both are set out in your proposal.)",
          },
          {
            q: "How long does it take?",
            a: "Most sites take 2–4 weeks from proposal to launch, with a demo every week so you see it come together.",
          },
          {
            q: "Can I update it myself?",
            a: "Yes. You can add projects, galleries, packages and prices yourself, without a developer.",
          },
          {
            q: "Do you handle my domain, hosting and email?",
            // DRAFT. Shubh: confirm email setup is part of the service.
            a: "Yes. We set up your domain and hosting, and connect a professional email address on your domain.",
          },
          {
            q: "Does it work with Calendly or Instagram?",
            a: "Yes. We can add your Calendly booking to the site, show your Instagram posts and link all your socials.",
          },
          {
            q: "Can my site answer inquiries for me?",
            a: "Yes, with our AI assistant add-on. It answers questions about pricing and availability, sorts new inquiries and sends follow-ups, so no lead goes cold.",
          },
        ],
      },
    ],
  },

  contact: {
    label: "Contact",
    heading: "Tell us what you want *built*.", // DRAFT
    intro: "Four quick fields. We reply within 24 hours with questions or a time to talk.", // DRAFT (24h LOCKED)
    callPrompt: "Prefer to talk first?", // DRAFT
    callLink: "Book a 30-min call", // LOCKED
    whatsappLabel: "Text us on WhatsApp", // DRAFT (moved here from the Work panel)
    fields: {
      // Field set LOCKED. "What we need" comes from the page (hidden field):
      // a website on the main site, AI software on /solutions/ai.
      name: { label: "Name", placeholder: "Your name" },
      email: { label: "Email", placeholder: "you@company.com" },
      message: {
        label: "What do you want built?",
        // DRAFT: placeholder follows the "What do you need?" answer.
        placeholder: "Tell us a little about the project...",
        placeholders: {
          "AI software": "A dashboard for our stock across 3 stores...",
          "A website": "A portfolio for my wedding photography, with an inquiry form...",
        } as Record<string, string>,
      },
      budget: { label: "Budget range (optional)", placeholder: "Select a range" },
    },
    submit: "Send", // DRAFT
    // DRAFT: functional status messages.
    sending: "Sending…",
    success: "Thanks, your message is in. We'll reply within 24 hours.",
    error: "Something went wrong sending your message. Please try again, or email us directly.",
  },
};
