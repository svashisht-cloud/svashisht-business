import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { creatorPages, creatorPath, getCreatorPage } from "@/content/creatorPages";
import { type Guide, guidePath, guides } from "@/content/guides";
import { seoPage } from "@/content/seoPage";
import { site } from "@/content/site";
import { CreatorSiteMock } from "@/components/explorer/CreatorSiteMock";
import { FaqList } from "@/components/FaqList";
import { Footer } from "@/components/Footer";
import { JsonLd, breadcrumbLd, faqLd, serviceLd } from "@/components/JsonLd";
import { Label } from "@/components/Label";
import cs from "../../work/[slug]/page.module.css";
import sv from "../../services/[slug]/page.module.css";
import s from "./page.module.css";

const SERVICE = "/services/websites";

export const dynamicParams = false;

export function generateStaticParams() {
  return creatorPages.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const page = getCreatorPage(slug);
  if (!page) return {};
  const { title, description } = page.seo;
  const path = creatorPath(slug);
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { type: "website", url: path, title, description, siteName: site.name },
    twitter: { card: "summary_large_image", title, description },
  };
}

/** Landing page for one kind of creator (copy in content/creatorPages.ts). */
export default async function CreatorPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = getCreatorPage(slug);
  if (!page) notFound();
  const path = creatorPath(slug);
  const c = page.compare;

  return (
    <div className="frame">
      <JsonLd data={serviceLd({ name: page.title, description: page.seo.description, path })} />
      <JsonLd data={faqLd(page.faq)} />
      <JsonLd
        data={breadcrumbLd([
          { name: "Websites", path: SERVICE },
          { name: page.short, path },
        ])}
      />
      <main>
        <header className={`${cs.panel} ${cs.head} spec`}>
          <nav aria-label="Breadcrumb" className={cs.barLinks}>
            <Link href={SERVICE}>← All websites</Link>
          </nav>
          <div className={`${cs.headBody} reveal`}>
            <Label title="For creators" warm />
            <h1 className={cs.title}>{page.title}</h1>
            <p className={cs.line}>{page.line}</p>
          </div>
        </header>

        <section className={`${s.stage} on-dark`} aria-label="Example design">
          <div className={s.mocks}>
            <CreatorSiteMock type={page.type} style="minimal" />
            <div className={s.phone}>
              <CreatorSiteMock type={page.type} style="minimal" device="mobile" />
            </div>
          </div>
          <p className={s.note}>{site.styleExplorer.note}</p>
        </section>

        <article className={`${cs.panel} ${cs.body} spec`}>
          <Row title="What it does for you">
            <ul className={cs.blocks}>
              {page.does.map((d) => (
                <li key={d.title}>
                  <h3>{d.title}</h3>
                  <p>{d.text}</p>
                </li>
              ))}
            </ul>
          </Row>
          <Row title={page.includeTitle}>
            <ul className={s.include}>
              {page.include.map((d) => (
                <li key={d.title}>
                  <h3>{d.title}</h3>
                  <p>{d.text}</p>
                </li>
              ))}
            </ul>
            <GuideLinks path={path} topic="include" />
          </Row>
          <Row title={page.foundTitle}>
            <ul className={s.include}>
              {page.found.map((d) => (
                <li key={d.title}>
                  <h3>{d.title}</h3>
                  <p>{d.text}</p>
                </li>
              ))}
            </ul>
            <Link href={seoPage.path} className={sv.caseLink}>
              {seoPage.label} <span aria-hidden="true">→</span>
            </Link>
            <GuideLinks path={path} topic="found" />
          </Row>
          <Row title={c.title}>
            <table className={s.compare}>
              <thead>
                <tr>
                  <td />
                  <th scope="col">{site.compare.us}</th>
                  <th scope="col">{c.them}</th>
                </tr>
              </thead>
              <tbody>
                {c.rows.map((r) => (
                  <tr key={r.label}>
                    <th scope="row">{r.label}</th>
                    <td data-col={site.compare.us}>{r.us}</td>
                    <td data-col={c.them}>{r.them}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p>{c.note}</p>
            <GuideLinks path={path} topic="compare" />
          </Row>
          {page.work && (
            <Row title="Real work">
              <p>{page.work.text}</p>
              <Link href={`/work/${page.work.slug}`} className={sv.caseLink}>
                {page.work.linkLabel} <span aria-hidden="true">→</span>
              </Link>
            </Row>
          )}
          <Row title="Cost and timeline">
            {page.cost.map((p) => (
              <p key={p}>{p}</p>
            ))}
            <GuideLinks path={path} topic="cost" />
          </Row>
          <Row title="Questions">
            <FaqList items={page.faq} />
            <Link href="/faq" className={sv.caseLink}>
              {site.faq.allLink} <span aria-hidden="true">→</span>
            </Link>
          </Row>
          <Row title="Also made for">
            <ul className={s.links}>
              {creatorPages
                .filter((p) => p.slug !== slug)
                .map((p) => (
                  <li key={p.slug}>
                    <Link href={creatorPath(p.slug)} className={sv.caseLink}>
                      {p.label} <span aria-hidden="true">→</span>
                    </Link>
                  </li>
                ))}
            </ul>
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

/** Links to the guides that list this page in `related`, in the row that matches their topic. */
function GuideLinks({ path, topic }: { path: string; topic: Guide["topic"] }) {
  return guides
    .filter((g) => g.topic === topic && g.related.some((r) => r.href === path))
    .map((g) => (
      <Link key={g.slug} href={guidePath(g.slug)} className={sv.caseLink}>
        Guide: {g.title} <span aria-hidden="true">→</span>
      </Link>
    ));
}
