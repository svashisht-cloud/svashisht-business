"use client";

import { useEffect, useRef } from "react";

/**
 * Marks its parent data-in="0" once JS runs, then data-in="1" the first time the
 * parent comes into view, so CSS can play an entrance once. Without JS the
 * attribute never appears and the content shows as-is.
 */
export function InViewFlag() {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current?.parentElement;
    if (!el) return;
    el.dataset.in = "0";
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        el.dataset.in = "1";
        io.disconnect();
      },
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return <span ref={ref} hidden />;
}
