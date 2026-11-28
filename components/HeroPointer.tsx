"use client";

import { useEffect, useRef } from "react";

/**
 * Decorative cursor layer for the hero's dark panel: a soft glow that trails
 * the pointer and a brighter patch of the dot grid around it. Writes --mx/--my
 * on the parent panel (once per frame) and sets data-pointer while active.
 * Off for touch-only devices and reduced motion.
 */
export function HeroPointer({ glowClass, spotClass }: { glowClass: string; spotClass: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const panel = ref.current?.parentElement;
    if (!panel) return;
    if (!window.matchMedia("(hover: hover) and (prefers-reduced-motion: no-preference)").matches) return;

    let frame = 0;
    let x = 0;
    let y = 0;
    const paint = () => {
      frame = 0;
      panel.style.setProperty("--mx", `${x}px`);
      panel.style.setProperty("--my", `${y}px`);
    };
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const r = panel.getBoundingClientRect();
      x = e.clientX - r.left;
      y = e.clientY - r.top;
      panel.dataset.pointer = "on";
      if (!frame) frame = requestAnimationFrame(paint);
    };
    const leave = () => {
      delete panel.dataset.pointer;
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
    <>
      <div ref={ref} className={glowClass} aria-hidden="true" />
      <div className={spotClass} aria-hidden="true" />
    </>
  );
}
