/**
 * The AI software landing page (/solutions/ai). The main site is for creators;
 * this page is for small businesses and isn't in the main navigation (linked
 * from the footer). Its interactive demo reads `site.demo`.
 *
 * Copy: service lines are DRAFT (merged from the old AI, Automation, Dashboards
 * and Apps services); the FAQ questions are the approved business list.
 */

export const ai = {
  path: "/solutions/ai",
  label: "AI software",
  // Footer link from every page (the page isn't in the navigation). DRAFT
  footerLink: "AI software for businesses",
  seo: {
    title: "AI software for small businesses · Forte", // DRAFT
    description:
      "AI assistants, automations and dashboards that save your team hours every week. Fixed price, weekly demos, and a reply within 24 hours.", // DRAFT
  },

  hero: {
    eyebrow: "AI software for small businesses", // DRAFT
    headline: "AI-powered software that makes your business more *efficient*.", // DRAFT
    subline:
      "AI assistants, automations and dashboards that save your team hours every week. Fixed price, weekly demos, and a reply within 24 hours.", // DRAFT
    cta: "Book a 30-min call", // LOCKED
    secondaryCta: { label: "See what we build", href: "#build" }, // DRAFT
    hint: "Try it: click a low-stock item, then open the AI agent tab.",
    // Three figures we can back. DRAFT
    stats: [
      { value: "24/7", label: "software support, with issues fixed in minutes, not hours" },
      { value: "1,000+", label: "signups on Forte Resume, the AI app we built and run" },
      { value: "24h", label: "reply to every enquiry, with weekly demos once we start" },
    ],
  },

  service: {
    output: "AI-powered software that takes busywork off your team",
    title: "AI software that runs your business more efficiently",
    desc: "Put your business data to work. We build AI assistants, automations, dashboards and custom apps around how your business actually runs, so your team spends less time on repetitive work and more on customers.",
    deliverLabel: "What we deliver",
    bullets: [
      "AI assistants that understand your business documents and data.",
      "Intelligent search, document analysis and automatic summaries.",
      "Automate manual data entry, document processing, approvals and notifications.",
      "Connect the apps and tools you already use so they share data automatically.",
      "Real-time dashboards for inventory, orders and operations, with alerts when something needs attention.",
      "Custom internal tools and web apps, built from first design to launch, with docs and a walkthrough handoff.",
    ],
    helps: [
      "Your team keeps searching the same documents for answers.",
      "Someone retypes the same data between two systems.",
      "Stock, orders or bookings live in five different spreadsheets.",
      "Reports take hours to put together every week.",
      "You have an idea for an app and need a working version customers can try.",
    ],
    // "Relevant work": link to a case study (caseSlug) or any page (href + linkLabel).
    experience: [
      {
        text: "Forte Resume: an AI app we took from idea to launch, with 1,000+ signups, about 100 active users and 15 paying customers. We cut its AI cost per resume by 80% by sending simpler steps to cheaper AI models, and every step from upload to download runs on its own.",
        caseSlug: "forte",
      },
      {
        text: "Mridul Pahwa: a custom project dashboard where the photographer adds and manages every project and edits his site's text without touching code.",
        caseSlug: "photographer-portfolio",
      },
      {
        text: "Arcfield: our own fleet software for robotics teams, with a live dashboard showing robots on a map, their readings and their logs updating as they move.",
        caseSlug: "arcfield",
      },
    ] as { text: string; caseSlug?: string; href?: string; linkLabel?: string }[],
    tools: ["OpenAI", "Anthropic Claude", "Python", "Next.js", "TypeScript", "PostgreSQL", "Supabase", "AWS"],
    howLabel: "How we'll work",
    // Step 06 for software: hosting and maintenance by default, source code as an
    // add-on (LOCKED wording, approved in the site review). Other steps: site.process.
    handoff:
      "We'll handle deployment and provide documentation and a walkthrough so your team can confidently run the product. Post-launch support helps ensure a smooth transition. Full source-code ownership is available as an add-on.",
    timelineNote: "AI projects vary; your proposal sets the dates.",
  },

  faq: {
    heading: "Common *questions*.", // DRAFT
    // LOCKED list, answers DRAFT.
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

  contact: {
    heading: "Tell us what you want *built*.", // DRAFT
    intro: "Four quick fields. We reply within 24 hours with questions or a time to talk.", // DRAFT (24h LOCKED)
  },
};
