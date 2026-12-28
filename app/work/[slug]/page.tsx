import type { Metadata } from "next";
import Link from "next/link";
import { ViewTransition } from "react";
import { notFound } from "next/navigation";
import { caseStudies, getCaseStudy } from "@/content/caseStudies";
import { creatorPages, creatorPath } from "@/content/creatorPages";
import { site } from "@/content/site";
import { Footer } from "@/components/Footer";
import { JsonLd, breadcrumbLd } from "@/components/JsonLd";
import { Label } from "@/components/Label";
import { Placeholder } from "@/components/Placeholder";
import { diagrams, type DiagramKey } from "@/components/work/diagrams";
import sv from "../../services/[slug]/page.module.css";
import s from "./page.module.css";

export const dynamicParams = false;

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

function workItem(slug: string) {
  return site.work.items.find((w) => w.slug === slug);
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const item = workItem(slug);
  if (!item) return {};
  const title = `${item.title} · Case study · ${site.name}`;
  return {
    title,
    description: item.line,
    alternates: { canonical: `/work/${slug}` },
    openGraph: { type: "article", url: `/work/${slug}`, title, description: item.line, siteName: site.name },
    twitter: { card: "summary_large_image", title, description: item.line },
  };
}

const pad = (n: number) => String(n).padStart(2, "0");

export default async function CaseStudyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const cs = getCaseStudy(slug);
  const item = workItem(slug);
  if (!cs || !item) notFound();

  const index = caseStudies.findIndex((c) => c.slug === slug);
  const next = caseStudies[(index + 1) % caseStudies.length];
  const nextItem = workItem(next.slug)!;
  // The landing page for this kind of creator, if this project is its example.
  const madeFor = creatorPages.find((p) => p.work?.slug === slug);
  const Diagram = diagrams[item.diagram as DiagramKey];

  return (
    <div className="frame">
      <JsonLd data={breadcrumbLd([{ name: item.short, path: `/work/${slug}` }])} />
      <main>
        <header className={`${s.panel} ${s.head} spec`}>
          <nav aria-label="Breadcrumb" className={s.barLinks}>
            <Link href="/#work">← All work</Link>
            <Link href={`/work/${next.slug}`} className={s.nextLink}>
              Next: {nextItem.short} <span aria-hidden="true">→</span>
            </Link>
          </nav>
          <div className={`${s.headBody} reveal`}>
            <Label title={`Case study · ${item.tag}`} />
            <ViewTransition name={`work-title-${slug}`} share="morph" default="none">
              <h1 className={s.title}>{item.title}</h1>
            </ViewTransition>
            <p className={s.line}>{item.line}</p>
          </div>
          <dl className={s.meta}>
            <div>
              <dt>Role</dt>
              <dd>{cs.role ?? <Placeholder prompt={cs.prompts.role} />}</dd>
            </div>
            <div>
              <dt>Stack</dt>
              <dd>
                {cs.stack ? (
                  <ul className={s.chips}>
                    {cs.stack.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                ) : (
                  <Placeholder prompt={cs.prompts.stack} />
                )}
              </dd>
            </div>
            <div>
              <dt>Status</dt>
              <dd>
                <span className={s.status}>● {cs.status}</span>
                {cs.url && (
                  <a href={cs.url} target="_blank" rel="noopener noreferrer" className={s.liveLink}>
                    {new URL(cs.url).hostname} <span aria-hidden="true">↗</span>
                  </a>
                )}
              </dd>
            </div>
          </dl>
        </header>

        <section className={s.diagram} aria-label="Diagram">
          <ViewTransition name={`work-visual-${slug}`} share="morph" default="none">
            <div>
              <Diagram tag={item.tag} fig={cs.fig} />
            </div>
          </ViewTransition>
        </section>

        <article className={`${s.panel} ${s.body} spec`}>
          <Row title="The problem">
            {cs.problem ? cs.problem.map((p) => <p key={p}>{p}</p>) : <Placeholder prompt={cs.prompts.problem} />}
          </Row>
          <Row title="What we built">
            {cs.built ? (
              <ul className={s.blocks}>
                {cs.built.map((b) => (
                  <li key={b.title}>
                    <h3>{b.title}</h3>
                    <p>{b.text}</p>
                  </li>
                ))}
              </ul>
            ) : (
              <Placeholder prompt={cs.prompts.built} />
            )}
          </Row>
          <Row title="How it works">
            {cs.how ? (
              <ol className={s.steps}>
                {cs.how.map((b, i) => (
                  <li key={b.title}>
                    <span className={s.stepN}>{pad(i + 1)}</span>
                    <div>
                      <h3>{b.title}</h3>
                      <p>{b.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            ) : (
              <Placeholder prompt={cs.prompts.how} />
            )}
          </Row>
          <Row title="Outcome">
            {cs.outcome ? (
              <ul className={s.outcome}>
                {cs.outcome.map((o) => (
                  <li key={o}>{o}</li>
                ))}
              </ul>
            ) : (
              <Placeholder prompt={cs.prompts.outcome} />
            )}
            {madeFor && (
              <Link href={creatorPath(madeFor.slug)} className={sv.caseLink}>
                {madeFor.label} <span aria-hidden="true">→</span>
              </Link>
            )}
          </Row>
        </article>

      </main>
      <Footer />
    </div>
  );
}

function Row({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className={s.row}>
      <h2 className={s.rowTitle}> {title}
      </h2>
      <div className={`${s.rowBody} reveal`}>{children}</div>
    </section>
  );
}
