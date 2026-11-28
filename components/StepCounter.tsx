"use client";

import { useEffect, useState } from "react";

const pad = (n: number) => String(n).padStart(3, "0");

/**
 * "001 / 003" counter for a sticky split. Tracks which [data-step] item inside
 * #trackId is crossing the middle of the screen. Decorative: each item already
 * shows its own number, so it's hidden from assistive tech.
 */
export function StepCounter({ trackId, total, className }: { trackId: string; total: number; className?: string }) {
  const [current, setCurrent] = useState(1);

  useEffect(() => {
    const items = document.querySelectorAll<HTMLElement>(`#${trackId} [data-step]`);
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setCurrent(Number((e.target as HTMLElement).dataset.step));
        }
      },
      { rootMargin: "-50% 0px -50% 0px" },
    );
    items.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [trackId]);

  return (
    <span className={className} aria-hidden="true">
      <b>{pad(current)}</b> / {pad(total)}
    </span>
  );
}
