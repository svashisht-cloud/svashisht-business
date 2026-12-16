"use client";

import { useLayoutEffect, useRef } from "react";

/** One number with optional text around it ("$15/yr", "1,000+", "24h"). Ranges
 * and ratios ("2–4 wks", "24/7") have two numbers, so they don't count. */
const FIGURE = /^(\D*?)(\d[\d,]*)(\D*)$/;

/**
 * Shows a figure like "1,000+" and counts up to it once, when the page loads (the
 * hero is in view then). The server and no-JS render show the final value; reduced
 * motion skips the count. A hidden copy of the final value keeps the width fixed.
 */
export function CountUp({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const m = value.match(FIGURE);

  useLayoutEffect(() => {
    const m = value.match(FIGURE);
    const el = ref.current;
    if (!el || !m || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const [, prefix, digits, suffix] = m;
    const target = Number(digits.replace(/,/g, ""));
    const fmt = (n: number) => prefix + Math.round(n).toLocaleString("en-US") + suffix;
    el.textContent = fmt(0);
    let raf = 0;
    const run = () => {
      const start = performance.now();
      const step = (t: number) => {
        const p = Math.min((t - start) / 1400, 1);
        el.textContent = fmt(target * (1 - Math.pow(1 - p, 3)));
        if (p < 1) raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
    };
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      run();
    });
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      el.textContent = value;
    };
  }, [value]);

  if (!m) return <>{value}</>;
  return (
    <span style={{ display: "inline-grid" }}>
      <span style={{ gridArea: "1 / 1", visibility: "hidden" }} aria-hidden="true">
        {value}
      </span>
      <span ref={ref} style={{ gridArea: "1 / 1", fontVariantNumeric: "tabular-nums" }}>
        {value}
      </span>
    </span>
  );
}
