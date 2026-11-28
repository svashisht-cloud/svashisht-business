import Image from "next/image";
import Link from "next/link";
import { linkProps, links, site } from "@/content/site";
import { Label } from "./Label";
import { StepCounter } from "./StepCounter";
import sp from "./Split.module.css";
import s from "./Services.module.css";

const pad = (n: number) => `${String(n).padStart(3, "0")}.`;

export function Services() {
  const sv = site.services;
  return (
    <section id="services" className={sp.row} aria-labelledby="services-title">
      <div className={`${sp.pin} ${s.side} on-dark spec`}>
        <div className={sp.pinTop}>
          <Label n="03" title={sv.label} tone="dark" />
          <StepCounter trackId="services-track" total={sv.items.length} className={`${sp.counter} ${s.counter}`} />
        </div>
        <div className={sp.pinBody}>
          <h2 id="services-title" className={`${s.heading} reveal-mask`}>
            {sv.heading}
          </h2>
          <p className={s.intro}>{sv.intro}</p>
          <a {...linkProps(links.booking)} className={s.cta}>
            {sv.cta} <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
      <div id="services-track" className={`${sp.track} ${s.list} spec reveal-seq`}>
        {sv.items.map((item, i) => (
          <article key={item.n} data-step={i + 1} className={`${sp.item} ${s.item}`} aria-labelledby={`service-${item.slug}`}>
            <span className={s.pill}>
              <b>{item.n}</b>
              {item.label}
            </span>
            <div className={`${s.images} ${item.images.length > 1 ? s.pair : ""}`}>
              {item.images.map((img) => (
                <Image
                  key={img.src}
                  src={img.src}
                  alt={img.alt}
                  width={1400}
                  height={1050}
                  sizes="(max-width: 900px) 100vw, 50vw"
                  className={s.img}
                />
              ))}
            </div>
            <h3 id={`service-${item.slug}`} className={s.title}>
              {item.title}
            </h3>
            <p className={s.desc}>{item.desc}</p>
            <p className={s.deliverLabel}>{sv.deliverLabel}</p>
            <ol className={s.rows}>
              {item.rows.map((r, j) => (
                <li key={r}>
                  <span className={s.rowN}>{pad(j + 1)}</span>
                  {r}
                </li>
              ))}
            </ol>
            <p className={s.output}>
              <span className={s.badge} aria-hidden="true">
                →
              </span>
              <span className={s.outputText}>Output: {item.output}</span>
              <span className={s.ruler} aria-hidden="true" />
            </p>
            <Link href={`/services/${item.slug}`} className={s.explore}>
              {item.explore} <span aria-hidden="true">↗</span>
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}
