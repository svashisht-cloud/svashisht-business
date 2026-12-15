"use client";

import { useEffect, useState } from "react";
import { siInstagram, siSpotify, siTiktok, siTwitch, siYoutube } from "simple-icons";
import s from "./HeroRotator.module.css";

const INTERVAL = 1700; // six kinds loop about 1.5 times per 15s slide

// Platform marks from simple-icons; "camera" is a plain outline of our own.
const ICONS: Record<string, string> = {
  youtube: siYoutube.path,
  instagram: siInstagram.path,
  spotify: siSpotify.path,
  twitch: siTwitch.path,
  tiktok: siTiktok.path,
  camera:
    "M9 3 7.17 5H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-3.17L15 3H9zm3 5a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6z",
};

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
