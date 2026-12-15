/**
 * All site copy and mockup data lives here.
 *
 * LOCKED  = approved copy from the brief. Do not change without approval.
 * DRAFT   = taken from the Direction D design; awaiting approval.
 * PENDING = placeholder for an open decision (see comments).
 */


export const links = {
  booking: "https://calendly.com/shubhv2/30min",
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

/** Props for a link: external URLs open in a new tab. */
export function linkProps(href: string) {
  return /^https?:\/\//.test(href) ? { href, target: "_blank", rel: "noopener noreferrer" } : { href };
}

export const site = {
  name: "Forte",
  /** Shown on hover over a live site preview (Work, service pages). */
  previewCue: "Scroll inside to explore",
  // Navbar button (short form of the hero CTA). DRAFT
  nav: { book: "Book a call" },
  // DRAFT: shown at the top of the menu drawer. Update it as your calendar changes.
  availability: "Taking new projects for January",

  seo: {
    // DRAFT: page title and description match the hero.
    title: "Forte · Websites for creators and AI software for small businesses", // DRAFT
    description:
      "We build custom websites that help creators grow their brand, and AI-powered software that saves small businesses hours every week. Fixed price, weekly demos, and a reply within 24 hours.", // DRAFT
  },

  hero: {
    eyebrow: "Websites for creators · AI solutions", // DRAFT
    // DRAFT: the hero rotates through these, one per service: headline and
    // subline change together. The first slide is what screen readers, no-JS
    // visitors, reduced-motion visitors and the share image get.
    slides: [
      {
        // "{creators}" becomes a chip that cycles through `creatorKinds`.
        // It sits last, so shorter kinds leave space at the end of the line, not mid-sentence.
        headline: "Custom websites that grow your *brand*, made for {creators}",
        subline:
          "Fast, good-looking websites that show off your work and turn your audience into clients. Fixed price, weekly demos, and a reply within 24 hours.",
      },
      {
        headline: "AI-powered software that makes your business more efficient.",
        subline:
          "AI assistants, automations and dashboards that save your team hours every week. Fixed price, weekly demos, and a reply within 24 hours.",
      },
    ],
    // DRAFT: kinds of creator shown in the rotating chip on the creator slide,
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
    // DRAFT: the two "doors". Each switches the visual on the right.
    doorsLabel: "Which one are you?",
    doors: [
      {
        id: "websites",
        who: "I'm a creator",
        what: "Websites",
        hint: "A live site we built: scroll and click around.",
      },
      {
        id: "ai",
        who: "I run a business",
        what: "AI software",
        hint: "Try it: click a low-stock item, then open the AI agent tab.",
      },
    ],
    cta: "Book a 30-min call", // LOCKED (the site's one call to action)
    secondaryCta: { label: "See the work", href: "#work" }, // DRAFT
    // Strip at the bottom of the hero panel: three figures we can back. DRAFT
    stats: [
      { value: "24/7", label: "software support, with issues fixed in minutes, not hours" }, // DRAFT
      { value: "1,000+", label: "signups on Forte Resume, the AI app we built and run" }, // DRAFT
      { value: "24h", label: "reply to every enquiry, with weekly demos once we start" }, // DRAFT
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
    // Shown under the mockup until a feature button is hovered or tapped. DRAFT
    pinHint: { hover: "Hover a point to see it on the site.", tap: "Tap a point to see it on the site." },
    // Shown where a visitor clicks a button or link inside the mockup. DRAFT
    mockClick: "Just a preview: this won't take you anywhere.",
    types: [
      {
        id: "photographer",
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
      { label: "Bookings", us: "Inquiry and booking forms set up for how you work", them: "General form blocks you set up yourself" },
      { label: "Who builds it", us: "We do, with a demo every week", them: "You do, in your spare time" },
      { label: "Time to launch", us: "2–4 weeks", them: "An afternoon, if a template is enough" },
      { label: "Updates", us: "You can update it yourself", them: "You can update it yourself", tie: true },
    ],
    note: "Prices and features of other platforms change; this compares the usual setup.",
  },

  // Section 04: customer reviews. Customers' own voice, so they keep "I".
  // PENDING: these are FICTIONAL placeholders. Replace them with real reviews
  // (with permission) before this goes live on fortesolutions.in.
  reviews: {
    label: "Kind words", // DRAFT
    heading: "In their *words*.", // DRAFT (*word* = warm serif accent)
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
    heading: "Two things, done *properly*.", // DRAFT (two offers: websites for creators and AI solutions)
    intro: "Every project is scoped on a call and quoted as a fixed proposal.", // DRAFT
    cta: "Book a 30-min call", // LOCKED
    deliverLabel: "What we deliver", // DRAFT
    explore: "Explore", // DRAFT (card link: "Explore AI Solutions")
    // DRAFT: two services. AI Solutions merges the old AI, Automation,
    // Dashboards & Internal Tools and Apps & Custom Software services (their
    // approved lines reused where possible); their URLs redirect to /services/ai.
    items: [
      // The detail page shows the live Mridul Pahwa site (`preview`).
      {
        label: "Websites for creators",
        slug: "websites",
        preview: "portfolio",
        output: "A fast site that grows your brand and turns followers into clients",
        highlights: ["Portfolios & galleries", "Booking & inquiry forms", "Found on Google", "AI inquiry assistant (add-on)"], // DRAFT (card chips)
        example: "e.g. a portfolio that turns visitors into booked calls", // DRAFT
        title: "Custom websites for creators",
        desc: "Fast, good-looking websites for photographers, YouTubers, podcasters, artists and realtors, built to show your work at its best and turn visitors into inquiries and bookings. You can update it yourself.",
        bullets: [
          "Full-bleed galleries and showreels that load fast and stay sharp.",
          "For realtors: listing pages with 3D building views and a “Book a viewing” form.", // DRAFT
          "A site designed around your brand, not a template everyone else uses.",
          "Inquiry and booking forms routed to your inbox or phone.",
          "A site you can update yourself: add projects, packages and prices without a developer.",
          "Search-friendly pages and polished previews when your links are shared.",
          "Optional AI assistant (add-on) that answers pricing and availability questions, sorts inquiries and sends follow-ups.", // DRAFT
        ],
      },
      {
        label: "AI Solutions",
        slug: "ai",
        // Detail page shows HTML/CSS mockups of the apps we build (made-up data).
        mockups: "ai",
        output: "AI-powered software that takes busywork off your team",
        highlights: ["AI assistants", "Automations", "Dashboards", "Custom apps"], // DRAFT (card chips)
        example: "e.g. an assistant that answers staff questions from your own handbook, or one live stock view across 3 stores",
        title: "AI software that runs your business more efficiently",
        desc: "Put your business data to work. We build AI assistants, automations, dashboards and custom apps around how your business actually runs, so your team spends less time on repetitive work and more on customers.",
        bullets: [
          "AI assistants that understand your business documents and data.",
          "Intelligent search, document analysis and automatic summaries.",
          "Automate manual data entry, document processing, approvals and notifications.",
          "Connect the apps and tools you already use so they share data automatically.",
          "Real-time dashboards for inventory, orders and operations, with alerts when something needs attention.",
          "Custom internal tools and web apps, built from first design to launch, with docs and a walkthrough handoff.",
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
        n: "001 — Mridul Pahwa",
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
      {
        n: "002 — Forte Resume",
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
    timelineNote: "AI projects vary; your proposal sets the dates.",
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
        // LOCKED (change approved in site review): code ownership is an add-on.
        text: "We'll handle deployment and provide documentation and a walkthrough so your team can confidently run the product. Post-launch support helps ensure a smooth transition. Full source-code ownership is available as an add-on.",
      },
    ],
  },

  // Giant closing footer. LOCKED (your choice).
  footer: {
    kicker: "Book a 30-min call",
    giant: "Let's build it.",
  },

  // Floating call-to-action shown below the hero. LOCKED (your wording).

  faq: {
    label: "FAQ",
    heading: "Common *questions*.", // DRAFT
    // Home shows the first few per tab; /faq shows them all. DRAFT
    homeCount: 5,
    tabsLabel: "Questions for",
    allLink: "See all questions",
    page: {
      title: "Every *question*, answered.",
      intro: "Everything creators and business owners ask us before we start. Can't find yours? Ask us on a call.",
      back: "← Back to home",
    },
    // Two groups: business questions (LOCKED list, answers DRAFT) and creator
    // questions (DRAFT, added in the site review).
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
            q: "What does it cost to run each month?",
            a: "Usually nothing. We host creator sites on Cloudflare's free plan, so you only pay for your domain, about $15 a year. No monthly fee like Squarespace or Pixieset. (The AI assistant add-on has a small running cost, set out in your proposal.)",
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
      {
        id: "businesses",
        title: "For businesses",
        tab: "Businesses",
        items: [
          {
            q: "How is pricing worked out?",
            a: "Every project starts with a 30-minute call. After that you get a clear proposal with scope, deliverables and a fixed price in writing, before any work starts.",
          },
          {
            q: "I have an idea but no product yet. Can you build a first version?", // DRAFT (plain language)
            a: "Yes. We agree on the smallest version worth launching, we build it, including sign-up, payments and visitor stats where you need them, and hand it off with docs. We built Forte Resume this way, from idea to launch, with paying customers.", // DRAFT
          },
          {
            q: "What kinds of AI features can you add to my product?",
            a: "Chat over your own docs and data, smart search, automatic summaries and report generation, built into the tools your team already uses.",
          },
          {
            q: "Can the AI work with our own documents and data? Is it kept private?",
            a: "Yes. Your data stays in your own accounts, and it's never used to train AI models.",
          },
          {
            q: "Do I own the software?", // DRAFT (AI software only; creator sites are fully theirs)
            a: "By default, we host and maintain the software for you and you have full use of it. If you'd rather own the source code outright, that's available as an add-on, priced in your proposal.",
          },
          {
            q: "Which AI models do you use?",
            a: "OpenAI and Anthropic's Claude, picking the right one for each job. When the AI needs to answer from your own documents, we connect it to them, so answers come from your data instead of guesses.", // DRAFT
          },
          {
            q: "Can a dashboard pull from the tools we already use (spreadsheets, our database, Shopify…)?",
            a: "Yes. Dashboards connect to where your data already lives, whether that's spreadsheets, a database or the tools you run your business on, so your team gets one live view instead of five spreadsheets.",
          },
          {
            q: "Can you work on software we already have, alongside our team?", // DRAFT (plain language)
            a: "Yes. We can pick up your existing software and work alongside your team, following the way they already work.", // DRAFT
          },
          {
            q: "Do you sign NDAs?",
            a: "Yes. We're happy to sign an NDA before we go into details.",
          },
          {
            q: "What happens after handoff? Do you offer ongoing support?",
            a: "Every project includes a free stabilization period after launch. Beyond that, ongoing care plans cover monitoring, updates, security patches, backups, and a monthly block of improvement hours.",
          },
        ],
      },
    ],
  },

  contact: {
    label: "Contact",
    heading: "Tell us what you want *built*.", // DRAFT
    intro: "Five quick fields. We reply within 24 hours with questions or a time to talk.", // DRAFT (24h LOCKED)
    callPrompt: "Prefer to talk first?", // DRAFT
    callLink: "Book a 30-min call", // LOCKED
    whatsappLabel: "Text us on WhatsApp", // DRAFT (moved here from the Work panel)
    fields: {
      // Field set LOCKED, plus "need" (added in the site review, DRAFT).
      need: { label: "What do you need?" },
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
