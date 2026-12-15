import { site } from "@/content/site";
import { accent } from "./Accent";
import { Label } from "./Label";
import s from "./Compare.module.css";

/** Section 03: a Forte site vs a website builder, for creators. */
export function Compare() {
  const c = site.compare;
  return (
    <section id="own-it" className={`${s.section} screen spec`} aria-labelledby="own-it-title">
      <div className={s.head}>
        <Label n="03" title={c.label} />
        <h2 id="own-it-title" className={`${s.heading} reveal-mask`}>
          {accent(c.heading)}
        </h2>
        <p className={s.intro}>{c.intro}</p>
      </div>

      <div className={s.tableWrap}>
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
            {c.rows.map((r) => (
              <tr key={r.label}>
                <th scope="row">{r.label}</th>
                <td className={s.usCell}>
                  <span className={s.mark} data-kind="yes" aria-hidden="true" />
                  {r.us}
                </td>
                <td className={s.themCell}>
                  <span className={s.mark} data-kind={"tie" in r && r.tie ? "yes" : "no"} aria-hidden="true" />
                  {r.them}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className={s.note}>{c.note}</p>
      </div>
    </section>
  );
}
