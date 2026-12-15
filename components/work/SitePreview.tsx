"use client";

import { useEffect, useRef, useState } from "react";
import { site } from "@/content/site";
import s from "./SitePreview.module.css";

const DESKTOP_WIDTH = 1440;

/**
 * A live website, loaded in an iframe at desktop width and scaled down to fit,
 * inside a browser-style frame. Visitors can scroll and click through it; on hover
 * the frame lifts and a cue says so (the page can't scroll another site itself).
 */
export function SitePreview({ url, tag, title, cue = true }: { url: string; tag: string; title: string; cue?: boolean }) {
  const viewport = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0);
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
    <div className={s.frame}>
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
        {scale > 0 && (
          <iframe
            src={url}
            title={title}
            loading="lazy"
            referrerPolicy="no-referrer"
            sandbox="allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox"
            className={s.iframe}
            style={{ width: DESKTOP_WIDTH, height: `${100 / scale}%`, transform: `scale(${scale})` }}
          />
        )}
        {cue && (
          <span className={s.cue} aria-hidden="true">
            {site.previewCue} <span>↓</span>
          </span>
        )}
      </div>
    </div>
  );
}
