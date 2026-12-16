import Link from "next/link";
import { site } from "@/content/site";
import { Label } from "./Label";
import { FaqList } from "./FaqList";
import s from "./Faq.module.css";
import { accent } from "./Accent";

/** Home FAQ: the first few creator questions and a link to /faq for the rest. */
export function Faq() {
  const f = site.faq;
  const items = f.groups.flatMap((g) => g.items);
  return (
    <section id="faq" className={`${s.section} screen spec`} aria-labelledby="faq-title">
      <div className={s.head}>
        <Label title={f.label} />
        <h2 id="faq-title" className={`${s.heading} reveal-mask`}>
          {accent(f.heading)}
        </h2>
      </div>
      <div className={s.more}>
        <FaqList items={items.slice(0, f.homeCount)} />
        {items.length > f.homeCount && (
          <Link href="/faq" className={s.all}>
            {f.allLink} <span className={s.allCount}>({items.length})</span> <span aria-hidden="true">→</span>
          </Link>
        )}
      </div>
    </section>
  );
}
