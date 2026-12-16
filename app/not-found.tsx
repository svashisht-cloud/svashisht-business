import type { Metadata } from "next";
import Link from "next/link";
import { linkProps, links, site } from "@/content/site";
import { accent } from "@/components/Accent";
import { Footer } from "@/components/Footer";
import { Label } from "@/components/Label";
import hero from "@/components/Hero.module.css";
import s from "./not-found.module.css";

export const metadata: Metadata = { title: `Page not found · ${site.name}` };

/** 404: says what happened and offers the two useful ways on. */
export default function NotFound() {
  const n = site.notFound;
  return (
    <div className="frame">
      <main>
        <section className={`${s.panel} screen spec`} aria-labelledby="nf-title">
          <Label title={n.label} />
          <h1 id="nf-title" className={s.title}>
            {accent(n.heading)}
          </h1>
          <p className={s.text}>{n.text}</p>
          <div className={hero.ctas}>
            <Link href="/" className={hero.primary}>
              {n.home} <span aria-hidden="true">→</span>
            </Link>
            <a {...linkProps(links.booking)} className={hero.secondary}>
              {site.hero.cta} <span aria-hidden="true">↗</span>
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
