import Link from "next/link";
import { linkProps, links, site } from "@/content/site";
import { Label } from "./Label";
import s from "./Services.module.css";

/** Services overview: a short intro, then one card per service linking to its page. */
export function Services() {
  const sv = site.services;
  return (
    <section id="services" className={s.section} aria-labelledby="services-title">
      <div className={`${s.side} on-dark spec`}>
        <Label n="02" title={sv.label} tone="dark" />
        <div className={s.sideBody}>
          <h2 id="services-title" className={`${s.heading} reveal-mask`}>
            {sv.heading}
          </h2>
          <div className={s.sideText}>
            <p className={s.intro}>{sv.intro}</p>
            <a {...linkProps(links.booking)} className={s.cta}>
              {sv.cta} <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </div>
      <ul className={`${s.grid} spec reveal-seq`}>
        {sv.items.map((item) => (
          <li key={item.slug}>
            <Link href={`/services/${item.slug}`} className={s.card}>
              <span className={s.pill}>
                <b>{item.n}</b>
                {item.label}
              </span>
              <h3 className={s.title}>{item.title}</h3>
              <p className={s.output}>{item.output}</p>
              <span className={s.explore}>
                Explore <span aria-hidden="true">→</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
