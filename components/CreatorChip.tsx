"use client";

import { useEffect, useState } from "react";
import { CREATOR_ICONS as ICONS } from "./creatorIcons";
import s from "./HeroRotator.module.css";

const INTERVAL = 1700; // six kinds loop about 1.5 times per 15s slide

type Kind = { label: string; icon: string };

/**
 * The word "creators" in the hero, as a chip that rolls through kinds of
 * creator in their platform's colours. All kinds share one grid cell, so the
 * chip is as wide as the longest and the headline never reflows. Cycles only
 * while its slide is showing; reduced motion keeps the first kind.
 */
export function CreatorChip({ kinds, running }: { kinds: readonly Kind[]; running: boolean }) {
  const [i, setI] = useState(0);
  const n = kinds.length;

  useEffect(() => {
    if (!running) {
      const id = window.setTimeout(() => setI(0), 700); // reset once the slide has faded out
      return () => window.clearTimeout(id);
    }
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setI((x) => (x + 1) % n), INTERVAL);
    return () => window.clearInterval(id);
  }, [running, n]);

  const prev = (i - 1 + n) % n;
  return (
    <span className={s.chipSlot}>
      <span className="sr-only">creators</span>
      {kinds.map((k, j) => (
        <span
          key={k.label}
          data-kind={k.icon}
          className={`${s.chip} ${j === i ? s.chipOn : ""} ${j === prev && running ? s.chipPast : ""}`}
          aria-hidden="true"
        >
          <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d={ICONS[k.icon]} />
          </svg>
          {k.label}
        </span>
      ))}
    </span>
  );
}
