import { site } from "@/content/site";
import s from "./GetFoundTiers.module.css";

/**
 * "Get found": the three layers of the SEO and AI search offer (in every site,
 * one-time setup, optional monthly). Used on /services/websites and /websites/seo.
 */
export function GetFoundTiers({ intro = true }: { intro?: boolean }) {
  const g = site.getFound;
  return (
    <>
      {intro && <p className={s.foundIntro}>{g.intro}</p>}
      <ol className={s.tiers}>
        {g.tiers.map((t) => (
          <li key={t.name} className={s.tier}>
            <span className={s.tierWhen}>{t.when}</span>
            <h3>{t.name}</h3>
            <ul>
              {t.items.map((it) => (
                <li key={it}>{it}</li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
      <p className={s.foundNote}>{g.note}</p>
    </>
  );
}
