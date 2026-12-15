"use client";

import { useEffect, useRef, type RefObject } from "react";

/**
 * Tracks the mouse over the parent of `ref`: writes --mx/--my on it (once per
 * frame) and sets data-pointer while the mouse is over it. Off for touch-only
 * devices and reduced motion.
 */
export function usePanelPointer(ref: RefObject<HTMLElement | null>) {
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
  }, [ref]);
}

/** A faint periwinkle light that follows the mouse across a dark panel (global .spotlight). */
export function Spotlight() {
  const ref = useRef<HTMLSpanElement>(null);
  usePanelPointer(ref);
  return <span ref={ref} className="spotlight" aria-hidden="true" />;
}
