import { site } from "@/content/site";
import { Label } from "./Label";
import { FaqTabs } from "./FaqTabs";
import s from "./Faq.module.css";
import { accent } from "./Accent";

export function Faq() {
  const f = site.faq;
  return (
    <section id="faq" className={`${s.section} screen spec`} aria-labelledby="faq-title">
      <div className={s.head}>
        <Label n="06" title={f.label} />
        <h2 id="faq-title" className={`${s.heading} reveal-mask`}>
          {accent(f.heading)}
        </h2>
      </div>
      <FaqTabs />
    </section>
  );
}
