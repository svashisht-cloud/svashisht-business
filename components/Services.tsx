import { linkProps, links, site } from "@/content/site";
import { Label } from "./Label";
import { StepCounter } from "./StepCounter";
import sp from "./Split.module.css";
import s from "./Services.module.css";

export function Services() {
  const sv = site.services;
  return (
    <section id="services" className={sp.row} aria-labelledby="services-title">
      <div className={`${sp.pin} ${s.side} on-dark spec`}>
        <div className="dots" style={{ backgroundSize: "18px 18px" }} aria-hidden="true" />
        <div className={s.glow} aria-hidden="true" />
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
          <article key={item.n} data-step={i + 1} className={sp.item}>
            <p className={s.meta}>
              <b>{item.n}</b> {item.label}
            </p>
            <h3 className={s.title}>{item.title}</h3>
            <p className={s.desc}>{item.desc}</p>
            <ul className={s.chips} aria-label={`${item.title}: examples`}>
              {item.chips.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
