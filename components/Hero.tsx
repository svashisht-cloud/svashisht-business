import { linkProps, links, site } from "@/content/site";
import { Label } from "./Label";
import { HeroProof, HeroShell } from "./HeroShell";
import { HeroRotator } from "./HeroRotator";
import { PortfolioPreview } from "./work/LivePreviews";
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
      // Loads as a screenshot; the live site loads when the visitor clicks it.
      visual={<PortfolioPreview tag="Website" cue={false} priority />}
    />
  );
}
