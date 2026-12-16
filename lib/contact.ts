// Shared contact-form schema and validation (used by the form and the route handler).

// What the visitor needs comes from the page they're on (hidden field): a
// website on the main site, AI software on /solutions/ai. Budget options follow it.
export const NEED_OPTIONS = ["A website", "AI software"] as const;
export type Need = (typeof NEED_OPTIONS)[number];

// Descriptive ranges, no prices on the page (decision 2). AI list LOCKED apart
// from plain-language "first version of an app"; website list DRAFT.
export const BUDGET_OPTIONS: Record<Need, readonly string[]> = {
  "A website": [
    "A one-page site",
    "A full portfolio with galleries",
    "A site with booking or an AI inquiry assistant",
    "Not sure yet",
  ],
  "AI software": [
    "A focused feature or fix",
    "A full dashboard or first version of an app",
    "Something larger or ongoing",
    "Not sure yet",
  ],
};

export const isNeed = (v: string): v is Need => (NEED_OPTIONS as readonly string[]).includes(v);

export type ContactInput = {
  need: string;
  name: string;
  email: string;
  message: string;
  budget: string;
};

export type ContactErrors = Partial<Record<keyof ContactInput, string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const str = (v: unknown) => (typeof v === "string" ? v.trim() : "");

export function validateContact(raw: Record<string, unknown>): {
  data: ContactInput;
  errors: ContactErrors;
} {
  const data: ContactInput = {
    need: str(raw.need),
    name: str(raw.name),
    email: str(raw.email),
    message: str(raw.message),
    budget: str(raw.budget),
  };
  const errors: ContactErrors = {};

  if (!isNeed(data.need)) errors.need = "Please choose AI software or a website.";

  if (!data.name) errors.name = "Please enter your name.";
  else if (data.name.length > 100) errors.name = "Please keep your name under 100 characters.";

  if (!data.email) errors.email = "Please enter your email.";
  else if (data.email.length > 254 || !EMAIL_RE.test(data.email))
    errors.email = "Please enter a valid email address.";

  if (data.message.length < 10) errors.message = "Please tell us a bit more (at least 10 characters).";
  else if (data.message.length > 5000) errors.message = "Please keep this under 5,000 characters.";

  if (data.budget && !(isNeed(data.need) && BUDGET_OPTIONS[data.need].includes(data.budget)))
    errors.budget = "Please pick a range from the list.";

  return { data, errors };
}
