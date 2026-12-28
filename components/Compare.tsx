import Link from "next/link";
import { guidePath } from "@/content/guides";
import { site } from "@/content/site";
import { accent } from "./Accent";
import { InViewFlag } from "./InViewFlag";
import { Label } from "./Label";
import { OwnStack } from "./OwnStack";
import s from "./Compare.module.css";

/** Section 03: a Forte site vs a website builder, for creators. */
export function Compare() {
  const c = site.compare;
  return (
    <section id="own-it" className={`${s.section} screen spec`} aria-labelledby="own-it-title">
      <div className={s.head}>
        <Label title={c.label} />
        <h2 id="own-it-title" className={`${s.heading} reveal-mask`}>
          {accent(c.heading)}
        </h2>
        <p className={s.intro}>{c.intro}</p>
        <OwnStack />
      </div>

      <div className={s.tableWrap}>
        <InViewFlag />
        {/* Phones: a key instead of the column headings. */}
        <div className={s.legend} aria-hidden="true">
          <span className={s.legendUs}>
            <span className={s.mark} data-kind="yes" />
            {c.us}
          </span>
          <span className={s.legendThem}>
            <span className={s.mark} data-kind="no" />
            {c.them}
            <small>{c.themNote}</small>
          </span>
        </div>
        <table className={s.table}>
          <thead>
            <tr>
              <td />
              <th scope="col" className={s.us}>
                {c.us}
              </th>
              <th scope="col" className={s.them}>
                {c.them}
                <small>{c.themNote}</small>
              </th>
            </tr>
          </thead>
          <tbody>
            {c.rows.map((r, i) => (
              <tr key={r.label} style={{ "--r": i } as React.CSSProperties}>
                <th scope="row">{r.label}</th>
                <td className={s.usCell}>
                  <span className={s.mark} data-kind="yes" aria-hidden="true" />
                  <span>{r.us}</span>
                </td>
                <td className={s.themCell}>
                  <span className={s.mark} data-kind={"tie" in r && r.tie ? "yes" : "no"} aria-hidden="true" />
                  <span>{r.them}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className={s.foot}>
          <p className={s.note}>{c.note}</p>
          <ul className={s.guides} aria-label="Guides">
            {c.guides.map((g) => (
              <li key={g.slug}>
                <Link href={guidePath(g.slug)} className={s.guide}>
                  {g.label} <span aria-hidden="true">→</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
