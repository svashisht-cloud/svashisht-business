"use client";

import { useEffect, useRef, useState } from "react";

const pad = (n: number) => String(n).padStart(3, "0");

/**
 * "001 / 003" counter for a sticky split. Tracks which [data-step] item inside
 * #trackId is crossing the middle of the screen. Decorative: each item already
 * shows its own number, so it's hidden from assistive tech.
 */
export function StepCounter({
  trackId,
  total,
  className,
  line = 50,
}: {
  trackId: string;
  total: number;
  className?: string;
  /** Where a step becomes current, in % from the top of the screen. */
  line?: number;
}) {
  const [current, setCurrent] = useState(1);
  const ref = useRef<HTMLSpanElement>(null);

  // Share how far through the steps we are (0 → 1) as --progress on the
  // nearest [data-progress] ancestor, e.g. for a background that changes.
  useEffect(() => {
    const host = ref.current?.closest<HTMLElement>("[data-progress]");
    host?.style.setProperty("--progress", String(total > 1 ? (current - 1) / (total - 1) : 0));
  }, [current, total]);

  useEffect(() => {
    const items = document.querySelectorAll<HTMLElement>(`#${trackId} [data-step]`);
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setCurrent(Number((e.target as HTMLElement).dataset.step));
        }
      },
      { rootMargin: `-${line}% 0px -${100 - line}% 0px` },
    );
    items.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [trackId, line]);

  return (
    <span ref={ref} className={className} aria-hidden="true">
      <b>{pad(current)}</b> / {pad(total)}
    </span>
  );
}
