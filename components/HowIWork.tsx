import { site } from "@/content/site";
import { ConsoleMockup } from "./ConsoleMockup";
import { Label } from "./Label";
import s from "./HowIWork.module.css";

export function HowIWork() {
  const h = site.howIWork;
  return (
    <section className={`${s.section} screen on-dark spec`} aria-labelledby="how-title">
      <Label n="02" title={h.label} tone="dark" as="h2" id="how-title" />
      <div className={s.grid}>
        <ConsoleMockup />
        <div className={s.copy}>
          <span className={s.mark} aria-hidden="true">
            “
          </span>
          <blockquote className={`${s.quote} reveal-mask`}>
            <p>{h.quote}</p>
          </blockquote>
          <p className={s.support}>{h.support}</p>
        </div>
      </div>
    </section>
  );
}
