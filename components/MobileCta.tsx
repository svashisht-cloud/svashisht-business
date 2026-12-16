"use client";

import { useEffect, useState } from "react";
import { siWhatsapp } from "simple-icons";
import { linkProps, links, site, whatsappHref } from "@/content/site";
import s from "./MobileCta.module.css";

/**
 * Phones only (hidden by CSS above 720px): a slim bar at the bottom of the
 * screen with the booking link and WhatsApp, where a thumb can reach it.
 * It appears once the visitor has scrolled past the first screen and hides
 * while the Contact section or the footer (which have their own) are in view.
 */
export function MobileCta() {
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const ends = new Set<Element>();
    let past = false;
    const update = () => setShown(past && ends.size === 0);
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.isIntersecting) ends.add(e.target);
        else ends.delete(e.target);
      }
      update();
    });
    const watch = () => document.querySelectorAll("#contact, [data-footer]").forEach((el) => io.observe(el));
    watch();
    const onScroll = () => {
      const next = window.scrollY > window.innerHeight * 0.75;
      if (next !== past) {
        past = next;
        update();
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const wa = whatsappHref();
  return (
    <div className={s.bar} data-shown={shown || undefined} inert={!shown}>
      <a {...linkProps(links.booking)} className={s.book}>
        {site.hero.cta} <span aria-hidden="true">↗</span>
      </a>
      {wa && (
        <a {...linkProps(wa)} className={s.wa} aria-label={site.mobileCta.whatsapp}>
          <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d={siWhatsapp.path} />
          </svg>
        </a>
      )}
    </div>
  );
}
