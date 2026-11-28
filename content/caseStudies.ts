/**
 * Case-study pages (/work/[slug]).
 *
 * Forte: DRAFT, drawn from the Forte codebase and docs; needs your approval.
 * Outrider pages: structure only. Every `null` renders a visible [YOUR FACTS]
 * slot with the `prompts` question. Only share what you're allowed to publicly.
 * No made-up stats; outcomes stay qualitative unless you supply real numbers.
 */

export type Block = { title: string; text: string };

export type CaseStudy = {
  slug: string;
  fig: string;
  role: string | null;
  stack: string[] | null;
  status: string;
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
        title: "The business around it",
        text: "Google sign-in, credits and subscriptions with real billing, rate limiting, and an admin view with pipeline telemetry.",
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
      "Built solo from idea to launch, with paying customers.",
      "Accounts, billing, AI tailoring and exports all running in production.",
    ],
    prompts: { role: "", stack: "", problem: "", built: "", how: "", outcome: "" },
  },
  {
    slug: "fleet-dashboard",
    fig: "Fig. 04 — Fleet dashboard",
    role: null,
    stack: null,
    status: "In production at customer sites",
    problem: null,
    built: null,
    how: null,
    outcome: null,
    prompts: {
      role: "Your role on this project (e.g. engineer on the dashboard team, what you owned).",
      stack: "Tech you used that you're allowed to name publicly.",
      problem: "What did dispatchers struggle with before this dashboard?",
      built: "What did you build? Views, controls, alerts, data sources: 2–4 short points.",
      how: "How does it work end to end? How does live truck data reach the screen, and how do controls reach the trucks?",
      outcome: "What changed for dispatchers or customers? Real numbers only if you have them and can share them.",
    },
  },
  {
    slug: "yard-inventory",
    fig: "Fig. 05 — Yard inventory",
    role: null,
    stack: null,
    status: "In production at customer sites",
    problem: null,
    built: null,
    how: null,
    outcome: null,
    prompts: {
      role: "Your role on this project.",
      stack: "Tech you used that you're allowed to name publicly.",
      problem: "Why was trailer-spot accuracy a problem, and why were slanted spots especially tricky?",
      built: "What did you build or change to fix it? 2–4 short points.",
      how: "How does spot detection work end to end, at a level you can share?",
      outcome: "What improved, and how did you know? Real numbers only if you have them and can share them.",
    },
  },
];

export function getCaseStudy(slug: string) {
  return caseStudies.find((c) => c.slug === slug);
}
