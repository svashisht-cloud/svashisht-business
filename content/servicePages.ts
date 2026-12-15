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
      "Someone retypes the same data between two systems.",
      "Stock, orders or bookings live in five different spreadsheets.",
      "Reports take hours to put together every week.",
      "You have an idea for an app and need a working version customers can try.",
    ],
    experience: [
      {
        text: "Forte Resume: an AI app we took from idea to launch, with 1,000+ signups, about 100 active users and 15 paying customers. We cut its AI cost per resume by 80% by sending simpler steps to cheaper AI models, and every step from upload to download runs on its own.",
        caseSlug: "forte",
      },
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
    tools: ["OpenAI", "Anthropic Claude", "Python", "Next.js", "TypeScript", "PostgreSQL", "Supabase", "AWS"],
  },
  {
    slug: "websites",
    helps: [
      "Your work lives on Instagram or paid platforms you don't own.",
      "Your site is slow, out of date or hard to update.",
      "Inquiries arrive as DMs that get lost.",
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
