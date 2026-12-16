"use client";

import { useCallback, useEffect, useRef, useState, type TouchEvent } from "react";
import s from "./Reviews.module.css";

type Review = { quote: string; name: string; role: string };

const INTERVAL = 7000;

const initials = (name: string) =>
  name
    .split(/\s+/)
    .map((w) => w[0])
    .join("")
    .replace(/[^A-Za-z]/g, "")
    .slice(0, 2)
    .toUpperCase();

/**
 * Crossfading review carousel. Every slide sits in one grid cell, so the block
 * keeps the height of the longest review. Autoplays until the visitor hovers,
 * focuses or uses a control; never autoplays with reduced motion.
 */
export function ReviewsCarousel({ items }: { items: readonly Review[] }) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [stopped, setStopped] = useState(false); // the visitor took over
  const [announce, setAnnounce] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const n = items.length;

  const go = useCallback(
    (i: number) => {
      setActive(((i % n) + n) % n);
      setStopped(true);
      setAnnounce(true);
    },
    [n],
  );

  useEffect(() => {
    if (paused || stopped || n < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = root.current;
    let visible = false;
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    if (el) io.observe(el);
    const t = window.setInterval(() => {
      if (visible && !document.hidden) setActive((i) => (i + 1) % n);
    }, INTERVAL);
    return () => {
      window.clearInterval(t);
      io.disconnect();
    };
  }, [paused, stopped, n]);

  // Swipe left or right on the quote to change it (touch screens).
  const touch = useRef<{ x: number; y: number } | null>(null);
  const onTouchStart = (e: TouchEvent) => {
    const t = e.touches[0];
    touch.current = { x: t.clientX, y: t.clientY };
  };
  const onTouchEnd = (e: TouchEvent) => {
    const start = touch.current;
    touch.current = null;
    if (!start) return;
    const t = e.changedTouches[0];
    const dx = t.clientX - start.x;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(t.clientY - start.y) * 1.5) go(active + (dx < 0 ? 1 : -1));
  };

  return (
    <div
      ref={root}
      className={s.carousel}
      role="region"
      aria-roledescription="carousel"
      aria-label="Customer reviews"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setPaused(false);
      }}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") go(active + 1);
        else if (e.key === "ArrowLeft") go(active - 1);
      }}
    >
      <div className={s.stars} role="img" aria-label="5 out of 5 stars">
        {"★★★★★"}
      </div>

      <div className={s.slides} aria-live={announce ? "polite" : "off"} onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
        {items.map((r, i) => (
          <figure
            key={r.name}
            className={`${s.slide} ${i === active ? s.on : ""}`}
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${n}`}
            aria-hidden={i !== active}
            inert={i !== active}
          >
            <blockquote className={s.quote}>
              <p>“{r.quote}”</p>
            </blockquote>
            <figcaption className={s.person}>
              <span className={s.avatar} aria-hidden="true">
                {initials(r.name)}
              </span>
              <span className={s.who}>
                <b>{r.name}</b>
                <span>{r.role}</span>
              </span>
            </figcaption>
          </figure>
        ))}
      </div>

      <div className={s.controls}>
        <button type="button" className={s.arrow} onClick={() => go(active - 1)} aria-label="Previous review">
          ←
        </button>
        <div className={s.dots}>
          {items.map((r, i) => (
            <button
              key={r.name}
              type="button"
              className={`${s.dot} ${i === active ? s.dotOn : ""}`}
              onClick={() => go(i)}
              aria-label={`Show review ${i + 1} of ${n}`}
              aria-current={i === active ? "true" : undefined}
            />
          ))}
        </div>
        <button type="button" className={s.arrow} onClick={() => go(active + 1)} aria-label="Next review">
          →
        </button>
      </div>
    </div>
  );
}
