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
  {
    slug: "boujeeworks",
    fig: "Video editor website",
    role: "Designed and built the site end to end, and moved it to their own domain",
    stack: ["HTML", "CSS", "JavaScript", "YouTube embeds", "Vercel"],
    status: "Live",
    url: "https://boujeeworks.com/",
    // DRAFT: the Canva switch and the 60% figure are the owner's; the rest is from the live site.
    problem: [
      "Boujee, a YouTube video editor, had a website built in Canva: a template that didn't live up to their editing.",
      "They needed a site that shows the edits and the results behind them, and turns visiting creators into leads.",
    ],
    built: [
      {
        title: "Results up front",
        text: "The page opens on the numbers channels care about (views on edited videos, the biggest episode, creators worked with), with every figure taken from public YouTube counts.",
      },
      {
        title: "Work that plays in place",
        text: "Long-form, Shorts and 3D/VFX edits grouped by type, each one playing from YouTube right on the page, with a call to action under every group.",
      },
      {
        title: "Case studies by channel",
        text: "Each client channel gets its own story: the before, the after, its top videos with view counts and the editing skills behind them.",
      },
      {
        title: "Two clear offers",
        text: "Per-video editing and an end-to-end channel partnership, side by side, with a free test edit to lower the risk of saying yes.",
      },
      {
        title: "Always one tap from a chat",
        text: "A “Let's chat” button in the header, after every section and floating on screen, leading to a short inquiry form.",
      },
    ],
    how: [
      { title: "Land", text: "Creators arrive on the headline numbers and the guarantee." },
      { title: "Watch", text: "They play real edits and see the results for channels like theirs." },
      { title: "Choose", text: "They pick editing or the full partnership, or start with a free test edit." },
      { title: "Chat", text: "One tap opens the inquiry form; Boujee replies personally." },
    ],
    outcome: [
      "Off Canva and onto a custom site on their own domain.",
      "Overall lead generation up 60% with the new site.",
    ],
    prompts: { role: "", stack: "", problem: "", built: "", how: "", outcome: "" },
  },
  {
    slug: "arcfield",
    fig: "Arcfield fleet dashboard",
    role: "Our own platform: product, design, code and launch",
    stack: ["HTML", "CSS", "JavaScript", "SVG animation", "Vercel"],
    status: "Live",
    url: "https://arcfield-autonomy.vercel.app/",
    // DRAFT, from the live site. Names no past employer and none of its figures.
    problem: [
      "Robotics teams need fleet software (ops dashboards, live telemetry, log pipelines), but every hour their autonomy engineers spend on it is an hour away from autonomy.",
      "We wanted a site that sells that software to them by letting them try it, not by describing it.",
    ],
    built: [
      {
        title: "A live fleet simulation",
        text: "Robots move on a map in real time: they reserve lanes, yield, stop for obstacles and charge, all simulated in the browser.",
      },
      {
        title: "Three scenarios",
        text: "A truck yard, a warehouse with mobile robots and a city with robotaxis, each with its own map, vehicles and events.",
      },
      {
        title: "Telemetry and logs beside the map",
        text: "A telemetry panel (speed, position, battery, sensor health, task) and a log panel streaming messages from every service, updating from the same simulation.",
      },
      {
        title: "Fleet tooling case studies",
        text: "Past projects in operations dashboards, field data capture, reliability tooling and 3D visualization, each with the problem, what was built and the stack.",
      },
      {
        title: "Built for engineers",
        text: "A terminal-style design with keyboard navigation through the case studies, and one clear next step: book a 30-minute call.",
      },
    ],
    how: [
      { title: "Land", text: "Robotics teams see the fleet dashboard running on the first screen." },
      { title: "Explore", text: "They read the case studies and switch between the yard, warehouse and city scenarios." },
      { title: "Inspect", text: "They watch one vehicle's telemetry and logs update live." },
      { title: "Book", text: "One step to a 30-minute call." },
    ],
    outcome: [
      "Live, with a working demo visitors can try before they get in touch.",
      "The kind of dashboard a robotics team would hire us to build, shown running instead of described.",
    ],
    prompts: { role: "", stack: "", problem: "", built: "", how: "", outcome: "" },
  },
];

export function getCaseStudy(slug: string) {
  return caseStudies.find((c) => c.slug === slug);
}
