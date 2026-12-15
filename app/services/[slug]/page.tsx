import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { site } from "@/content/site";
import { getServicePage, servicePages } from "@/content/servicePages";
import { Footer } from "@/components/Footer";
import { Label } from "@/components/Label";
import { AiAssistantMock, AiDashboardMock } from "@/components/services/AiAppMocks";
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
  const title = `${item.title} · Services · ${site.name}`;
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
  const next = site.services.items[(index + 1) % site.services.items.length];
  const steps = site.process.steps;
  const works = site.work.items;
  // Websites shows a live site; AI shows mockups of the apps.
  const Preview = "preview" in item ? diagrams[item.preview as DiagramKey] : undefined;

  return (
    <div className="frame">
      <main>
        <header className={`${cs.panel} ${cs.head} spec`}>
          <nav aria-label="Breadcrumb" className={cs.barLinks}>
            <Link href="/#services">← All services</Link>
            <Link href={`/services/${next.slug}`} className={cs.nextLink}>
              Next: {next.label} <span aria-hidden="true">→</span>
            </Link>
          </nav>
          <div className={`${cs.headBody} reveal`}>
            <Label n={pad2(index + 1)} title={`Service · ${item.label}`} />
            <h1 className={cs.title}>{item.title}</h1>
            <p className={cs.line}>{item.desc}</p>
          </div>
        </header>

        {Preview && (
          <section className={s.preview} aria-label="Example site">
            <Preview tag={item.label} />
          </section>
        )}

        {"mockups" in item && (
          <section className={s.mockups} aria-label="What the software looks like">
            <div className={s.mockGrid}>
              <AiDashboardMock />
              <AiAssistantMock />
            </div>
            <p className={s.mockNote}>Illustrative · made-up data</p>
          </section>
        )}

        <article className={`${cs.panel} ${cs.body} spec`}>
          <Row n="01" title={site.services.deliverLabel}>
            <ol className={s.deliver}>
              {item.bullets.map((b, i) => (
                <li key={b}>
                  <span className={s.n}>{`${String(i + 1).padStart(3, "0")}.`}</span>
                  <span>{b}</span>
                </li>
              ))}
            </ol>
          </Row>
          <Row n="02" title="Where it helps">
            <ul className={s.helps}>
              {page.helps.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
          </Row>
          <Row n="03" title="Relevant work">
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
          <Row n="04" title="How we'll work">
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
          <Row n="05" title="Tools">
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

function Row({ n, title, children }: { n: string; title: string; children: React.ReactNode }) {
  return (
    <section className={cs.row}>
      <h2 className={cs.rowTitle}>
        <span className={cs.rowN}>{n} —</span> {title}
      </h2>
      <div className={`${cs.rowBody} reveal`}>{children}</div>
    </section>
  );
}
