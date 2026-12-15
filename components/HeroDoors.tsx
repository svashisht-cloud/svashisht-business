"use client";

import { useEffect, useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { site } from "@/content/site";
import { saveNeed } from "@/lib/need";
import { HeroPointer } from "./HeroPointer";
import { LiveDemo } from "./demo/LiveDemo";
import { PortfolioPreview } from "./work/LivePreviews";
import s from "./Hero.module.css";

const doors = site.hero.doors;
type DoorId = (typeof doors)[number]["id"];
/** Contact form "What do you need?" value for each door (see lib/contact.ts). */
const NEED: Record<DoorId, string> = { ai: "AI software", websites: "A website" };

/**
 * The hero row: the copy panel, and the dark visual panel with two "doors" at its
 * top (creator → websites, business → AI software) that switch it between the
 * live Mridul Pahwa site and the interactive demo. Both visuals stay mounted, so switching back
 * keeps the demo's state and doesn't reload the site.
 */
export function HeroDoors({ intro, ctas, proof }: { intro: ReactNode; ctas: ReactNode; proof: ReactNode }) {
  // Creators first: the live site shows by default.
  const [door, setDoor] = useState<DoorId>(doors[0].id);
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const uid = useId();
  const active = doors.findIndex((d) => d.id === door);

  // Links to /#demo (e.g. "Try the interactive demo" on the AI service page) open the demo.
  useEffect(() => {
    const sync = () => {
      if (location.hash === "#demo") setDoor("ai");
    };
    const id = requestAnimationFrame(sync);
    window.addEventListener("hashchange", sync);
    return () => {
      cancelAnimationFrame(id);
      window.removeEventListener("hashchange", sync);
    };
  }, []);

  const pick = (i: number) => {
    const id = doors[i].id;
    setDoor(id);
    saveNeed(NEED[id]);
  };
  const onKey = (e: KeyboardEvent) => {
    const delta = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 0;
    if (!delta) return;
    e.preventDefault();
    const next = (active + delta + doors.length) % doors.length;
    pick(next);
    refs.current[next]?.focus();
  };

  return (
    <div className={s.row} data-hero>
      <section className={`${s.intro} spec`} aria-labelledby="hero-title">
        <div className={s.body}>
          {intro}
          {ctas}
        </div>
        {proof}
      </section>

      {/* Dark panel: the interactive demo (business) or a live site we built (creator). */}
      <div id="demo" className={`${s.visual} on-dark spec`} data-door={door}>
        <div className="dots" aria-hidden="true" />
        <HeroPointer glowClass={s.cursorGlow} spotClass={s.spot} />
        <div className={`${s.glow} ${s.glowA}`} aria-hidden="true" />
        <div className={`${s.glow} ${s.glowB}`} aria-hidden="true" />
        {/* Warm sunset glow, shown while the creator door is selected. */}
        <div className={`${s.glow} ${s.glowA} ${s.warm}`} aria-hidden="true" />
        <div className={`${s.glow} ${s.glowB} ${s.warm} ${s.warmB}`} aria-hidden="true" />
        {/* The two doors, as a switch at the top of the panel they control. */}
        <div className={s.doors} role="tablist" aria-label={site.hero.doorsLabel} onKeyDown={onKey}>
          {doors.map((d, i) => (
            <button
              key={d.id}
              ref={(el) => {
                refs.current[i] = el;
              }}
              type="button"
              role="tab"
              id={`${uid}-door-${d.id}`}
              aria-selected={i === active}
              aria-controls={`${uid}-visual-${d.id}`}
              tabIndex={i === active ? 0 : -1}
              className={`${s.door} ${i === active ? s.doorOn : ""}`}
              data-door={d.id}
              onClick={() => pick(i)}
            >
              <span className={s.doorWho}>{d.who}</span>
              <span className={s.doorWhat}>{d.what}</span>
            </button>
          ))}
        </div>
        {doors.map((d, i) => (
          <div
            key={d.id}
            id={`${uid}-visual-${d.id}`}
            role="tabpanel"
            aria-labelledby={`${uid}-door-${d.id}`}
            hidden={i !== active}
            className={s.visualInner}
          >
            <p className={s.hint}>
              <span className={`${s.pulse} ${s.light}`} aria-hidden="true">
                ●
              </span>{" "}
              {d.hint}
            </p>
            <div className={s.demo}>
              {d.id === "ai" ? <LiveDemo /> : <PortfolioPreview tag="Website" cue={false} />}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
