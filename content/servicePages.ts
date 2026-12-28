/**
 * Extra content for /services/[slug] detail pages (the main site has one
 * service, websites; AI software has its own page, content/ai.ts).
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
    slug: "websites",
    helps: [
      "Your work lives on Instagram or paid platforms you don't own.",
      "Your site is slow, out of date or hard to update.",
      "Inquiries arrive as DMs that get lost.",
      "Brands and clients can't find you when they search for someone like you.",
    ],
    experience: [
      {
        text: "Mridul Pahwa: moved a wedding and film photographer off Instagram and Pixieset onto his own site, with a custom dashboard for his projects. Being easy to find on Google and clear calls to action brought him more clients.",
        caseSlug: "photographer-portfolio",
      },
      {
        text: "BoujeeWorks: replaced a YouTube video editor's Canva site with a custom one on their own domain, built around their edits and their clients' results. Overall leads grew by 60%.",
        caseSlug: "boujeeworks",
      },
    ],
    tools: ["Next.js", "React", "Cloudflare", "Calendly"],
  },
];

export function getServicePage(slug: string) {
  return servicePages.find((s) => s.slug === slug);
}
