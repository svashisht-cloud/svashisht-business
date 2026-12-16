import { linkProps, links, site } from "@/content/site";
import { Label } from "./Label";
import { HeroProof, HeroShell } from "./HeroShell";
import { HeroRotator } from "./HeroRotator";
import { HeroShowcase } from "./HeroShowcase";
import s from "./Hero.module.css";

export function Hero() {
  const h = site.hero;
  return (
    <HeroShell
      titleId="hero-title"
      tone="warm"
      hint={h.hint}
      intro={
        <>
          <Label title={h.eyebrow} warm />
          <HeroRotator slides={h.slides} titleId="hero-title" titleClass={s.title} subClass={s.sub} />
        </>
      }
      ctas={
        <div className={s.ctas}>
          <a {...linkProps(links.booking)} className={s.primary}>
            {h.cta} <span aria-hidden="true">↗</span>
          </a>
          <a href={h.secondaryCta.href} className={s.secondary}>
            {h.secondaryCta.label} <span aria-hidden="true">↓</span>
          </a>
        </div>
      }
      proof={<HeroProof stats={h.stats} />}
      // The real site on desktop and phone, with callouts and an inquiry
      // notification; the desktop view loads the live site on click.
      visual={<HeroShowcase />}
    />
  );
}
