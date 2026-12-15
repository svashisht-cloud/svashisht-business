import { existsSync } from "node:fs";
import path from "node:path";
import Image from "next/image";
import { linkProps, links, site } from "@/content/site";
import { Label } from "./Label";
import { Placeholder } from "./Placeholder";
import s from "./Team.module.css";

/** Section 04, "Who you'll work with": the founder, with the LOCKED quote. */
export function Team() {
  const t = site.team;
  // The photo is added by hand; until it exists, show the visible placeholder.
  const hasPhoto = existsSync(path.join(process.cwd(), "public", t.photo.src));
  return (
    <section id="team" className={`${s.section} screen on-dark spec`} aria-labelledby="team-title">
      <Label n="04" title={t.label} tone="dark" as="h2" id="team-title" />
      <div className={s.grid}>
        <div className={s.photo}>
          {hasPhoto ? (
            <Image src={t.photo.src} alt={t.photo.alt} width={640} height={640} sizes="(max-width: 900px) 80vw, 420px" className={s.img} />
          ) : (
            <Placeholder prompt={`Add a square photo at public${t.photo.src}.`} />
          )}
        </div>
        <div className={s.copy}>
          <span className={s.mark} aria-hidden="true">
            “
          </span>
          <blockquote className={`${s.quote} reveal-mask`}>
            <p>{t.quote}</p>
          </blockquote>
          <div className={s.person}>
            <p className={s.name}>
              {t.name}, <span className={s.role}>{t.role}</span>
            </p>
            <a {...linkProps(links.linkedin)} className={s.linkedin}>
              LinkedIn <span aria-hidden="true">↗</span>
            </a>
          </div>
          <p className={s.bio}>{t.bio}</p>
        </div>
      </div>
    </section>
  );
}
