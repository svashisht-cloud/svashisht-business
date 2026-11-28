import { siWhatsapp } from "simple-icons";
import { linkProps, links, site, whatsappHref } from "@/content/site";
import { Label } from "./Label";
import { HeroPointer } from "./HeroPointer";
import { ThemeToggle } from "./ThemeToggle";
import s from "./Hero.module.css";

const toneClass = { amber: s.amber, green: s.green, light: s.light, ink: "" } as const;

export function Hero() {
  const h = site.hero;
  const wa = whatsappHref();
  return (
    <div className={s.row} data-hero>
      <section className={`${s.intro} spec`} aria-labelledby="hero-title">
        <header className={s.header}>
          <a href="#top" className={s.brand}>
            <span className={s.mark} aria-hidden="true">
              SV
            </span>
            {site.name}
          </a>
          <nav aria-label="Primary">
            <ul className={s.nav}>
              {site.nav.map((item) => (
                <li key={item.href}>
                  <a href={item.href}>
                    {item.n} {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <ThemeToggle className={s.toggleHeader} />
        </header>

        <div className={s.body}>
        <Label n="01" title={h.eyebrow} />
        <h1 id="hero-title" className={s.title}>
          {h.headline}
        </h1>
        <p className={s.sub}>
          {h.subline}
        </p>

        <div className={s.ctas}>
          <a {...linkProps(links.booking)} className={s.primary}>
            {h.cta} <span className={s.cursor} aria-hidden="true" /> <span aria-hidden="true">↗</span>
          </a>
          <a href={h.secondaryCta.href} className={s.secondary}>
            {h.secondaryCta.label} <span aria-hidden="true">↓</span>
          </a>
        </div>
        </div>
      </section>

      <div className={`${s.visual} on-dark spec`}>
        <div className="dots" aria-hidden="true" />
        <HeroPointer glowClass={s.cursorGlow} spotClass={s.spot} />
        <div className={`${s.glow} ${s.glowA}`} aria-hidden="true" />
        <div className={`${s.glow} ${s.glowB}`} aria-hidden="true" />
        <div className={s.visualInner}>
          <div className={s.visualTop}>
            <span className={s.fig} aria-hidden="true">
              <span className={`${s.pulse} ${s.light}`}>●</span> {h.figLabel}
            </span>
            <ThemeToggle className={s.toggleVisual} />
          </div>
          <ul className={s.chips} aria-label="What I build">
            {h.chips.map((c, i) => (
              <li key={c.text} className={s.chipSlot} style={{ ...c.pos, animationDelay: `${i * 2.4}s` }}>
                <a href={c.href} className={s.chip}>
                  <span className={s.chipTop}>
                    <span className={toneClass[c.tone]} aria-hidden="true">
                      ●
                    </span>{" "}
                    {c.text}
                    <span className={s.chipArrow} aria-hidden="true">
                      ↗
                    </span>
                  </span>
                  <span className={s.chipDetail}>{c.detail}</span>
                </a>
              </li>
            ))}
          </ul>
          {wa && (
            <a {...linkProps(wa)} className={s.whatsapp}>
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={s.waIcon}>
                <path d={siWhatsapp.path} />
              </svg>
              {site.work.whatsappLabel}
              <span aria-hidden="true">↗</span>
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
