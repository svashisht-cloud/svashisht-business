import type { Metadata } from "next";
import Link from "next/link";
import { bookingHref, linkProps, site } from "@/content/site";
import { accent, plain } from "@/components/Accent";
import { FaqList } from "@/components/FaqList";
import { Footer } from "@/components/Footer";
import { Label } from "@/components/Label";
import cs from "../work/[slug]/page.module.css";
import fs from "@/components/Faq.module.css";
import s from "./page.module.css";

const f = site.faq;
const title = `${plain(f.page.title)} · FAQ · ${site.name}`;

export const metadata: Metadata = {
  title,
  description: f.page.intro,
  alternates: { canonical: "/faq" },
  openGraph: { type: "website", url: "/faq", title, description: f.page.intro, siteName: site.name },
  twitter: { card: "summary_large_image", title, description: f.page.intro },
};

/** Every FAQ, grouped by audience (the home page shows the first few per tab). */
export default function FaqPage() {
  return (
    <div className="frame">
      <main>
        <header className={`${cs.panel} ${cs.head} spec`}>
          <nav aria-label="Breadcrumb" className={cs.barLinks}>
            <Link href="/#faq">{f.page.back}</Link>
          </nav>
          <div className={`${cs.headBody} reveal`}>
            <Label n="06" title={f.label} />
            <h1 className={cs.title}>{accent(f.page.title)}</h1>
            <p className={cs.line}>{f.page.intro}</p>
            <nav aria-label="Jump to" className={s.jump}>
              {f.groups.map((g) => (
                <a key={g.id} href={`#${g.id}`} data-warm={"warm" in g && g.warm ? "" : undefined}>
                  {g.title} <span>({g.items.length})</span>
                </a>
              ))}
            </nav>
          </div>
        </header>

        {f.groups.map((g) => (
          <section key={g.id} id={g.id} className={`${cs.panel} ${s.group} spec`} aria-labelledby={`${g.id}-title`}>
            <h2 id={`${g.id}-title`} className={`${fs.groupTitle} ${"warm" in g && g.warm ? fs.warm : ""}`}>
              {g.title}
            </h2>
            <FaqList items={g.items} />
          </section>
        ))}

        <section className={`${cs.cta} on-dark spec`} aria-labelledby="cta-title">
          <h2 id="cta-title" className={`${cs.ctaTitle} reveal`}>
            {accent(f.page.askTitle)}
          </h2>
          <a {...linkProps(bookingHref())} className={cs.ctaButton}>
            {site.hero.cta} <span aria-hidden="true">↗</span>
          </a>
        </section>
      </main>
      <Footer />
    </div>
  );
}
