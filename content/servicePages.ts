/**
 * Extra content for /services/[slug] detail pages.
 * The service label, title, description and full bullets come from site.services
 * (your copy). Everything here is DRAFT for your approval, written only from your
 * approved copy, resume and case studies.
 */

export type ServicePage = {
  slug: string;
  helps: string[]; // "Where it helps": situations a client would recognise
  experience: { text: string; caseSlug?: string }[]; // grounded in your real work
  tools: string[]; // from your Stack list
};

export const servicePages: ServicePage[] = [
  {
    slug: "ai",
    helps: [
      "Your team keeps searching the same documents for answers.",
      "Support answers the same questions every day.",
      "You want AI inside your product, not a separate demo.",
    ],
    experience: [
      {
        text: "Forte: a truthful AI tailoring pipeline with structured, validated output between steps. Cut AI cost per resume by 80% by consolidating model calls and routing simpler steps to cheaper models.",
        caseSlug: "forte",
      },
      { text: "Job matching over ingested Greenhouse and Lever postings, feeding matches straight into the AI pipeline." },
    ],
    tools: ["OpenAI", "Claude", "RAG pipelines", "AI agents", "pgvector", "Python", "Next.js"],
  },
  {
    slug: "automation",
    helps: [
      "Someone retypes the same data between two systems.",
      "Approvals and notifications run on email and memory.",
      "Reports take hours to put together every week.",
    ],
    experience: [
      {
        text: "At Outrider: streamed truck logs straight into the operator dashboard, replacing 5–10 minute SSH log hunts with logs in seconds.",
        caseSlug: "fleet-dashboard",
      },
      { text: "Built mission-bag uploads from trucks to AWS S3 over bandwidth-limited customer-site networks." },
      { text: "Designed automatic on-truck configuration checks that catch incompatible software before it starts." },
    ],
    tools: ["Node.js", "Python", "REST APIs", "Kafka", "PostgreSQL", "Docker", "AWS"],
  },
  {
    slug: "dashboards",
    helps: [
      "Stock, orders or fleet status live in five different spreadsheets.",
      "Problems are found after customers notice them.",
      "Your team needs a tool built around how you actually work.",
    ],
    experience: [
      {
        text: "Built the fleet operations dashboard dispatchers used at live customer sites for truck control, telemetry, live video and logs.",
        caseSlug: "fleet-dashboard",
      },
      {
        text: "Raised yard-inventory accuracy on slanted parking spots from about 70% to 95–97% at a production customer yard.",
        caseSlug: "yard-inventory",
      },
    ],
    tools: ["React", "TypeScript", "Redux", "WebSockets", "Three.js", "PostgreSQL", "Grafana"],
  },
  {
    slug: "product-development",
    helps: [
      "You have an idea and need a working version customers can try.",
      "You want to test demand before a bigger investment.",
      "You need it built, deployed and handed off properly.",
    ],
    experience: [
      {
        text: "Forte: built and run solo from idea to launch, with 15 paying customers and about 100 active users. Accounts, billing, AI and exports all in production.",
        caseSlug: "forte",
      },
    ],
    tools: ["Next.js", "TypeScript", "Supabase", "PostgreSQL", "Tailwind CSS", "Vercel", "Playwright"],
  },
  {
    slug: "portfolios",
    helps: [
      "Your work lives on Instagram, which you don't own.",
      "Your galleries load slowly or look compressed.",
      "Booking inquiries arrive as DMs that get lost.",
    ],
    experience: [
      {
        text: "Mridul Pahwa: moved a wedding and film photographer off Instagram and Pixieset onto his own site, with a custom dashboard for his projects. Search visibility and clear calls to action brought him more clients.",
        caseSlug: "photographer-portfolio",
      },
    ],
    tools: ["Next.js", "React", "TypeScript", "Cloudflare", "Image CDN", "Calendly"],
  },
  {
    slug: "real-estate",
    helps: [
      "Your leads come from portals you pay for every month.",
      "Your site's listings are out of date or slow to load.",
      "Inquiries sit in an inbox until someone checks it.",
    ],
    experience: [
      {
        text: "Built the fleet operations dashboard dispatchers relied on at live customer sites: the same real-time data and alerting behind listing dashboards and instant lead routing.",
        caseSlug: "fleet-dashboard",
      },
      {
        text: "Forte: shipped a full product solo, with accounts, billing and AI in production.",
        caseSlug: "forte",
      },
    ],
    tools: ["Next.js", "TypeScript", "PostgreSQL", "Supabase", "Tailwind CSS", "Vercel", "REST APIs"],
  },
];

export function getServicePage(slug: string) {
  return servicePages.find((s) => s.slug === slug);
}
