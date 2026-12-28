import type { Metadata } from "next";
import Link from "next/link";
import { creatorPages, creatorPath } from "@/content/creatorPages";
import { seoPage as p } from "@/content/seoPage";
import { site } from "@/content/site";
import { FaqList } from "@/components/FaqList";
import { Footer } from "@/components/Footer";
import { GetFoundTiers } from "@/components/GetFoundTiers";
import { JsonLd, breadcrumbLd, faqLd, serviceLd } from "@/components/JsonLd";
import { Label } from "@/components/Label";
import cs from "../../work/[slug]/page.module.css";
import sv from "../../services/[slug]/page.module.css";
import s from "../[slug]/page.module.css";

const SERVICE = "/services/websites";

export const metadata: Metadata = {
  title: p.seo.title,
  description: p.seo.description,
  alternates: { canonical: p.path },
  openGraph: { type: "website", url: p.path, title: p.seo.title, description: p.seo.description, siteName: site.name },
  twitter: { card: "summary_large_image", title: p.seo.title, description: p.seo.description },
};

/** SEO and AI search for creators: the Get found offer as its own page (copy in content/seoPage.ts). */
export default function SeoPage() {
  return (
    <div className="frame">
      <JsonLd data={serviceLd({ name: p.title, description: p.seo.description, path: p.path })} />
      <JsonLd data={faqLd(p.faq)} />
      <JsonLd
        data={breadcrumbLd([
          { name: "Websites", path: SERVICE },
          { name: p.short, path: p.path },
        ])}
      />
      <main>
        <header className={`${cs.panel} ${cs.head} spec`}>
          <nav aria-label="Breadcrumb" className={cs.barLinks}>
            <Link href={SERVICE}>← All websites</Link>
          </nav>
          <div className={`${cs.headBody} reveal`}>
            <Label title={p.eyebrow} warm />
            <h1 className={cs.title}>{p.title}</h1>
            <p className={cs.line}>{p.line}</p>
          </div>
        </header>

        <article className={`${cs.panel} ${cs.body} spec`}>
          <Row title={p.explain.title}>
            <ul className={s.include}>
              {p.explain.items.map((d) => (
                <li key={d.title}>
                  <h3>{d.title}</h3>
                  <p>{d.text}</p>
                </li>
              ))}
            </ul>
          </Row>
          <Row title={p.layersTitle}>
            <GetFoundTiers intro={false} />
          </Row>
          <Row title={p.byTypeTitle}>
            <ul className={s.include}>
              {creatorPages.map((c) => (
                <li key={c.slug}>
                  <h3>{c.foundTitle.split(":")[0]}</h3>
                  <p>{c.found.map((f) => f.title).join(" · ")}</p>
                  <Link href={creatorPath(c.slug)} className={sv.caseLink}>
                    {c.label} <span aria-hidden="true">→</span>
                  </Link>
                </li>
              ))}
            </ul>
          </Row>
          <Row title={p.honestTitle}>
            {p.honest.map((t) => (
              <p key={t}>{t}</p>
            ))}
          </Row>
          <Row title={p.work.title}>
            <p>{p.work.text}</p>
            <Link href={`/work/${p.work.slug}`} className={sv.caseLink}>
              {p.work.linkLabel} <span aria-hidden="true">→</span>
            </Link>
          </Row>
          <Row title="Questions">
            <FaqList items={p.faq} />
            <Link href="/faq" className={sv.caseLink}>
              {site.faq.allLink} <span aria-hidden="true">→</span>
            </Link>
          </Row>
        </article>
      </main>
      <Footer />
    </div>
  );
}

function Row({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className={cs.row}>
      <h2 className={cs.rowTitle}>{title}</h2>
      <div className={`${cs.rowBody} reveal`}>{children}</div>
    </section>
  );
}
