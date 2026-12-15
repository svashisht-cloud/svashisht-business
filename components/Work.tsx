import { siWhatsapp } from "simple-icons";
import { linkProps, site, whatsappHref } from "@/content/site";
import { Label } from "./Label";
import { StepCounter } from "./StepCounter";
import Link from "next/link";
import { getCaseStudy } from "@/content/caseStudies";
import { diagrams, type DiagramKey } from "./work/diagrams";
import sp from "./Split.module.css";
import s from "./Work.module.css";

export function Work() {
  const w = site.work;
  const wa = whatsappHref();
  return (
    <section id="work" className={sp.row} aria-labelledby="work-title">
      <div className={`${sp.pin} ${s.pin} spec`}>
        <div className={sp.pinTop}>
          <Label n="03" title={w.label} />
          <StepCounter trackId="work-track" total={w.items.length} className={`${sp.counter} ${s.counter}`} />
        </div>
        <div className={sp.pinBody}>
          <h2 id="work-title" className={`${s.heading} reveal-mask`}>
            {w.heading}
          </h2>
          {wa && (
            <a {...linkProps(wa)} className={s.whatsapp}>
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={s.waIcon}>
                <path d={siWhatsapp.path} />
              </svg>
              {w.whatsappLabel}
              <span aria-hidden="true">↗</span>
            </a>
          )}
        </div>
      </div>
      <div id="work-track" className={`${sp.track} ${s.track} spec`}>
        {w.items.map((item, i) => {
          const Diagram = diagrams[item.diagram as DiagramKey];
          const cs = getCaseStudy(item.slug);
          return (
            <article key={item.n} data-step={i + 1} className={`${sp.item} ${s.card}`}>
              {/* Summary top-left, live window top-right, "What we built" below the summary. */}
              <div className={`${s.layout} reveal`}>
                <div className={s.summary}>
                  <p className={s.n}>{item.n}</p>
                  <h3 className={s.title}>{item.title}</h3>
                  <p className={s.line}>{item.line}</p>
                  {cs && (
                    <Link href={`/work/${item.slug}`} className={s.caseLink}>
                      {w.caseLink} <span aria-hidden="true">→</span>
                    </Link>
                  )}
                </div>
                <div className={s.visual}>
                  <Diagram tag={item.tag} fig={cs?.fig} />
                </div>
                {item.bullets.length > 0 && (
                  <div className={s.built}>
                    <p className={s.builtLabel}>What we built</p>
                    <ul className={s.bullets}>
                      {item.bullets.map((b) => (
                        <li key={b}>{b}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
