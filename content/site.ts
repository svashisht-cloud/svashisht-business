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
    // LOCKED (reuses the approved subline).
    description:
      "I'm Shubh Vashisht, a software engineer with 5 years of production experience, including fleet and inventory systems at Outrider. I build AI features, operations dashboards and MVPs for businesses and startups.",
  },

  // DRAFT
  nav: [
    { n: "01", label: "Services", href: "#services" },
    { n: "02", label: "Stack", href: "#stack" },
    { n: "03", label: "Work", href: "#work" },
    { n: "04", label: "Process", href: "#process" },
    { n: "05", label: "Contact", href: "#contact" },
  ],

  hero: {
    eyebrow: "AI features · Dashboards · MVPs", // DRAFT
    // LOCKED
    headline: "The AI tools and dashboards you keep putting off, built in weeks.",
    // LOCKED (lead is bolded in the design)
    sublineLead: "I'm Shubh Vashisht",
    sublineRest:
      ", a software engineer with 5 years of production experience, including fleet and inventory systems at Outrider. I build AI features, operations dashboards and MVPs for businesses and startups.",
    cta: "Book a 30-min call", // LOCKED (the site's one call to action)
    ctaNote: "Reply within 24 hours", // LOCKED
    figLabel: "Fig. 01 — Operations, live", // DRAFT
    // DRAFT: illustrative, made-up status chips.
    chips: [
      { text: "Low stock · Location B", tone: "amber", pos: { top: "4%", right: "8%" } },
      { text: "Dashboard synced · 2s ago", tone: "green", pos: { top: "24%", left: "6%" } },
      { text: "AI summary ready", tone: "light", pos: { top: "44%", right: "14%" } },
      { text: "New order · #1042", tone: "green", pos: { top: "64%", left: "10%" } },
      { text: "Weekly report sent", tone: "light", pos: { top: "84%", right: "4%" } },
    ] as { text: string; tone: Tone; pos: Record<string, string> }[],
  },

  howIWork: {
    label: "How I work",
    // LOCKED (decision 1: option B).
    quote: "Software that still works on day 100, not just on demo day.",
    // DRAFT
    support:
      "At Outrider I shipped tools that dispatchers relied on at live customer yards. That's the bar for everything I build for you.",
    // DRAFT: illustrative console mockup, made-up data.
    console: {
      title: "Inventory console",
      metrics: [
        { v: "3", k: "Locations", tone: "ink" },
        { v: "4", k: "Low stock", tone: "amber" },
        { v: "Live", k: "Sync", tone: "green" },
      ] as { v: string; k: string; tone: Tone }[],
      bars: [34, 46, 40, 58, 52, 64, 60, 72, 68, 80, 74, 86, 82, 90, 88, 96],
      highlightFrom: 12,
      pipeline: ["Spreadsheet", "Dashboard", "Alert", "AI summary"],
      pipelineActive: 1,
    },
  },

  services: {
    label: "Services",
    heading: "Three things, done properly.", // DRAFT
    intro: "Every project is scoped on a call and quoted as a fixed proposal.", // DRAFT
    cta: "Book a 30-min call", // LOCKED
    items: [
      {
        n: "001.",
        label: "AI features", // DRAFT
        title: "AI for your product or workflow", // LOCKED
        // DRAFT
        desc: "Add AI where your team loses the most time: chat over your own docs and data, smart search and automatic summaries, built into the tools you already use.",
        chips: ["Chat over your docs", "Smart search", "Automatic summaries", "Report generation", "Works with your tools"], // DRAFT
      },
      {
        n: "002.",
        label: "Dashboards", // DRAFT
        title: "Inventory and operations dashboards", // LOCKED
        desc: "One live view of your stock, orders and operations, instead of five spreadsheets.", // DRAFT
        chips: ["Live stock by location", "Low-stock alerts", "Order tracking", "Reports your team opens"], // DRAFT
      },
      {
        n: "003.",
        label: "MVPs", // DRAFT
        title: "MVPs", // LOCKED
        desc: "Turn an idea into a working product you can put in front of customers, then hand it off with docs so your team can run it.", // DRAFT
        chips: ["Smallest version worth launching", "Sign-up and payments", "Analytics", "Handoff with docs"], // DRAFT
      },
    ],
  },

  // LOCKED: list, heading and intro approved.
  stack: {
    label: "Stack",
    heading: "Tools I build with.",
    intro:
      "Well-supported, widely used tools, picked to fit your project and easy for your team to keep running after handoff.",
    // Expanded from your resume.
    groups: [
      { name: "Frontend", items: ["React", "Next.js", "TypeScript", "JavaScript", "Redux", "Tailwind CSS", "HTML", "CSS", "Three.js"] },
      { name: "Backend", items: ["Node.js", "Python", "Go", "C++", "REST APIs", "gRPC", "WebSockets", "Kafka"] },
      { name: "Databases", items: ["PostgreSQL", "pgvector", "Supabase", "Redis"] },
      { name: "Cloud & infra", items: ["AWS", "Azure", "Vercel", "Docker", "Kubernetes", "Terraform"] },
      { name: "AI & LLMs", items: ["OpenAI", "Claude", "RAG pipelines", "AI agents", "YOLO", "OCR"] },
      { name: "Robotics / Ops", items: ["ROS", "Foxglove", "RViz", "LiDAR point clouds", "Grafana", "Linux"] },
      { name: "Testing & tooling", items: ["Vitest", "Jest", "pytest", "Playwright", "Zod", "Bazel", "CI/CD"] },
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
        diagram: "yard",
        // DRAFT, from your resume.
        bullets: [
          "Raised slanted-spot accuracy from about 70% to 95–97% at a production customer yard.",
          "Traced the misreads to capture geometry and introduced offset-based capture.",
          "Isolated the remaining errors to the computer-vision model.",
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
  floatingCta: "Book a free call",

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
