import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getGuide, guidePath, guides, guidesIndex } from "@/content/guides";
import { site } from "@/content/site";
import { FaqList } from "@/components/FaqList";
import { Footer } from "@/components/Footer";
import { JsonLd, articleLd, breadcrumbLd, faqLd } from "@/components/JsonLd";
import { Label } from "@/components/Label";
import cs from "../../work/[slug]/page.module.css";
import sv from "../../services/[slug]/page.module.css";
import s from "../guides.module.css";

export const dynamicParams = false;

export function generateStaticParams() {
  return guides.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) return {};
  const { title, description } = guide.seo;
  const path = guidePath(slug);
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "article",
      url: path,
      title,
      description,
      siteName: site.name,
      publishedTime: guide.published,
      modifiedTime: guide.updated,
    },
    twitter: { card: "summary_large_image", title, description },
  };
}

const dateFmt = new Intl.DateTimeFormat("en", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });
const fmt = (iso: string) => dateFmt.format(new Date(`${iso}T00:00:00Z`));

/** One guide: the short answer first, then the details (copy in content/guides.ts). */
export default async function GuidePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) notFound();
  const path = guidePath(slug);

  return (
    <div className="frame">
      <JsonLd
        data={articleLd({
          title: guide.title,
          description: guide.seo.description,
          path,
          published: guide.published,
          updated: guide.updated,
        })}
      />
      <JsonLd data={faqLd(guide.faq)} />
      <JsonLd
        data={breadcrumbLd([
          { name: guidesIndex.label, path: guidesIndex.path },
          { name: guide.title, path },
        ])}
      />
      <main>
        <header className={`${cs.panel} ${cs.head} spec`}>
          <nav aria-label="Breadcrumb" className={cs.barLinks}>
            <Link href={guidesIndex.path}>← All guides</Link>
          </nav>
          <div className={`${cs.headBody} reveal`}>
            <Label title={guide.eyebrow} warm />
            <h1 className={cs.title}>{guide.title}</h1>
            <p className={s.dates}>
              By {site.name} ·{" "}
              {guide.updated !== guide.published ? (
                <>
                  Updated <time dateTime={guide.updated}>{fmt(guide.updated)}</time>
                </>
              ) : (
                <time dateTime={guide.published}>{fmt(guide.published)}</time>
              )}
            </p>
          </div>
        </header>

        <article className={`${cs.panel} spec`}>
          <div className={s.article}>
            <section className={s.answer} aria-labelledby="short-answer">
              <h2 id="short-answer">The short answer</h2>
              <p>{guide.answer}</p>
            </section>

            {guide.sections.map((sec) => (
              <section key={sec.heading} className={s.section}>
                <h2>{sec.heading}</h2>
                {sec.paragraphs.map((t) => (
                  <p key={t}>{t}</p>
                ))}
                {sec.list && (
                  <ul className={s.points}>
                    {sec.list.map((it) => (
                      <li key={it.title}>
                        <h3>{it.title}</h3>
                        <p>{it.text}</p>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}

            <section className={s.section}>
              <h2>Questions</h2>
              <FaqList items={guide.faq} />
            </section>

            <section className={s.section}>
              <h2>Read next</h2>
              <div className={s.related}>
                {guide.related.map((r) => (
                  <Link key={r.href} href={r.href} className={sv.caseLink}>
                    {r.label} <span aria-hidden="true">→</span>
                  </Link>
                ))}
              </div>
            </section>
          </div>
        </article>
      </main>
      <Footer />
    </div>
  );
}
