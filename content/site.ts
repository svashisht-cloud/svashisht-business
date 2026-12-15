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
  // Navbar button (short form of the hero CTA). DRAFT
  nav: { book: "Book a call" },
  // DRAFT: shown at the top of the menu drawer. Update it as your calendar changes.
  availability: "Taking new projects for January",

  seo: {
    // DRAFT: page title and description match the hero.
    title: "Forte · Custom software for small businesses and startups", // DRAFT
    description:
      "We build AI assistants, automations, dashboards and websites that save your team hours every week. Fixed price, weekly demos, and a reply within 24 hours.", // DRAFT
  },

  hero: {
    eyebrow: "AI · Automation · Dashboards · Websites", // DRAFT
    headline: "Custom software for small businesses and startups.", // DRAFT
    subline:
      "We build AI assistants, automations, dashboards and websites that save your team hours every week. Fixed price, weekly demos, and a reply within 24 hours.", // DRAFT
    cta: "Book a 30-min call", // LOCKED (the site's one call to action)
    secondaryCta: { label: "See the work", href: "#work" }, // DRAFT
    demoHint: "Try it: click a low-stock item, then open the AI agent tab.", // DRAFT
    // Strip at the bottom of the hero panel: who you'd work with + proof. DRAFT
    founder: { title: "You work with the founder", line: "Shubh leads every project, from the first call to handoff." }, // DRAFT
    stats: [
      { value: "1,000+", label: "signups on Forte Resume, the AI app we built and run" }, // DRAFT
      { value: "24h", label: "reply to every enquiry, with weekly demos once we start" }, // DRAFT
    ],
  },

  // Section 04: the founder. First person here only (it's Shubh's voice);
  // the rest of the site stays "we".
  team: {
    label: "Who you'll work with", // DRAFT
    // LOCKED (decision 1: option B).
    quote: "Software that still works on day 100, not just on demo day.",
    name: "Shubh Vashisht",
    role: "Founder",
    // Square photo. Until the file exists, a Placeholder renders instead.
    photo: { src: "/team/shubh.webp", alt: "Shubh Vashisht, founder of Forte" }, // alt DRAFT
    // DRAFT
    bio: "I lead every Forte project myself, from the first call to handoff. Before Forte, I spent four years as a software engineer at Outrider, building the dashboards and tools operators relied on at live customer sites. I also built and launched Forte Resume, an AI app with paying customers.",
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
    heading: "Five things, done properly.", // DRAFT (five services after the Websites merge; approved)
    intro: "Every project is scoped on a call and quoted as a fixed proposal.", // DRAFT
    cta: "Book a 30-min call", // LOCKED
    deliverLabel: "What we deliver", // DRAFT
    // Labels, titles, descriptions and bullets: your copy (LOCKED), with approved
    // edits ("we" voice, plain-language pass, Websites merge). Edited lines are
    // marked DRAFT. rows/output/explore/example: DRAFT.
    items: [
      {
        n: "001.",
        label: "Artificial Intelligence",
        slug: "ai",
        images: [
          { src: "/services/ai.webp", alt: "Phone and laptop showing an AI assistant chat and an AI workflow" },
          { src: "/services/ai-2.webp", alt: "Tablet showing an AI image-generation workspace" },
        ],
        rows: [
          "AI assistants for your documents and data",
          "Intelligent search and summaries",
          "AI features in your existing software",
          "Customer support and knowledge tools",
        ],
        output: "AI that works on your own data, inside your tools",
        example: "e.g. an assistant that answers staff questions from your own handbook", // DRAFT
        explore: "Explore AI services",
        title: "AI for your product or business",
        desc: "Put your business data to work. Build intelligent applications and integrate AI into your existing products to help your team work faster and deliver better customer experiences.",
        bullets: [
          "AI assistants that understand your business documents and data.",
          "Intelligent search, document analysis and automatic summaries.",
          "AI-powered features integrated into your existing software.",
          "Customer support and knowledge management solutions.",
        ],
      },
      {
        n: "002.",
        label: "Automation",
        slug: "automation",
        images: [
          { src: "/services/automation.webp", alt: "Laptop showing an automated workflow pipeline with status steps" },
          { src: "/services/automation-2.webp", alt: "Tablet showing an automation workflow with an AI step and alerts" },
        ],
        rows: [
          "Data entry, document and report automation",
          "Your apps and tools, connected", // DRAFT
          "Onboarding, approvals and notifications",
          "Less overhead, fewer errors",
        ],
        output: "Workflows that run without manual busywork",
        example: "e.g. new orders logged, invoiced and confirmed with no retyping", // DRAFT
        explore: "Explore automation",
        title: "Business process automation",
        desc: "Spend less time on repetitive tasks. Connect your existing tools and automate everyday workflows so your team can focus on growing your business.",
        bullets: [
          "Automate manual data entry, document processing and reporting.",
          "Connect the apps and tools you already use so they share data automatically.", // DRAFT
          "Automate customer onboarding, approvals and notifications.",
          "Reduce operational overhead and human errors.",
        ],
      },
      {
        n: "003.",
        label: "Dashboards & Internal Tools",
        slug: "dashboards",
        images: [
          { src: "/services/dashboards-1.webp", alt: "Laptop showing an operations analytics dashboard" },
          { src: "/services/dashboards-2.webp", alt: "Tablet showing a warehouse inventory dashboard" },
        ],
        rows: [
          "Real-time inventory, orders and operations monitoring", // DRAFT
          "Analytics and performance dashboards",
          "Custom internal tools",
          "Automated alerts and insights",
        ],
        output: "One live view of your operations",
        example: "e.g. one live stock view across 3 stores", // DRAFT
        explore: "Explore dashboards & internal tools",
        title: "Operational visibility and control",
        desc: "Bring your data, people and processes into one place. Replace scattered spreadsheets and disconnected tools with software designed around how your business operates.",
        bullets: [
          "Real-time inventory, orders and operations monitoring.", // DRAFT
          "Centralized business analytics and performance dashboards.",
          "Custom internal tools for managing everyday operations.",
          "Automated alerts and actionable business insights.",
        ],
      },
      {
        n: "004.",
        label: "Apps & Custom Software", // DRAFT
        slug: "product-development",
        images: [
          { src: "/services/product-2.webp", alt: "Laptop showing a web app dashboard" },
          { src: "/services/product-1.webp", alt: "Phone showing a mobile product dashboard" },
        ],
        rows: [
          "Web apps and online platforms", // DRAFT
          "Responsive, thoughtful user experience",
          "Quick prototypes to test an idea", // DRAFT
          "Launch, docs and a walkthrough", // DRAFT
        ],
        output: "Turn your idea into a working product people can use", // DRAFT
        example: "e.g. a booking app customers can sign up and pay in", // DRAFT
        explore: "Explore apps & custom software", // DRAFT
        title: "Apps & custom software", // DRAFT
        desc: "Turn your idea into a working product that real customers can use. From initial design to deployment, we take care of the engineering while you focus on building your business.",
        bullets: [
          "Web apps and online platforms, built from first design to launch.", // DRAFT
          "Intuitive, responsive and thoughtfully designed user experiences.",
          "Quick prototypes to test an idea before you invest more.", // DRAFT
          "Deployment, documentation and a walkthrough handoff.",
        ],
      },
      // DRAFT: merged Portfolio + Real Estate. No images: the detail page shows
      // the live Mridul Pahwa site instead (`preview`).
      {
        n: "005.",
        label: "Websites",
        slug: "websites",
        images: [] as { src: string; alt: string }[],
        preview: "portfolio",
        rows: [
          "Galleries for photographers and creators",
          "Listing search and property pages for agents",
          "Inquiry, booking and showing forms",
          "A site you can update yourself",
        ],
        output: "A fast site you own that turns visitors into inquiries",
        example: "e.g. a portfolio that turns visitors into booked calls", // DRAFT
        explore: "Explore websites",
        title: "Websites that bring in clients",
        desc: "Fast, good-looking websites for creators, realtors and local businesses, built to turn visitors into inquiries and bookings. You own the site and can update it yourself.",
        bullets: [
          "Full-bleed galleries for photographers and creators that load fast and stay sharp.",
          "Listing search and property pages for real estate agents, with maps, filters and photo galleries.",
          "Inquiry, booking and showing-request forms routed to your inbox, phone or CRM (the system you keep client details in).",
          "A site you can update yourself: add projects, listings and prices without a developer.",
          "Search-friendly pages and polished previews when your links are shared.",
        ],
      },
    ],
  },

  work: {
    label: "Selected work",
    heading: "Real systems, real users.", // DRAFT
    caseLink: "Read the case study", // DRAFT
    // Diagrams are illustrative mockups with made-up data — never real screenshots.
    items: [
      {
        n: "001 — Forte Resume",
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
      // DRAFT, from the live site (mridulpahwa.com).
      {
        n: "002 — Mridul Pahwa",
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
    ],
  },

  // LOCKED: all Process copy is yours, verbatim.
  process: {
    label: "Process",
    heading: "From first call to handoff.",
    intro: "A straightforward process. No surprises, no unnecessary meetings, and no guessing about progress.",
    steps: [
      {
        n: "Step 01",
        title: "A 30-minute call",
        text: "Tell us what you need. We'll ask questions, understand your goals, and tell you honestly if we're the right fit.",
      },
      {
        n: "Step 02",
        title: "A clear proposal",
        text: "Scope, deliverables, milestones, timeline, and a fixed price in writing, before any work starts.",
      },
      {
        n: "Step 03",
        title: "Design and alignment",
        text: "We'll agree on how the product should look, feel, and function before development begins.",
      },
      {
        n: "Step 04",
        title: "Build and weekly demos",
        text: "See your product take shape through weekly demos. Share feedback and make adjustments as we go, rather than waiting until the end.",
      },
      {
        n: "Step 05",
        title: "Final review and refinement",
        text: "Explore the completed product, test its functionality, and request final refinements within the agreed scope before launch.",
      },
      {
        n: "Step 06",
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
    heading: "Common questions.", // DRAFT
    // Questions LOCKED (approved list). Answers DRAFT; Q2, Q8, Q9, Q10 from your facts.
    items: [
      {
        q: "What kinds of AI features can you add to my product?",
        a: "Chat over your own docs and data, smart search, automatic summaries and report generation, built into the tools your team already uses.",
      },
      {
        q: "Can the AI work with our own documents and data? Is it kept private?",
        a: "Yes. Your data stays in your own accounts, and it's never used to train AI models.",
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
        q: "I have an idea but no product yet. Can you build a first version?", // DRAFT (plain language)
        a: "Yes. We agree on the smallest version worth launching, we build it, including sign-up, payments and visitor stats where you need them, and hand it off with docs. We built Forte Resume this way, from idea to launch, with paying customers.", // DRAFT
      },
      {
        q: "Can you work on software we already have, alongside our team?", // DRAFT (plain language)
        a: "Yes. We can pick up your existing software and work alongside your team, following the way they already work.", // DRAFT
      },
      {
        q: "How is pricing worked out?",
        a: "Every project starts with a 30-minute call. After that you get a clear proposal with scope, deliverables and a fixed price in writing, before any work starts.",
      },
      {
        q: "Do I own the code?",
        // DRAFT. Shubh: please confirm this wording (code ownership is a paid add-on).
        a: "By default, we host and maintain the software for you and you have full use of it. If you'd rather own the source code outright, that's available as an add-on, priced in your proposal.",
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

  contact: {
    label: "Contact",
    heading: "Tell us what you want built.", // DRAFT
    intro: "Four quick fields. We reply within 24 hours with questions or a time to talk.", // DRAFT (24h LOCKED)
    callPrompt: "Prefer to talk first?", // DRAFT
    callLink: "Book a 30-min call", // LOCKED
    whatsappLabel: "Text us on WhatsApp", // DRAFT (moved here from the Work panel)
    fields: {
      // LOCKED field set
      name: { label: "Name", placeholder: "Your name" },
      email: { label: "Email", placeholder: "you@company.com" },
      message: { label: "What do you want built?", placeholder: "A dashboard for our stock across 3 warehouses..." }, // placeholder DRAFT
      budget: { label: "Budget range (optional)", placeholder: "Select a range" },
    },
    submit: "Send", // DRAFT
    // DRAFT: functional status messages.
    sending: "Sending…",
    success: "Thanks, your message is in. We'll reply within 24 hours.",
    error: "Something went wrong sending your message. Please try again, or email us directly.",
  },
};
