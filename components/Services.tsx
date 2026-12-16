import Link from "next/link";
import { Spotlight } from "./Spotlight";
import { linkProps, links, site } from "@/content/site";
import { Label } from "./Label";
import { SiteMock } from "./SiteMock";
import s from "./Services.module.css";
import { accent } from "./Accent";

/** Services overview: a dark intro band, then one wide card for the service
 * (an illustrative creator site drawn in CSS beside the summary). */
export function Services() {
  const sv = site.services;
  return (
    <section id="services" className={s.section} aria-labelledby="services-title">
      <div className={`${s.side} on-dark spec`}>
        <Spotlight />
        <Label title={sv.label} tone="dark" />
        <div className={s.sideBody}>
          <h2 id="services-title" className={`${s.heading} reveal-mask`}>
            {accent(sv.heading)}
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
        {sv.items.map((item) => {
          return (
            <li key={item.slug}>
              <Link href={`/services/${item.slug}`} className={s.card} data-slug={item.slug}>
                {/* Illustrative visual on a dark stage (stays dark in both themes). */}
                <div className={`${s.visual} on-dark`} aria-hidden="true">
                  <SiteMock />
                  <span className={s.shade} />
                  <span className={s.arrow}>↗</span>
                </div>
                <div className={s.text}>
                  <h3 className={s.title}>{item.label}</h3>
                  <p className={s.output}>{item.output}</p>
                  <span className={s.chips}>
                    {item.highlights.map((h) => (
                      <span key={h} className={s.chip}>
                        {h}
                      </span>
                    ))}
                  </span>
                  <span className={s.foot}>
                    <span className={s.example}>{item.example}</span>
                    <span className={s.explore}>
                      {sv.explore} <span aria-hidden="true">→</span>
                    </span>
                  </span>
                </div>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
