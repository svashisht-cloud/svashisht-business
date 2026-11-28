import { linkProps, links, site } from "@/content/site";
import { ContactForm } from "./ContactForm";
import { Label } from "./Label";
import s from "./Contact.module.css";

export function Contact() {
  const c = site.contact;
  return (
    <section id="contact" className={`${s.section} screen on-dark spec`} aria-labelledby="contact-title">
      <div className={s.copy}>
        <Label n="09" title={c.label} tone="dark" />
        <h2 id="contact-title" className={`${s.heading} reveal-mask`}>
          {c.heading}
        </h2>
        <p className={s.intro}>{c.intro}</p>
        <p className={s.call}>
          {c.callPrompt}{" "}
          <a {...linkProps(links.booking)} className={s.callLink}>
            {c.callLink} <span aria-hidden="true">↗</span>
          </a>
        </p>
      </div>
      <ContactForm />
    </section>
  );
}
