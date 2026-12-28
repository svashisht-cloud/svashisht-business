import type { Metadata } from "next";
import Link from "next/link";
import { guidePath, guides, guidesIndex as g } from "@/content/guides";
import { site } from "@/content/site";
import { accent, plain } from "@/components/Accent";
import { Footer } from "@/components/Footer";
import { JsonLd, breadcrumbLd } from "@/components/JsonLd";
import { Label } from "@/components/Label";
import cs from "../work/[slug]/page.module.css";
import s from "./guides.module.css";

export const metadata: Metadata = {
  title: g.seo.title,
  description: g.seo.description,
  alternates: { canonical: g.path },
  openGraph: { type: "website", url: g.path, title: g.seo.title, description: g.seo.description, siteName: site.name },
  twitter: { card: "summary_large_image", title: g.seo.title, description: g.seo.description },
};

/** Every guide, newest first (copy in content/guides.ts). */
export default function GuidesPage() {
  const list = [...guides].sort((a, b) => b.published.localeCompare(a.published));
  return (
    <div className="frame">
      <JsonLd data={breadcrumbLd([{ name: plain(g.title), path: g.path }])} />
      <main>
        <header className={`${cs.panel} ${cs.head} spec`}>
          <nav aria-label="Breadcrumb" className={cs.barLinks}>
            <Link href="/">← Back to home</Link>
          </nav>
          <div className={`${cs.headBody} reveal`}>
            <Label title={g.eyebrow} warm />
            <h1 className={cs.title}>{accent(g.title)}</h1>
            <p className={cs.line}>{g.intro}</p>
          </div>
        </header>

        <section className={`${cs.panel} spec`} aria-label={g.label}>
          <ul className={s.list}>
            {list.map((guide) => (
              <li key={guide.slug}>
                <Link href={guidePath(guide.slug)} className={s.item}>
                  <span className={s.itemFor}>{guide.eyebrow}</span>
                  <h2>{guide.title}</h2>
                  <p>{guide.seo.description}</p>
                  <span className={s.itemGo}>
                    {g.readLink} <span aria-hidden="true">→</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </main>
      <Footer />
    </div>
  );
}
