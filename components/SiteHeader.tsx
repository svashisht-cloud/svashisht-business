"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { siGithub, siWhatsapp } from "simple-icons";
import { bookingHref, linkProps, links, site, whatsappHref } from "@/content/site";
import { MarkF, Wordmark } from "./Logo";
import { ThemeToggle, toggleTheme } from "./ThemeToggle";
import s from "./SiteHeader.module.css";

// simple-icons no longer ships LinkedIn, so its mark is inlined here.
const linkedinPath =
  "M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.23 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.46c.98 0 1.77-.77 1.77-1.73V1.73C24 .77 23.21 0 22.23 0Z";
const mailPath = "M3 5h18v14H3V5Zm1.8 1.8v.4L12 12l7.2-4.8v-.4H4.8Zm14.4 2.56L12 14.16 4.8 9.36v7.84h14.4V9.36Z";

type Item = { label: string; href: string; match?: string; dot?: "warm" };

// Inline links (desktop, ≥1100px): the service, Work, Process and FAQ.
// "Book a call" covers Contact. AI software (/solutions/ai) is its own landing
// page, linked from the footer, not the navigation.
const sections: Item[] = [
  { label: "Websites", href: "/services/websites", match: "/services/websites", dot: "warm" },
  { label: "Work", href: "/#work", match: "/work" },
  { label: "Process", href: "/#process" },
  { label: "FAQ", href: "/#faq", match: "/faq" },
];
// The drawer has room for everything.
const menu: Item[] = [{ label: "Home", href: "/", match: "/" }, ...sections, { label: "Contact", href: "/#contact" }];

/**
 * Site-wide navbar: open and large at the top of the page, then a floating
 * capsule once scrolled. Desktop (≥1100px): inline section links, centred
 * logo, theme toggle and a solid "Book a call" button. Smaller screens: a
 * compact "Book a call" next to the round button that opens a left drawer.
 * Socials live in the drawer and the footer, not the bar.
 */
export function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const header = useRef<HTMLElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const wa = whatsappHref();
  // Sliding highlight behind the inline links: follows the hovered/focused
  // link, rests on the current page's link, otherwise hides.
  const linksRef = useRef<HTMLUListElement>(null);
  const [pill, setPill] = useState<{ x: number; w: number } | null>(null);
  const moveTo = useCallback((el: HTMLElement | null | undefined) => {
    setPill(el ? { x: el.offsetLeft, w: el.offsetWidth } : null);
  }, []);
  const rest = useCallback(() => {
    moveTo(linksRef.current?.querySelector<HTMLElement>('[aria-current="page"]'));
  }, [moveTo]);
  useEffect(() => {
    const id = requestAnimationFrame(rest);
    return () => cancelAnimationFrame(id);
  }, [pathname, scrolled, rest]);

  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => setScrolled(window.scrollY > 24));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  // Logo on the home page: scroll back to the top (Next skips same-page links)
  // and drop any #section from the URL.
  const toTop = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>) => {
      if (pathname !== "/") return;
      e.preventDefault();
      history.replaceState(null, "", "/");
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
    },
    [pathname],
  );

  // Arriving on the home page from another page (logo / Home) lands at the very
  // top; Next otherwise stops just under the tall header. #section links are left alone.
  useEffect(() => {
    if (pathname !== "/" || location.hash) return;
    const raf = requestAnimationFrame(() => window.scrollTo(0, 0));
    return () => cancelAnimationFrame(raf);
  }, [pathname]);

  // A refresh always starts at the top (no restored position, no #section jump).
  useEffect(() => {
    const nav = performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming | undefined;
    if (nav?.type !== "reload") return;
    if (location.hash) history.replaceState(null, "", location.pathname + location.search);
    window.scrollTo(0, 0);
  }, []);

  // Lock page scroll and make everything outside the header inert while open.
  const setLocked = useCallback((locked: boolean) => {
    document.documentElement.style.overflow = locked ? "hidden" : "";
    for (const el of Array.from(document.body.children)) {
      if (el !== header.current && el.tagName !== "SCRIPT") (el as HTMLElement).inert = locked;
    }
  }, []);

  const close = useCallback(
    (returnFocus = true) => {
      setLocked(false);
      setOpen(false);
      if (returnFocus) button.current?.focus();
    },
    [setLocked],
  );

  useEffect(() => {
    if (!open) return;
    setLocked(true);
    header.current?.querySelector<HTMLElement>("[data-menu] a")?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, close, setLocked]);

  const isActive = (item: Item) =>
    item.match === "/"
      ? pathname === "/"
      : item.match
        ? pathname.startsWith(item.match) || (item.match === "/services/websites" && pathname.startsWith("/websites/"))
        : false;

  const socials = [
    { label: "LinkedIn", href: links.linkedin, path: linkedinPath },
    { label: "GitHub", href: links.github, path: siGithub.path },
    ...(wa ? [{ label: "WhatsApp", href: wa, path: siWhatsapp.path }] : []),
  ];

  return (
    <header ref={header} className={s.header} data-scrolled={scrolled || undefined} data-open={open || undefined}>
      <div className={s.bar}>
        <nav aria-label="Sections" className={s.inline} inert={open}>
          <ul ref={linksRef} onMouseLeave={rest} onBlur={rest}>
            <li aria-hidden="true" className={s.pill} data-on={pill ? "" : undefined} style={pill ? { transform: `translateX(${pill.x}px)`, width: pill.w } : undefined} />
            {sections.map((item) => (
              <li key={item.label}>
                <Link
                  href={item.href}
                  className={s.inlineLink}
                  aria-current={isActive(item) ? "page" : undefined}
                  onMouseEnter={(e) => moveTo(e.currentTarget)}
                  onFocus={(e) => moveTo(e.currentTarget)}
                >
                  {item.dot && <span className={`${s.navDot} ${s.navDotWarm}`} aria-hidden="true" />}
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <Link href="/" className={s.wordmark} inert={open} onClick={toTop} aria-label={`${site.name}, home`}>
          <span className={s.mark} aria-hidden="true">
            <MarkF />
          </span>
          <Wordmark className={s.wordmarkText} />
        </Link>
        <div className={s.actions}>
          <ThemeToggle className={s.toggle} />
          <a {...linkProps(bookingHref())} className={s.book} inert={open}>
            {site.nav.book} <span aria-hidden="true">↗</span>
          </a>
          <button
            ref={button}
            type="button"
            className={s.menuButton}
            aria-expanded={open}
            aria-controls="site-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => (open ? close() : setOpen(true))}
          >
            <span className={s.burger} aria-hidden="true" />
          </button>
        </div>
      </div>

      {open && <div className={s.backdrop} onClick={() => close()} aria-hidden="true" />}

      <div id="site-menu" className={s.menu} role="dialog" aria-modal="true" aria-label="Site menu" hidden={!open} data-menu>
        <nav aria-label="Primary" className={s.menuInner}>
          <div className={s.intro}>
            <div>
              <p className={s.introName}>
                <Wordmark className={s.wordmarkText} label={site.name} />
              </p>
              <p className={s.status}>
                <span className={s.dot} aria-hidden="true" />
                {site.availability}
              </p>
            </div>
          </div>
          <ul className={s.links}>
            {menu.map((item, i) => (
              <li key={item.label} style={{ "--i": i } as React.CSSProperties}>
                <Link
                  href={item.href}
                  className={s.link}
                  aria-current={isActive(item) ? "page" : undefined}
                  onClick={() => close(false)}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className={s.foot}>
            <div className={s.footRow}>
              <a {...linkProps(bookingHref())} className={s.footLink}>
                {site.hero.cta} <span aria-hidden="true">↗</span>
              </a>
              <button type="button" className={s.footLink} onClick={toggleTheme}>
                <span className={s.toDark}>Dark mode</span>
                <span className={s.toLight}>Light mode</span>
              </button>
            </div>
            <ul className={s.socials}>
              {socials.map((x) => (
                <li key={x.label}>
                  <a {...linkProps(x.href)} aria-label={x.label}>
                    <Icon path={x.path} />
                  </a>
                </li>
              ))}
              <li>
                <a {...linkProps(links.email)} aria-label="Email">
                  <Icon path={mailPath} />
                </a>
              </li>
            </ul>
          </div>
        </nav>
      </div>
    </header>
  );
}

function Icon({ path }: { path: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d={path} />
    </svg>
  );
}
