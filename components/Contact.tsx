import { siWhatsapp } from "simple-icons";
import { Spotlight } from "./Spotlight";
import { linkProps, links, site, whatsappHref } from "@/content/site";
import { ContactForm } from "./ContactForm";
import { Label } from "./Label";
import s from "./Contact.module.css";
import { accent } from "./Accent";

export function Contact() {
  const c = site.contact;
  const wa = whatsappHref();
  return (
    <section id="contact" className={`${s.section} screen on-dark spec`} aria-labelledby="contact-title">
      <Spotlight />
      <div className={s.copy}>
        <Label n="09" title={c.label} tone="dark" />
        <h2 id="contact-title" className={`${s.heading} reveal-mask`}>
          {accent(c.heading)}
        </h2>
        <p className={s.intro}>{c.intro}</p>
        <p className={s.call}>
          {c.callPrompt}{" "}
          <a {...linkProps(links.booking)} className={s.callLink}>
            {c.callLink} <span aria-hidden="true">↗</span>
          </a>
          {wa && (
            <>
              <span className={s.or}> or </span>
              <a {...linkProps(wa)} className={s.callLink}>
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={s.waIcon}>
                  <path d={siWhatsapp.path} />
                </svg>
                {c.whatsappLabel} <span aria-hidden="true">↗</span>
              </a>
            </>
          )}
        </p>
      </div>
      <ContactForm />
    </section>
  );
}
