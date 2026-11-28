import { site } from "@/content/site";
import { Label } from "./Label";
import s from "./Faq.module.css";

const pad = (n: number) => `${String(n).padStart(3, "0")}.`;

export function Faq() {
  const f = site.faq;
  return (
    <section id="faq" className={`${s.section} screen spec`} aria-labelledby="faq-title">
      <div className={s.head}>
        <Label n="08" title={f.label} />
        <h2 id="faq-title" className={`${s.heading} reveal-mask`}>
          {f.heading}
        </h2>
      </div>
      <div className={`${s.list} reveal-seq`}>
        {f.items.map((item, i) => (
          <details key={item.q} className={s.item}>
            <summary className={s.summary}>
              <span className={s.n}>{pad(i + 1)}</span>
              <span className={s.q}>{item.q}</span>
              <span className={s.toggle} aria-hidden="true" />
            </summary>
            <p className={s.a}>{item.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
