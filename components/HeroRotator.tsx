"use client";

import { useEffect, useState } from "react";
import { site } from "@/content/site";
import { accent } from "./Accent";
import { CreatorChip } from "./CreatorChip";
import s from "./HeroRotator.module.css";

const TOKEN = "{creators}";

const INTERVAL = 15000;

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
  // `prev` is the slide leaving: it exits to the left while the next comes in from the right.
  const [{ active, prev }, setState] = useState({ active: 0, prev: -1 });
  const n = slides.length;

  useEffect(() => {
    if (n < 2) return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    let timer: number | undefined;
    const stop = () => window.clearInterval(timer);
    const start = () => {
      stop();
      if (mq.matches || document.hidden) return;
      timer = window.setInterval(() => setState((st) => ({ active: (st.active + 1) % n, prev: st.active })), INTERVAL);
    };
    const onMotion = () => {
      if (mq.matches) setState({ active: 0, prev: -1 });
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

  const cls = (i: number) => `${s.line} ${i === active ? s.on : ""} ${i === prev ? s.past : ""}`;
  const headline = (text: string, i: number) => {
    if (!text.includes(TOKEN)) return accent(text);
    const [before, after] = text.split(TOKEN);
    return (
      <>
        {accent(before)}
        <CreatorChip kinds={site.hero.creatorKinds} running={i === active} />
        {after}
      </>
    );
  };
  // Only the first slide is exposed to assistive tech (no live announcements).
  const hidden = (i: number) => (i === 0 ? undefined : true);

  return (
    <>
      <h1 id={titleId} className={`${titleClass} ${s.stack}`}>
        {slides.map((sl, i) => (
          <span key={sl.headline} className={cls(i)} aria-hidden={hidden(i)}>
            {headline(sl.headline, i)}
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
