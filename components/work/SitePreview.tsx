"use client";

import Image, { type StaticImageData } from "next/image";
import { useEffect, useRef, useState } from "react";
import { site } from "@/content/site";
import s from "./SitePreview.module.css";

const DESKTOP_WIDTH = 1440;

/**
 * A website inside a browser-style frame. It first shows a screenshot (fast, no
 * third-party page load); clicking it loads the live site in an iframe at desktop
 * width, scaled down to fit, so visitors can scroll and click through it. Once
 * live, hovering lifts the frame and a cue says to scroll inside.
 */
export function SitePreview({
  url,
  tag,
  title,
  poster,
  priority = false,
  cue = true,
}: {
  url: string;
  tag: string;
  title: string;
  poster: StaticImageData;
  /** Above the fold (the hero): load the screenshot first. */
  priority?: boolean;
  cue?: boolean;
}) {
  const viewport = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0);
  const [live, setLive] = useState(false);
  const host = new URL(url).hostname;

  useEffect(() => {
    const el = viewport.current;
    if (!el) return;
    // Ignore width 0 (panel hidden), so the iframe isn't torn down and reloaded.
    const ro = new ResizeObserver(([entry]) => {
      const w = entry.contentRect.width;
      if (w > 0) setScale(w / DESKTOP_WIDTH);
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <div className={s.frame} data-live={live || undefined}>
      <div className={s.bar}>
        <span className={s.dots} aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span className={s.url}>{host}</span>
        <a href={url} target="_blank" rel="noopener noreferrer" className={s.open}>
          {tag} · Open <span aria-hidden="true">↗</span>
        </a>
      </div>
      <div ref={viewport} className={s.viewport}>
        {live && scale > 0 ? (
          <iframe
            src={url}
            title={title}
            referrerPolicy="no-referrer"
            sandbox="allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox"
            className={s.iframe}
            style={{ width: DESKTOP_WIDTH, height: `${100 / scale}%`, transform: `scale(${scale})` }}
          />
        ) : (
          <button type="button" className={s.poster} onClick={() => setLive(true)}>
            <Image
              src={poster}
              alt=""
              fill
              priority={priority}
              placeholder="blur"
              sizes="(min-width: 1100px) 50vw, 100vw"
              className={s.posterImg}
            />
            <span className={s.load}>
              {site.previewLoad} <span aria-hidden="true">→</span>
            </span>
          </button>
        )}
        {cue && live && (
          <span className={s.cue} aria-hidden="true">
            {site.previewCue} <span>↓</span>
          </span>
        )}
      </div>
    </div>
  );
}
