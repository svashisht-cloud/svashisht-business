/**
 * Case-study pages (/work/[slug]).
 *
 * All copy is DRAFT for your approval. Forte: from its codebase and your resume.
 * Outrider: from your resume only. Numbers are your real figures from the resume.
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
    fig: "Fig. 03 — Forte pipeline",
    role: "Solo founder and engineer: product, design, code and launch",
    stack: ["Next.js", "TypeScript", "Supabase", "OpenAI", "Tailwind CSS", "Vercel"],
    status: "Live, with paying customers",
    url: "https://forteresume.com/",
    problem: [
      "Job seekers need a resume tailored to every role they apply for. Doing it by hand is slow, and generic AI rewriting tends to add skills and experience the person doesn't have, which falls apart in an interview.",
      "Forte had to make tailoring fast without ever inventing anything.",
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
      { title: "Analyze", text: "Upload a resume (PDF, DOCX or TXT) and paste a job post. Forte extracts the resume and scores the match." },
      { title: "Confirm", text: "You pick which missing keywords or gaps really apply, so nothing is invented." },
      { title: "Tailor", text: "AI rewrites the resume for the role, grounded in your original and your confirmations." },
      { title: "Re-score", text: "The tailored resume is scored again, with a before-and-after comparison." },
      { title: "Export", text: "Download a recruiter-ready PDF or DOCX." },
    ],
    outcome: [
      "15 paying customers and about 100 active users, built and run solo.",
      "AI cost per resume cut by 80% by consolidating the pipeline into fewer model calls and routing simpler steps to cheaper models.",
      "Accounts, billing, AI tailoring, job matching and exports all running in production.",
    ],
    prompts: { role: "", stack: "", problem: "", built: "", how: "", outcome: "" },
  },
  {
    slug: "fleet-dashboard",
    fig: "Fig. 04 — Fleet dashboard",
    role: "Software engineer at Outrider: built the dashboard, its 3D yard view and live log streaming",
    stack: ["React", "TypeScript", "Redux", "Node.js", "WebSockets", "Three.js"],
    status: "In production at customer sites",
    problem: [
      "Dispatchers and engineers at customer sites needed one place to control autonomous trucks and see what they were doing.",
      "Seeing the yard meant a 5–10 minute RViz startup, and finding a truck's logs meant 5–10 minutes of digging over SSH.",
    ],
    built: [
      {
        title: "The robot dashboard",
        text: "A full-stack dashboard for truck control, telemetry, live video and logs, used by dispatchers and engineers.",
      },
      {
        title: "A 3D yard view in the browser",
        text: "Truck pose, point clouds and containers in Three.js. We proposed it to replace the slow RViz startup.",
      },
      {
        title: "Live log streaming",
        text: "Logs streamed from trucks to the operator dashboard over the existing video-stream pipeline, filterable by service. We owned it through on-call.",
      },
      {
        title: "A logger that keeps up",
        text: "Evolved it into a subscription-based logger, then traced 5–10 second delays on a high-volume service to dead subscriptions and fixed them with grace-period cleanup.",
      },
    ],
    how: [
      { title: "Live connection", text: "The dashboard keeps a live WebSocket connection, so truck state, telemetry and controls update in real time." },
      { title: "3D view", text: "The yard renders in the browser with Three.js. Point clouds are cut from about 60k to about 5k points to keep it smooth." },
      { title: "Logs", text: "Truck logs ride the existing video-stream pipeline to the dashboard, where operators filter by service." },
    ],
    outcome: [
      "The 3D yard view loads in seconds instead of a 5–10 minute RViz startup.",
      "Truck logs arrive in seconds instead of 5–10 minute SSH log hunts.",
      "Used by dispatchers and engineers at live customer sites.",
    ],
    prompts: { role: "", stack: "", problem: "", built: "", how: "", outcome: "" },
  },
  {
    slug: "yard-inventory",
    fig: "Fig. 05 — Yard inventory",
    role: "Software engineer at Outrider: investigated and fixed slanted-spot misreads",
    stack: ["C++", "ROS", "YOLO", "OCR"],
    status: "In production at customer sites",
    problem: [
      "The yard-inventory system tracks which trailer is in which parking spot. On slanted spots it misread too often: accuracy was around 70% at a production customer yard.",
    ],
    built: [
      {
        title: "Root cause",
        text: "Traced the misreads to capture geometry: how the slanted spots were being captured.",
      },
      {
        title: "Offset-based capture",
        text: "Introduced offset-based capture for slanted spots.",
      },
      {
        title: "What was left",
        text: "Isolated the remaining errors to the computer-vision model.",
      },
    ],
    how: [
      { title: "Detect", text: "A YOLO object-detection model finds the trailer in each spot, and OCR reads the trailer's number." },
      { title: "Investigate", text: "Compared misreads against how each slanted spot was captured." },
      { title: "Fix", text: "Changed capture to use offsets for slanted spots." },
      { title: "Verify", text: "Measured accuracy in production at the customer yard, and separated what was left to the CV model." },
    ],
    outcome: [
      "Slanted-spot accuracy rose from about 70% to 95–97% at a production customer yard.",
      "The remaining errors were isolated to the computer-vision model.",
    ],
    prompts: {
      role: "",
      stack: "Tech used on this fix that you're allowed to name publicly (e.g. Python, C++, ROS). Or tell me to hide this row.",
      problem: "",
      built: "",
      how: "",
      outcome: "",
    },
  },
  {
    slug: "photographer-portfolio",
    fig: "Fig. 06 — Photographer portfolio",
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
