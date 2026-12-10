/**
 * All site copy and mockup data lives here.
 *
 * LOCKED  = approved copy from the brief. Do not change without approval.
 * DRAFT   = taken from the Direction D design; awaiting approval.
 * PENDING = placeholder for an open decision (see comments).
 */

export type Tone = "amber" | "green" | "light" | "ink";

export const links = {
  booking: "https://calendly.com/shubhv2/30min",
  email: "mailto:nucaluregaming@gmail.com",
  linkedin: "https://www.linkedin.com/in/shubh-vashisht/",
  github: "https://github.com/svashisht-cloud",
  // International format, digits only.
  whatsappNumber: "14134099810",
  whatsappMessage: "Hi Shubh, I'd like to talk about a project.", // DRAFT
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
  name: "Shubh Vashisht",

  seo: {
    // DRAFT: page title.
    title: "Shubh Vashisht · AI features, dashboards and MVPs",
    // Matches the hero subline.
    description:
      "Purpose-built technology that reduces complexity, improves efficiency and creates new opportunities.",
  },

  hero: {
    eyebrow: "AI features · Dashboards · MVPs · Websites", // DRAFT
    headline: "Software that moves your business forward.",
    subline:
      "Purpose-built technology that reduces complexity, improves efficiency and creates new opportunities.",
    cta: "Book a 30-min call", // LOCKED (the site's one call to action)
    secondaryCta: { label: "See the work", href: "#work" }, // DRAFT
    figLabel: "Fig. 01 — Operations, live", // DRAFT
    // DRAFT: illustrative, made-up status chips. Each links to the matching
    // service or case study; `detail` shows when the chip is hovered.
    chips: [
      { text: "Low stock · Location B", tone: "amber", pos: { top: "10%", right: "8%" }, detail: "Alerts before you run out", href: "/services/dashboards" },
      { text: "AI summary ready", tone: "light", pos: { top: "42%", left: "8%" }, detail: "Daily AI briefs on your operations", href: "/services/ai" },
      { text: "New order · #1042", tone: "green", pos: { top: "74%", right: "12%" }, detail: "Orders routed with no manual steps", href: "/services/automation" },
    ] as { text: string; tone: Tone; pos: Record<string, string>; detail: string; href: string }[],
  },

  howIWork: {
    label: "How I work",
    // LOCKED (decision 1: option B).
    quote: "Software that still works on day 100, not just on demo day.",
    // DRAFT
    support:
      "At Outrider I shipped tools that dispatchers relied on at live customer yards. That's the bar for everything I build for you.",
    // DRAFT: illustrative interactive demo, made-up data. One story runs
    // through all three scenes: a low-stock item, a refund on that item, and
    // the automation the refund sets off.
    demo: {
      fig: "Fig. 02 — Dashboard → AI agent → Automation · illustrative",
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
  },

  services: {
    label: "Services",
    heading: "Six things, done properly.", // DRAFT (was "Four things…")
    intro: "Every project is scoped on a call and quoted as a fixed proposal.", // DRAFT
    cta: "Book a 30-min call", // LOCKED
    deliverLabel: "What I deliver", // DRAFT
    // Labels, titles, descriptions and bullets: your copy (LOCKED), with two
    // approved edits (ownership bullet, "I" voice). rows/output/explore: DRAFT.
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
          "Connected software, APIs and tools",
          "Onboarding, approvals and notifications",
          "Less overhead, fewer errors",
        ],
        output: "Workflows that run without manual busywork",
        explore: "Explore automation",
        title: "Business process automation",
        desc: "Spend less time on repetitive tasks. Connect your existing tools and automate everyday workflows so your team can focus on growing your business.",
        bullets: [
          "Automate manual data entry, document processing and reporting.",
          "Connect disconnected software, APIs and business tools.",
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
          "Real-time inventory, fleet and ops monitoring",
          "Analytics and performance dashboards",
          "Custom internal tools",
          "Automated alerts and insights",
        ],
        output: "One live view of your operations",
        explore: "Explore dashboards & internal tools",
        title: "Operational visibility and control",
        desc: "Bring your data, people and processes into one place. Replace scattered spreadsheets and disconnected tools with software designed around how your business operates.",
        bullets: [
          "Real-time inventory, fleet and operations monitoring.",
          "Centralized business analytics and performance dashboards.",
          "Custom internal tools for managing everyday operations.",
          "Automated alerts and actionable business insights.",
        ],
      },
      {
        n: "004.",
        label: "Product Development",
        slug: "product-development",
        images: [
          { src: "/services/product-2.webp", alt: "Laptop showing a web app dashboard" },
          { src: "/services/product-1.webp", alt: "Phone showing a mobile product dashboard" },
        ],
        rows: [
          "SaaS platforms and web applications",
          "Responsive, thoughtful user experience",
          "Rapid prototypes to validate ideas",
          "Deployment and documented handoff",
        ],
        output: "A working product real customers can use",
        explore: "Explore product development",
        title: "MVPs & custom software",
        desc: "Turn your idea into a working product that real customers can use. From initial design to deployment, I take care of the engineering while you focus on building your business.",
        bullets: [
          "End-to-end development of SaaS platforms and web applications.",
          "Intuitive, responsive and thoughtfully designed user experiences.",
          "Rapid prototyping to validate ideas before larger investments.",
          "Deployment, documentation and a walkthrough handoff.",
        ],
      },
      // DRAFT: new service. Images TODO (screenshots of the photographer site, with permission).
      {
        n: "005.",
        label: "Content Portfolios",
        slug: "portfolios",
        images: [] as { src: string; alt: string }[],
        rows: [
          "Fast, full-bleed galleries",
          "A site you can update yourself",
          "Inquiry and booking forms",
          "SEO and social share previews",
        ],
        output: "A portfolio that books clients, on a site you own",
        explore: "Explore content portfolios",
        title: "Portfolio sites for creators",
        desc: "Show your work the way it deserves to be seen. Fast, beautiful portfolio sites for photographers, videographers and content creators, built to turn visitors into bookings.",
        bullets: [
          "Full-bleed galleries with optimized images that load fast and stay sharp.",
          "A site you can update yourself: add shoots, projects and pricing without a developer.",
          "Inquiry and booking forms that land in your inbox, not your DMs.",
          "Search-friendly pages and polished previews when your links are shared.",
        ],
      },
      // DRAFT: new service. Images TODO (mockup of a listings site).
      {
        n: "006.",
        label: "Real Estate Websites",
        slug: "real-estate",
        images: [] as { src: string; alt: string }[],
        rows: [
          "Listing search and property pages",
          "Leads routed to you in seconds",
          "Neighborhood pages that rank",
          "Listing performance dashboards",
        ],
        output: "A listings site that turns visitors into showings",
        explore: "Explore real estate websites",
        title: "Websites that sell property",
        desc: "Turn your website into your best agent. Fast listing search, property pages buyers want to share, and every inquiry routed to you in seconds.",
        bullets: [
          "Listing search with maps and filters, connected to your IDX feed or managed in-house.",
          "Property pages with galleries, floor plans and virtual tours.",
          "Showing requests, home-valuation forms and listing alerts, routed to your CRM or phone.",
          "Neighborhood pages and listing dashboards that show what's working.",
        ],
      },
    ],
  },

  work: {
    label: "Selected work",
    heading: "Real systems, real users.", // DRAFT
    whatsappLabel: "Text me on WhatsApp", // DRAFT
    caseLink: "Read the case study", // DRAFT
    // Diagrams are illustrative mockups with made-up data — never real screenshots.
    items: [
      {
        n: "001 — Forte",
        tag: "AI · MVP", // DRAFT
        title: "Forte, an AI resume tailoring SaaS", // DRAFT
        line: "Built solo from idea to launch, with paying customers.", // LOCKED
        slug: "forte",
        short: "Forte", // menu label
        diagram: "forte",
        // DRAFT, from your resume.
        bullets: [
          "Built and run solo: 15 paying customers and about 100 active users.",
          "Cut AI cost per resume by 80% by consolidating the pipeline and routing simpler steps to cheaper models.",
          "Built job matching over ingested Greenhouse and Lever postings that feeds straight into tailoring.",
        ],
      },
      {
        n: "002 — Outrider",
        tag: "Dashboard", // DRAFT
        title: "Fleet operations dashboard", // DRAFT
        line: "Used by dispatchers at live customer sites to monitor and control autonomous trucks.", // LOCKED
        slug: "fleet-dashboard",
        short: "Fleet dashboard", // menu label
        diagram: "fleet",
        // DRAFT, from your resume.
        bullets: [
          "Built the full-stack dashboard dispatchers and engineers use for truck control, telemetry, live video and logs.",
          "Added an in-browser 3D yard view that loads in seconds, replacing a 5–10 minute RViz startup.",
          "Streamed live truck logs into the dashboard: seconds instead of 5–10 minute SSH log hunts.",
        ],
      },
      {
        n: "003 — Outrider",
        tag: "Inventory", // DRAFT
        title: "Yard inventory accuracy", // DRAFT
        line: "Improved trailer-spot accuracy, including tricky slanted spots, in production at customer sites.", // LOCKED
        slug: "yard-inventory",
        short: "Yard inventory", // menu label
        diagram: "yard",
        // DRAFT, from your resume.
        bullets: [
          "Raised slanted-spot accuracy from about 70% to 95–97% at a production customer yard.",
          "Traced the misreads to capture geometry and introduced offset-based capture.",
          "Isolated the remaining errors to the computer-vision model.",
        ],
      },
      // DRAFT, from the live site (mridulpahwa.com).
      {
        n: "004 — Mridul Pahwa",
        tag: "Portfolio",
        title: "Portfolio site for a wedding and film photographer",
        line: "A gallery-first site that shows the work and turns visitors into booked calls.",
        slug: "photographer-portfolio",
        short: "Mridul Pahwa", // menu label
        diagram: "portfolio",
        bullets: [
          "Built fast category galleries, a filterable projects index and a homepage showreel.",
          "Replaced Instagram and Pixieset with his own site and a custom dashboard for every project.",
          "SEO and clear calls to action brought in new clients beyond his followers.",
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
        text: "Tell me what you need. I'll ask questions, understand your goals, and tell you honestly if I'm the right fit.",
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
        text: "I'll handle deployment and provide source code, documentation, and a walkthrough so your team can confidently run the product. Post-launch support helps ensure a smooth transition.",
      },
    ],
  },

  about: {
    label: "About",
    heading: "One engineer, start to finish.", // DRAFT
    // DRAFT
    paragraphs: [
      "I spent nearly four years at Outrider building software for autonomous trucks: dashboards, data pipelines and inventory systems. I was on site at customer yards for rollouts, working with dispatchers and fixing issues in person.",
      "I also built and launched Forte, an AI SaaS product, on my own, from the first line of code to paying customers.",
    ],
    photo: { src: "/shubh.jpg", alt: "Portrait of Shubh Vashisht" } as null | { src: string; alt: string }, // alt DRAFT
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
        a: "OpenAI and Claude models, chosen per task. Where it fits, I build RAG pipelines so answers come from your own data, and AI agents for multi-step work.",
      },
      {
        q: "Can a dashboard pull from the tools we already use (spreadsheets, our database, Shopify…)?",
        a: "Yes. Dashboards connect to where your data already lives, whether that's spreadsheets, a database or the tools you run your business on, so your team gets one live view instead of five spreadsheets.",
      },
      {
        q: "I have an idea but no product yet. Can you build the MVP?",
        a: "Yes. We agree on the smallest version worth launching, I build it, including sign-up, payments and analytics where you need them, and hand it off with docs. I built Forte this way, solo from idea to launch, with paying customers.",
      },
      {
        q: "Can you work inside our existing codebase or alongside our team?",
        a: "Yes. I can pick up an existing codebase and work alongside your team, following your conventions and review process.",
      },
      {
        q: "How is pricing worked out?",
        a: "Every project starts with a 30-minute call. After that you get a clear proposal with scope, deliverables and a fixed price in writing, before any work starts.",
      },
      {
        q: "Do I own the code?",
        a: "Full ownership of the code is available at an extra cost, set out in your proposal.",
      },
      {
        q: "Do you sign NDAs?",
        a: "Yes. I'm happy to sign an NDA before we go into details.",
      },
      {
        q: "What happens after handoff? Do you offer ongoing support?",
        a: "Every project includes a free stabilization period after launch. Beyond that, ongoing care plans cover monitoring, updates, security patches, backups, and a monthly block of improvement hours.",
      },
    ],
  },

  contact: {
    label: "Contact",
    heading: "Tell me what you want built.", // DRAFT
    intro: "Four quick fields. I reply within 24 hours with questions or a time to talk.", // DRAFT (24h LOCKED)
    callPrompt: "Prefer to talk first?", // DRAFT
    callLink: "Book a 30-min call", // LOCKED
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
    success: "Thanks, your message is in. I'll reply within 24 hours.",
    error: "Something went wrong sending your message. Please try again, or email me directly.",
  },
};
