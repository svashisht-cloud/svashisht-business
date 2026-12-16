import { site } from "@/content/site";
import { Label } from "./Label";
import Link from "next/link";
import { ViewTransition } from "react";
import { getCaseStudy } from "@/content/caseStudies";
import { diagrams, type DiagramKey } from "./work/diagrams";
import sp from "./Split.module.css";
import s from "./Work.module.css";
import { accent } from "./Accent";
import { Fold } from "./Fold";

export function Work() {
  const w = site.work;
  return (
    <section id="work" className={`${sp.row} ${s.row}`} aria-labelledby="work-title">
      <div className={`${sp.pin} ${s.pin} spec`}>
        <div className={sp.pinTop}>
          <Label title={w.label} />
        </div>
        <div className={sp.pinBody}>
          <h2 id="work-title" className={`${s.heading} reveal-mask`}>
            {accent(w.heading)}
          </h2>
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
                  {/* The title and preview morph into the case study's (page transition). */}
                  <ViewTransition name={`work-title-${item.slug}`} share="morph" default="none">
                    <h3 className={s.title}>{item.title}</h3>
                  </ViewTransition>
                  <p className={s.line}>{item.line}</p>
                  {cs && (
                    <Link href={`/work/${item.slug}`} className={s.caseLink}>
                      {w.caseLink} <span aria-hidden="true">→</span>
                    </Link>
                  )}
                </div>
                {/* The site on a laptop whose lid opens as it scrolls into view. */}
                <div className={s.visual}>
                  <div className={s.laptop}>
                    <div className={s.lid}>
                      <ViewTransition name={`work-visual-${item.slug}`} share="morph" default="none">
                        <div className={s.screen}>
                          <Diagram tag={item.tag} fig={cs?.fig} />
                        </div>
                      </ViewTransition>
                    </div>
                    <div className={s.deck} aria-hidden="true" />
                  </div>
                </div>
                {item.bullets.length > 0 && (
                  <div className={s.built}>
                    <p className={s.builtLabel}>What we built</p>
                    {/* Phones: folded behind a "What we built" toggle. */}
                    <Fold label="What we built">
                      <ul className={s.bullets}>
                        {item.bullets.map((b) => (
                          <li key={b}>{b}</li>
                        ))}
                      </ul>
                    </Fold>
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
