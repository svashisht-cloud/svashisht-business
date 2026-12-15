import { Resend } from "resend";
import type { ContactInput } from "./contact";

/**
 * Sends a contact-form submission to CONTACT_TO_EMAIL via Resend.
 *
 * Env:
 *   RESEND_API_KEY      Resend API key
 *   CONTACT_TO_EMAIL    your inbox
 *   CONTACT_FROM_EMAIL  sender on a domain verified in Resend
 *                       (defaults to Resend's test sender, which only delivers
 *                       to the email on your Resend account)
 *
 * Without RESEND_API_KEY in development, the submission is logged instead.
 */
export async function sendContactEmail(input: ContactInput): Promise<void> {
  const kind = input.need === "A website" ? "website" : "AI software";
  const subject = `New ${kind} enquiry from ${input.name}`;
  const text = [
    `Needs: ${input.need}`,
    `Name: ${input.name}`,
    `Email: ${input.email}`,
    `Budget: ${input.budget || "Not given"}`,
    "",
    "What do you want built?",
    input.message,
  ].join("\n");

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;

  if (!apiKey || !to) {
    if (process.env.NODE_ENV !== "production") {
      console.info("[contact] RESEND_API_KEY / CONTACT_TO_EMAIL not set — dev log only\n" + `Subject: ${subject}\n${text}`);
      return;
    }
    throw new Error("Email not configured: set RESEND_API_KEY and CONTACT_TO_EMAIL");
  }

  const resend = new Resend(apiKey);
  const { error } = await resend.emails.send({
    from: process.env.CONTACT_FROM_EMAIL || "Website contact form <onboarding@resend.dev>",
    to,
    replyTo: input.email,
    subject,
    text,
  });

  if (error) throw new Error(`Resend: ${error.name}: ${error.message}`);
}
