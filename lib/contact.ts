// Shared contact-form schema and validation (used by the form and the route handler).

// LOCKED (decision 2): descriptive ranges, no prices on the page.
export const BUDGET_OPTIONS: readonly string[] = [
  "A focused feature or fix",
  "A full dashboard or MVP",
  "Something larger or ongoing",
  "Not sure yet",
];

export type ContactInput = {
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
    name: str(raw.name),
    email: str(raw.email),
    message: str(raw.message),
    budget: str(raw.budget),
  };
  const errors: ContactErrors = {};

  if (!data.name) errors.name = "Please enter your name.";
  else if (data.name.length > 100) errors.name = "Please keep your name under 100 characters.";

  if (!data.email) errors.email = "Please enter your email.";
  else if (data.email.length > 254 || !EMAIL_RE.test(data.email))
    errors.email = "Please enter a valid email address.";

  if (data.message.length < 10) errors.message = "Please tell me a bit more (at least 10 characters).";
  else if (data.message.length > 5000) errors.message = "Please keep this under 5,000 characters.";

  if (data.budget && !BUDGET_OPTIONS.includes(data.budget)) errors.budget = "Please pick a range from the list.";

  return { data, errors };
}
