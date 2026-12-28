import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { site } from "@/content/site";
import { creatorPages, creatorPath } from "@/content/creatorPages";
import { seoPage } from "@/content/seoPage";
import { getServicePage, servicePages } from "@/content/servicePages";
import { Footer } from "@/components/Footer";
import { GetFoundTiers } from "@/components/GetFoundTiers";
import { JsonLd, breadcrumbLd, serviceLd } from "@/components/JsonLd";
import { Label } from "@/components/Label";
import { diagrams, type DiagramKey } from "@/components/work/diagrams";
import cs from "../../work/[slug]/page.module.css";
import s from "./page.module.css";

export const dynamicParams = false;

export function generateStaticParams() {
  return servicePages.map((p) => ({ slug: p.slug }));
}

function service(slug: string) {
  return site.services.items.find((i) => i.slug === slug);
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const item = service(slug);
  if (!item) return {};
  const title = item.seoTitle;
  return {
    title,
    description: item.desc,
    alternates: { canonical: `/services/${slug}` },
    openGraph: { type: "website", url: `/services/${slug}`, title, description: item.desc, siteName: site.name },
    twitter: { card: "summary_large_image", title, description: item.desc },
  };
}

const pad2 = (n: number) => String(n).padStart(2, "0");

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = service(slug);
  const page = getServicePage(slug);
  if (!item || !page) notFound();

  const index = site.services.items.findIndex((i) => i.slug === slug);
  const next = site.services.items.length > 1 ? site.services.items[(index + 1) % site.services.items.length] : undefined;
  const steps = site.process.steps;
  const works = site.work.items;
  // Shows a live site we built.
  const Preview = diagrams[item.preview as DiagramKey];

  return (
    <div className="frame">
      <JsonLd data={serviceLd({ name: item.title, description: item.desc, path: `/services/${slug}` })} />
      <JsonLd data={breadcrumbLd([{ name: item.label, path: `/services/${slug}` }])} />
      <main>
        <header className={`${cs.panel} ${cs.head} spec`}>
          <nav aria-label="Breadcrumb" className={cs.barLinks}>
            <Link href="/#services">← Back to home</Link>
            {next && (
              <Link href={`/services/${next.slug}`} className={cs.nextLink}>
                Next: {next.label} <span aria-hidden="true">→</span>
              </Link>
            )}
          </nav>
          <div className={`${cs.headBody} reveal`}>
            <Label title={`Service · ${item.label}`} />
            <h1 className={cs.title}>{item.title}</h1>
            <p className={cs.line}>{item.desc}</p>
          </div>
        </header>

        <section className={s.preview} aria-label="Example site">
          <Preview tag={item.label} />
        </section>

        <article className={`${cs.panel} ${cs.body} spec`}>
          <Row title={site.services.deliverLabel}>
            <ol className={s.deliver}>
              {item.bullets.map((b) => (
                <li key={b}>
                  <span className={s.tick} aria-hidden="true">✓</span>
                  <span>{b}</span>
                </li>
              ))}
            </ol>
          </Row>
          <Row title={site.getFound.title} id="get-found">
            <GetFoundTiers />
            <Link href={seoPage.path} className={s.caseLink}>
              {seoPage.label} <span aria-hidden="true">→</span>
            </Link>
          </Row>
          <Row title="Made for">
            <ul>
              {creatorPages.map((p) => (
                <li key={p.slug}>
                  <Link href={creatorPath(p.slug)} className={s.caseLink}>
                    {p.label} <span aria-hidden="true">→</span>
                  </Link>
                </li>
              ))}
            </ul>
          </Row>
          <Row title="Where it helps">
            <ul className={s.helps}>
              {page.helps.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
          </Row>
          <Row title="Relevant work">
            <ul className={s.experience}>
              {page.experience.map((e) => {
                const w = e.caseSlug ? works.find((x) => x.slug === e.caseSlug) : undefined;
                return (
                  <li key={e.text}>
                    <p>{e.text}</p>
                    {w && (
                      <Link href={`/work/${w.slug}`} className={s.caseLink}>
                        Case study: {w.title} <span aria-hidden="true">→</span>
                      </Link>
                    )}
                    {e.href && (
                      <Link href={e.href} className={s.caseLink}>
                        {e.linkLabel} <span aria-hidden="true">→</span>
                      </Link>
                    )}
                  </li>
                );
              })}
            </ul>
          </Row>
          <Row title="How we'll work">
            <ol className={s.steps}>
              {steps.map((st, i) => (
                <li key={st.title}>
                  <span className={s.n}>{pad2(i + 1)}</span>
                  <div>
                    <h3>{st.title}</h3>
                    <p>{st.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </Row>
          <Row title="Tools">
            <ul className={cs.chips}>
              {page.tools.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </Row>
        </article>

      </main>
      <Footer />
    </div>
  );
}

function Row({ title, id, children }: { title: string; id?: string; children: React.ReactNode }) {
  return (
    <section className={id ? `${cs.row} ${s.anchor}` : cs.row} id={id}>
      <h2 className={cs.rowTitle}>{title}</h2>
      <div className={`${cs.rowBody} reveal`}>{children}</div>
    </section>
  );
}
