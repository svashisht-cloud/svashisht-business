import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { caseStudies, getCaseStudy } from "@/content/caseStudies";
import { bookingHref, linkProps, site } from "@/content/site";
import { Footer } from "@/components/Footer";
import { Label } from "@/components/Label";
import { ThemeToggle } from "@/components/ThemeToggle";
import { Placeholder } from "@/components/Placeholder";
import { diagrams, type DiagramKey } from "@/components/work/diagrams";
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
  const Diagram = diagrams[item.diagram as DiagramKey];
  const c = site.contact;

  return (
    <div className="frame">
      <main>
        <header className={`${s.panel} ${s.head} spec`}>
          <div className={s.bar}>
            <Link href="/" className={s.brand}>
              <span className={s.mark} aria-hidden="true">
                SV
              </span>
              {site.name}
            </Link>
            <nav aria-label="Case study" className={s.barLinks}>
              <Link href="/#work">← All work</Link>
              <ThemeToggle />
              <a {...linkProps(bookingHref())} className={s.barCta}>
                {site.hero.cta} <span className={s.cursor} aria-hidden="true" /> <span aria-hidden="true">↗</span>
              </a>
            </nav>
          </div>
          <div className={`${s.headBody} reveal`}>
            <Label n={pad(index + 1)} title={`Case study · ${item.tag}`} />
            <h1 className={s.title}>{item.title}</h1>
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
              </dd>
            </div>
          </dl>
        </header>

        <section className={s.diagram} aria-label="Diagram">
          <Diagram tag={item.tag} fig={cs.fig} />
        </section>

        <article className={`${s.panel} ${s.body} spec`}>
          <Row n="01" title="The problem">
            {cs.problem ? cs.problem.map((p) => <p key={p}>{p}</p>) : <Placeholder prompt={cs.prompts.problem} />}
          </Row>
          <Row n="02" title="What I built">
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
          <Row n="03" title="How it works">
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
          <Row n="04" title="Outcome">
            {cs.outcome ? (
              <ul className={s.outcome}>
                {cs.outcome.map((o) => (
                  <li key={o}>{o}</li>
                ))}
              </ul>
            ) : (
              <Placeholder prompt={cs.prompts.outcome} />
            )}
          </Row>
        </article>

        <section className={`${s.cta} on-dark spec`} aria-labelledby="cta-title">
          <h2 id="cta-title" className={`${s.ctaTitle} reveal`}>
            {c.heading}
          </h2>
          <a {...linkProps(bookingHref())} className={s.ctaButton}>
            {site.hero.cta} <span aria-hidden="true">↗</span>
          </a>
        </section>

        <Link href={`/work/${next.slug}`} className={`${s.panel} ${s.next} spec`}>
          <span className={s.nextLabel}>Next case study →</span>
          <span className={s.nextTitle}>{nextItem.title}</span>
        </Link>
      </main>
      <Footer />
    </div>
  );
}

function Row({ n, title, children }: { n: string; title: string; children: React.ReactNode }) {
  return (
    <section className={s.row}>
      <h2 className={s.rowTitle}>
        <span className={s.rowN}>{n} —</span> {title}
      </h2>
      <div className={`${s.rowBody} reveal`}>{children}</div>
    </section>
  );
}
