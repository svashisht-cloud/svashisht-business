"use client";

import { useEffect, useRef, useState } from "react";
import { site } from "@/content/site";
import { CreatorSiteMock } from "./explorer/CreatorSiteMock";
import s from "./HeroShowcase.module.css";

const STEP_MS = 3800;

/**
 * Home hero visual: a made-up YouTuber's site (the Kai Rivers mockup from Find
 * your style) on desktop and on a phone, told in three steps. One caption at a
 * time; the part it names lights up and the rest dims: (1) the site on its own
 * domain, (2) the phone, (3) a collab request arriving. Steps advance while the
 * panel is on screen; the dots jump to a step and stop the cycle. Reduced
 * motion: no cycle, everything shown at once.
 */
export function HeroShowcase() {
  const sc = site.hero.showcase;
  const n = sc.notification;
  const [step, setStep] = useState(0);
  const [stopped, setStopped] = useState(false);
  const [still, setStill] = useState(false);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- read once on mount
      setStill(true);
      return;
    }
    if (stopped) return;
    const el = root.current;
    let visible = true;
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    if (el) io.observe(el);
    const t = window.setInterval(() => {
      if (visible && !document.hidden) setStep((i) => (i + 1) % sc.steps.length);
    }, STEP_MS);
    return () => {
      window.clearInterval(t);
      io.disconnect();
    };
  }, [stopped, sc.steps.length]);

  // 3D tilt: the desktop leans toward the mouse and the phone floats in front
  // of it, moving the other way. Eased each frame; settles back when the mouse
  // leaves. Mouse only, and off for reduced motion.
  useEffect(() => {
    const el = root.current;
    const panel = el?.closest<HTMLElement>("[data-tone]");
    if (!el || !panel) return;
    if (!window.matchMedia("(hover: hover) and (prefers-reduced-motion: no-preference)").matches) return;
    let frame = 0;
    let tx = 0;
    let ty = 0;
    let x = 0;
    let y = 0;
    const paint = () => {
      x += (tx - x) * 0.08;
      y += (ty - y) * 0.08;
      el.style.setProperty("--tx", x.toFixed(4));
      el.style.setProperty("--ty", y.toFixed(4));
      el.style.setProperty("--tm", Math.min(1, Math.abs(x) + Math.abs(y)).toFixed(4));
      frame = Math.abs(tx - x) + Math.abs(ty - y) > 0.001 ? requestAnimationFrame(paint) : 0;
    };
    const kick = () => {
      if (!frame) frame = requestAnimationFrame(paint);
    };
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const r = panel.getBoundingClientRect();
      tx = Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width) * 2 - 1));
      ty = Math.max(-1, Math.min(1, ((e.clientY - r.top) / r.height) * 2 - 1));
      kick();
    };
    const leave = () => {
      tx = 0;
      ty = 0;
      kick();
    };
    panel.addEventListener("pointermove", move);
    panel.addEventListener("pointerleave", leave);
    return () => {
      cancelAnimationFrame(frame);
      panel.removeEventListener("pointermove", move);
      panel.removeEventListener("pointerleave", leave);
    };
  }, []);

  return (
    <div ref={root} className={s.showcase} data-step={still ? "all" : step}>
      <div className={s.desktop}>
        <CreatorSiteMock type="youtuber" style="minimal" vivid />
      </div>

      <div className={s.phone} aria-hidden="true">
        <CreatorSiteMock type="youtuber" style="minimal" device="mobile" vivid />
        <span className={s.notif}>
            <span className={s.appIcon}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <path d="m3 7 9 6 9-6" />
              </svg>
            </span>
            <span className={s.notifBody}>
              <span className={s.notifHead}>
                <b>{n.app}</b>
                <small>{n.time}</small>
              </span>
              <b className={s.notifTitle}>{n.title}</b>
              <span className={s.notifText}>{n.text}</span>
            </span>
        </span>
      </div>

      <div className={s.caption} role="group" aria-label={sc.label}>
        <div className={s.dots}>
          {sc.steps.map((st, i) => (
            <button
              key={st.text}
              type="button"
              className={s.dot}
              aria-label={st.text}
              aria-current={!still && i === step ? "step" : undefined}
              onClick={() => {
                setStep(i);
                setStopped(true);
              }}
            />
          ))}
        </div>
        <div className={s.texts} aria-live={stopped ? "polite" : "off"}>
          {sc.steps.map((st, i) => (
            <p key={st.text} className={s.text} data-on={still || i === step || undefined}>
              {st.text}
            </p>
          ))}
        </div>
      </div>
    </div>
  );
}
