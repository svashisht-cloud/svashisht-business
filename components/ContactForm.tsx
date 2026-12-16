"use client";

import { useState, type FormEvent } from "react";
import { links, site } from "@/content/site";
import { BUDGET_OPTIONS, type ContactErrors, type Need } from "@/lib/contact";
import s from "./ContactForm.module.css";

type Status = "idle" | "sending" | "sent" | "error";

/**
 * Four fields. What the visitor needs comes from the page they're on (a website
 * on the main site, AI software on /solutions/ai) and is sent as a hidden field.
 */
export function ContactForm({ need }: { need: Need }) {
  const f = site.contact.fields;
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<ContactErrors>({});
  const [budget, setBudget] = useState("");
  /** The "sent" moment: the message folds into an envelope that flies off. */
  const [flying, setFlying] = useState(false);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("sending");
    setErrors({});
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      const json = (await res.json().catch(() => ({}))) as { ok?: boolean; errors?: ContactErrors };
      if (res.ok && json.ok) {
        form.reset();
        setBudget("");
        setStatus("sent");
        if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) setFlying(true);
      } else if (json.errors) {
        setErrors(json.errors);
        setStatus("idle");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  const field = (name: keyof ContactErrors) => ({
    id: `contact-${name}`,
    name,
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `contact-${name}-error` : undefined,
  });

  const err = (name: keyof ContactErrors) =>
    errors[name] ? (
      <span id={`contact-${name}-error`} className={s.error}>
        {errors[name]}
      </span>
    ) : null;

  return (
    <form className={s.form} onSubmit={onSubmit} data-flying={flying || undefined}>
      <input type="hidden" name="need" value={need} />
      <div className={s.field}>
        <label htmlFor="contact-name">{f.name.label}</label>
        <input {...field("name")} type="text" autoComplete="name" autoCapitalize="words" enterKeyHint="next" required maxLength={100} placeholder={f.name.placeholder} />
        {err("name")}
      </div>
      <div className={s.field}>
        <label htmlFor="contact-email">{f.email.label}</label>
        <input {...field("email")} type="email" inputMode="email" autoComplete="email" autoCapitalize="off" spellCheck={false} enterKeyHint="next" required maxLength={254} placeholder={f.email.placeholder} />
        {err("email")}
      </div>
      <div className={s.field}>
        <label htmlFor="contact-message">{f.message.label}</label>
        <textarea {...field("message")} rows={4} required minLength={10} maxLength={5000} placeholder={f.message.placeholders[need] || f.message.placeholder} />
        {err("message")}
      </div>
      <div className={s.field}>
        <label htmlFor="contact-budget">{f.budget.label}</label>
        <select {...field("budget")} value={budget} onChange={(e) => setBudget(e.target.value)}>
          <option value="">{f.budget.placeholder}</option>
          {BUDGET_OPTIONS[need].map((o) => (
            <option key={o} value={o}>
              {o}
            </option>
          ))}
        </select>
        {err("budget")}
      </div>

      {/* Honeypot: hidden from people and assistive tech; bots tend to fill it. */}
      <div className={s.hp} aria-hidden="true">
        <label htmlFor="contact-company">Company</label>
        <input id="contact-company" name="company" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <button type="submit" className={s.submit} disabled={status === "sending"}>
        {status === "sending" ? site.contact.sending : site.contact.submit} <span aria-hidden="true">↗</span>
      </button>

      {flying && (
        <div className={s.send} aria-hidden="true" onAnimationEnd={(e) => e.target === e.currentTarget && setFlying(false)}>
          <div className={s.envelope}>
            <span className={s.envBack} />
            <span className={s.letter}>
              <i />
              <i />
              <i />
            </span>
            <span className={s.envFront} />
            <span className={s.flap} />
          </div>
        </div>
      )}

      <p className={s.status} role="status" aria-live="polite">
        {status === "sent" && site.contact.success}
        {status === "error" && (
          <span className={s.error}>
            {site.contact.error} <a href={links.email}>Email</a>
          </span>
        )}
      </p>
    </form>
  );
}
