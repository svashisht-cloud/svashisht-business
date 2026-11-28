import Image from "next/image";
import { site } from "@/content/site";
import { Label } from "./Label";
import s from "./About.module.css";

export function About() {
  const a = site.about;
  return (
    <section id="about" className={`${s.section} screen spec`} aria-labelledby="about-title">
      {a.photo ? (
        <Image src={a.photo.src} alt={a.photo.alt} width={520} height={640} className={s.photo} />
      ) : (
        // PENDING (decision 5): placeholder slot from the design.
        <div className={`${s.photo} ${s.placeholder}`} aria-hidden="true">
          Your photo
        </div>
      )}
      <div className={s.copy}>
        <Label n="07" title={a.label} />
        <h2 id="about-title" className={`${s.heading} reveal-mask`}>
          {a.heading}
        </h2>
        {a.paragraphs.map((p) => (
          <p key={p} className={s.body}>
            {p}
          </p>
        ))}
      </div>
    </section>
  );
}
