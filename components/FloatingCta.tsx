"use client";

import { useEffect, useState } from "react";
import { site } from "@/content/site";
import s from "./FloatingCta.module.css";

/**
 * Bottom-right "Book a free call" button. Shown once the page is past the hero,
 * hidden while the contact section or the closing footer is on screen.
 */
export function FloatingCta() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const afterHero = document.querySelector("[data-hero]")?.nextElementSibling;
    const targets = [document.getElementById("contact"), document.querySelector("[data-footer]")].filter(Boolean) as Element[];
    if (!afterHero) return;
    const inView = new Set<Element>();
    let pastHero = false;
    const update = () => setShow(pastHero && inView.size === 0);

    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.isIntersecting) inView.add(e.target);
        else inView.delete(e.target);
      }
      update();
    });
    targets.forEach((t) => io.observe(t));

    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        pastHero = afterHero.getBoundingClientRect().top < window.innerHeight * 0.5;
        update();
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <a href="#contact" className={`${s.cta} ${show ? s.show : ""}`} inert={!show}>
      {site.floatingCta} <span className={s.cursor} aria-hidden="true" /> <span aria-hidden="true">↗</span>
    </a>
  );
}
