"use client";

import s from "./ThemeToggle.module.css";

/**
 * Light/dark toggle. Dark is the default (no attribute); light sets
 * <html data-theme="light">. The choice is saved in localStorage and applied
 * before first paint by the inline script in app/layout.tsx. Icons swap via
 * CSS, so server and client render the same markup.
 */
export function ThemeToggle({ className }: { className?: string }) {
  const toggle = () => {
    const root = document.documentElement;
    const next = root.dataset.theme === "light" ? "dark" : "light";
    if (next === "light") root.dataset.theme = "light";
    else delete root.dataset.theme;
    try {
      localStorage.setItem("theme", next);
    } catch {
      /* storage unavailable: theme still switches for this page */
    }
  };

  return (
    <button type="button" onClick={toggle} className={`${s.toggle} ${className ?? ""}`} aria-label="Toggle light and dark mode" title="Toggle light and dark mode">
      {/* Sun: shown in dark mode (switch to light) */}
      <svg className={s.sun} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" aria-hidden="true">
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4" />
      </svg>
      {/* Moon: shown in light mode (switch to dark) */}
      <svg className={s.moon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z" />
      </svg>
    </button>
  );
}
