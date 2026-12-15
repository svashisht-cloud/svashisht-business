"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { links, site } from "@/content/site";
import { onNeed } from "@/lib/need";
import { BUDGET_OPTIONS, NEED_OPTIONS, isNeed, type ContactErrors, type Need } from "@/lib/contact";
import s from "./ContactForm.module.css";

type Status = "idle" | "sending" | "sent" | "error";

export function ContactForm() {
  const f = site.contact.fields;
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<ContactErrors>({});
  const [need, setNeed] = useState<Need | "">("");
  const [budget, setBudget] = useState("");

  // The hero door a visitor picks pre-selects "What do you need?", until they
  // choose in the form themselves.
  const chosen = useRef(false);
  useEffect(
    () =>
      onNeed((n) => {
        if (!chosen.current && isNeed(n)) {
          setNeed(n);
          setBudget("");
        }
      }),
    [],
  );

  const pickNeed = (n: Need) => {
    chosen.current = true;
    setNeed(n);
    setBudget("");
  };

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
        setNeed("");
        setBudget("");
        chosen.current = false;
        setStatus("sent");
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
    <form className={s.form} onSubmit={onSubmit}>
      <fieldset
        className={s.needs}
        aria-invalid={errors.need ? true : undefined}
        aria-describedby={errors.need ? "contact-need-error" : undefined}
      >
        <legend>{f.need.label}</legend>
        <div className={s.needRow}>
          {NEED_OPTIONS.map((o) => (
            <label key={o} className={s.need} data-need={o === "A website" ? "website" : "ai"}>
              <input type="radio" name="need" value={o} required checked={need === o} onChange={() => pickNeed(o)} />
              <span>{o}</span>
            </label>
          ))}
        </div>
        {err("need")}
      </fieldset>
      <div className={s.field}>
        <label htmlFor="contact-name">{f.name.label}</label>
        <input {...field("name")} type="text" autoComplete="name" required maxLength={100} placeholder={f.name.placeholder} />
        {err("name")}
      </div>
      <div className={s.field}>
        <label htmlFor="contact-email">{f.email.label}</label>
        <input {...field("email")} type="email" autoComplete="email" required maxLength={254} placeholder={f.email.placeholder} />
        {err("email")}
      </div>
      <div className={s.field}>
        <label htmlFor="contact-message">{f.message.label}</label>
        <textarea {...field("message")} rows={4} required minLength={10} maxLength={5000} placeholder={(need && f.message.placeholders[need]) || f.message.placeholder} />
        {err("message")}
      </div>
      <div className={s.field}>
        <label htmlFor="contact-budget">{f.budget.label}</label>
        <select {...field("budget")} value={budget} onChange={(e) => setBudget(e.target.value)} disabled={!need}>
          <option value="">{need ? f.budget.placeholder : "Choose what you need first"}</option>
          {(need ? BUDGET_OPTIONS[need] : []).map((o) => (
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
