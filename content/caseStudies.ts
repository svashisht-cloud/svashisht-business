/**
 * Case-study pages (/work/[slug]).
 *
 * All copy is DRAFT for your approval. Forte Resume: from its codebase and your
 * resume; figures match its live site. Case studies can stay technical.
 * Any `null` renders a visible [YOUR FACTS] slot with the `prompts` question.
 */

export type Block = { title: string; text: string };

export type CaseStudy = {
  slug: string;
  fig: string;
  role: string | null;
  stack: string[] | null;
  status: string;
  url?: string; // live site, shown as a link in the header
  problem: string[] | null;
  built: Block[] | null;
  how: Block[] | null;
  outcome: string[] | null;
  prompts: { role: string; stack: string; problem: string; built: string; how: string; outcome: string };
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "forte",
    fig: "Forte Resume pipeline",
    role: "Solo founder and engineer: product, design, code and launch",
    stack: ["Next.js", "TypeScript", "Supabase", "OpenAI", "Tailwind CSS", "Vercel"],
    status: "Live, with paying customers",
    url: "https://forteresume.com/",
    problem: [
      "Job seekers need a resume tailored to every role they apply for. Doing it by hand is slow, and generic AI rewriting tends to add skills and experience the person doesn't have, which falls apart in an interview.",
      "Forte Resume had to make tailoring fast without ever inventing anything.",
    ],
    built: [
      {
        title: "A truthful tailoring pipeline",
        text: "Analyze, confirm, tailor, re-score. Before anything is rewritten, the user confirms which missing keywords genuinely apply to them.",
      },
      {
        title: "Guardrails between AI steps",
        text: "Every change is grounded in the original resume or a keyword the user confirmed. Structured output is validated between stages, and each run produces a changelog of what changed.",
      },
      {
        title: "Exports that match the preview",
        text: "The on-screen preview, the PDF and the DOCX stay aligned in content and layout, so what you see is what recruiters get.",
      },
      {
        title: "Job matching",
        text: "Matching over ingested Greenhouse and Lever job postings, with matches feeding straight into tailoring.",
      },
      {
        title: "The business around it",
        text: "Google sign-in, credits and subscriptions with real billing, funnel analytics, rate limiting, and an admin view with pipeline telemetry.",
      },
    ],
    how: [
      { title: "Analyze", text: "Upload a resume (PDF, DOCX or TXT) and paste a job post. Forte Resume extracts the resume and scores the match." },
      { title: "Confirm", text: "You pick which missing keywords or gaps really apply, so nothing is invented." },
      { title: "Tailor", text: "AI rewrites the resume for the role, grounded in your original and your confirmations." },
      { title: "Re-score", text: "The tailored resume is scored again, with a before-and-after comparison." },
      { title: "Export", text: "Download a recruiter-ready PDF or DOCX." },
    ],
    outcome: [
      "1,000+ signups, about 100 active users and 15 paying customers, built and run solo.", // DRAFT
      "AI cost per resume cut by 80% by consolidating the pipeline into fewer model calls and routing simpler steps to cheaper models.",
      "Accounts, billing, AI tailoring, job matching and exports all running in production.",
    ],
    prompts: { role: "", stack: "", problem: "", built: "", how: "", outcome: "" },
  },
  {
    slug: "photographer-portfolio",
    fig: "Photographer portfolio",
    role: "Designed and built the site end to end, including the studio admin",
    stack: ["Next.js", "React", "TypeScript", "Cloudflare", "Image CDN", "Calendly"],
    status: "Live",
    url: "https://mridulpahwa.com/",
    problem: [
      "Mridul ran his business through Instagram and Pixieset. He had little control over how his work was presented, and the overall design was basic.",
      "There was no single place to show every project, and nothing pulling in new clients beyond his existing followers.",
    ],
    built: [
      {
        title: "Gallery-first portfolio",
        text: "Portfolios split into Editorial, Portrait, Commercial and Wedding, plus a projects index with category filters and a grid or list view.",
      },
      {
        title: "Showreel and contact sheet",
        text: "A homepage showreel with a sound toggle, and a sideways drag-and-swipe contact sheet of frames.",
      },
      {
        title: "Fast, sharp images",
        text: "Photos are served from a media domain at the width each screen needs, so galleries load quickly without looking compressed.",
      },
      {
        title: "Booking built in",
        text: "Services with clear inclusions, a booking process and FAQ, and four ways to get in touch: a Calendly call, WhatsApp, email or an enquiry form.",
      },
      {
        title: "A site the photographer runs",
        text: "A custom studio dashboard where Mridul adds and manages projects and edits site copy without touching code.",
      },
    ],
    how: [
      { title: "Discover", text: "Visitors land on the showreel and featured projects, then browse portfolios by category." },
      { title: "Decide", text: "The services page sets out what each package includes, how booking works and answers common questions." },
      { title: "Book", text: "One tap to a 20-minute call, WhatsApp chat, email or enquiry form." },
      { title: "Update", text: "New shoots and copy go live from the studio admin." },
    ],
    outcome: [
      "A site that looks as good as the work: a clear step up from the old setup.",
      "Every project lives in one place, managed from the custom studio dashboard.",
      "More clients: search visibility and clear calls to action now bring in inquiries from people who weren't already following him.",
    ],
    prompts: {
      role: "",
      stack: "",
      problem: "",
      built: "",
      how: "",
      outcome: "",
    },
  },
];

export function getCaseStudy(slug: string) {
  return caseStudies.find((c) => c.slug === slug);
}
