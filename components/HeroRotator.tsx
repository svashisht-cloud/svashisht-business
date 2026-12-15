"use client";

import { useEffect, useState } from "react";
import s from "./HeroRotator.module.css";

const INTERVAL = 5000;

type Slide = { headline: string; subline: string };

/**
 * Hero h1 + subline that rotate together, one slide per service. Each block
 * stacks all its lines in one grid cell, so it keeps the height of the tallest
 * and nothing below moves. The first slide is what server render, screen
 * readers and reduced-motion visitors get.
 */
export function HeroRotator({
  slides,
  titleId,
  titleClass,
  subClass,
}: {
  slides: readonly Slide[];
  titleId: string;
  titleClass: string;
  subClass: string;
}) {
  const [active, setActive] = useState(0);
  const n = slides.length;

  useEffect(() => {
    if (n < 2) return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    let timer: number | undefined;
    const stop = () => window.clearInterval(timer);
    const start = () => {
      stop();
      if (mq.matches || document.hidden) return;
      timer = window.setInterval(() => setActive((i) => (i + 1) % n), INTERVAL);
    };
    const onMotion = () => {
      if (mq.matches) setActive(0);
      start();
    };
    start();
    document.addEventListener("visibilitychange", start);
    mq.addEventListener("change", onMotion);
    return () => {
      stop();
      document.removeEventListener("visibilitychange", start);
      mq.removeEventListener("change", onMotion);
    };
  }, [n]);

  const cls = (i: number) => `${s.line} ${i === active ? s.on : ""} ${i < active ? s.past : ""}`;
  // Only the first slide is exposed to assistive tech (no live announcements).
  const hidden = (i: number) => (i === 0 ? undefined : true);

  return (
    <>
      <h1 id={titleId} className={`${titleClass} ${s.stack}`}>
        {slides.map((sl, i) => (
          <span key={sl.headline} className={cls(i)} aria-hidden={hidden(i)}>
            {sl.headline}
          </span>
        ))}
      </h1>
      <p className={`${subClass} ${s.stack} ${s.sub}`}>
        {slides.map((sl, i) => (
          <span key={sl.subline} className={cls(i)} aria-hidden={hidden(i)}>
            {sl.subline}
          </span>
        ))}
      </p>
    </>
  );
}
