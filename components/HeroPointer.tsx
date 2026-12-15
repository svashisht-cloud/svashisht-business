"use client";

import { useRef } from "react";
import { usePanelPointer } from "./Spotlight";

/**
 * Decorative cursor layer for the hero's dark panel: a soft glow that trails
 * the pointer and a brighter patch of the dot grid around it (see usePanelPointer).
 */
export function HeroPointer({ glowClass, spotClass }: { glowClass: string; spotClass: string }) {
  const ref = useRef<HTMLDivElement>(null);
  usePanelPointer(ref);
  return (
    <>
      <div ref={ref} className={glowClass} aria-hidden="true" />
      <div className={spotClass} aria-hidden="true" />
    </>
  );
}
