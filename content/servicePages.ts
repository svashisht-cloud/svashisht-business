/**
 * Extra content for /services/[slug] detail pages.
 * The service label, title, description and full bullets come from site.services
 * (your copy). Everything here is DRAFT for your approval, written only from your
 * approved copy, resume and case studies. Written for someone who has never hired
 * a developer: no unexplained jargon.
 */

export type ServicePage = {
  slug: string;
  helps: string[]; // "Where it helps": situations a client would recognise
  /** "Relevant work": link to a case study (caseSlug) or any page (href + linkLabel). */
  experience: { text: string; caseSlug?: string; href?: string; linkLabel?: string }[];
  tools: string[]; // recognisable product names only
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
        text: "Forte Resume: an AI app that tailors a resume to each job without inventing experience. We cut its AI cost per resume by 80% by sending simpler steps to cheaper AI models.",
        caseSlug: "forte",
      },
      { text: "It also matches users to fresh job listings pulled from thousands of company career pages." },
    ],
    tools: ["OpenAI", "Anthropic Claude", "Python", "Next.js", "PostgreSQL"],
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
        text: "Forte Resume: from upload to a tailored, downloadable resume, every step runs on its own, along with sign-ups, payments and usage tracking.",
        caseSlug: "forte",
      },
      { text: "New job listings are pulled in automatically and matched to the right users." },
    ],
    tools: ["Node.js", "Python", "PostgreSQL", "Docker", "AWS"],
  },
  {
    slug: "dashboards",
    helps: [
      "Stock, orders or bookings live in five different spreadsheets.",
      "Problems are found after customers notice them.",
      "Your team needs a tool built around how you actually work.",
    ],
    experience: [
      {
        text: "An interactive demo on our home page: a live stock dashboard, an AI support agent and the automation behind them, with made-up data.",
        href: "/#demo",
        linkLabel: "Try the interactive demo",
      },
      {
        text: "Mridul Pahwa: a custom project dashboard where the photographer adds and manages every project and edits his site's text without touching code.",
        caseSlug: "photographer-portfolio",
      },
    ],
    tools: ["React", "TypeScript", "Next.js", "PostgreSQL", "Supabase"],
  },
  {
    slug: "product-development",
    helps: [
      "You have an idea and need a working version customers can try.",
      "You want to test demand before a bigger investment.",
      "You need it built, launched and handed off properly.",
    ],
    experience: [
      {
        text: "Forte Resume: taken from idea to launch, with 1,000+ signups, about 100 active users and 15 paying customers. Accounts, payments, AI and downloads all live.",
        caseSlug: "forte",
      },
    ],
    tools: ["Next.js", "TypeScript", "Supabase", "PostgreSQL", "Tailwind CSS", "Vercel"],
  },
  {
    slug: "websites",
    helps: [
      "Your work or listings live on Instagram or paid portals you don't own.",
      "Your site is slow, out of date or hard to update.",
      "Inquiries arrive as DMs or emails that get lost.",
    ],
    experience: [
      {
        text: "Mridul Pahwa: moved a wedding and film photographer off Instagram and Pixieset onto his own site, with a custom dashboard for his projects. Being easy to find on Google and clear calls to action brought him more clients.",
        caseSlug: "photographer-portfolio",
      },
    ],
    tools: ["Next.js", "React", "Cloudflare", "Calendly"],
  },
];

export function getServicePage(slug: string) {
  return servicePages.find((s) => s.slug === slug);
}
