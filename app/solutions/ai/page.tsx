import type { Metadata } from "next";
import Link from "next/link";
import { ai } from "@/content/ai";
import { linkProps, links, site } from "@/content/site";
import { accent } from "@/components/Accent";
import { Contact } from "@/components/Contact";
import { FaqList } from "@/components/FaqList";
import { Footer } from "@/components/Footer";
import { HeroProof, HeroShell } from "@/components/HeroShell";
import { JsonLd, breadcrumbLd, faqLd, serviceLd } from "@/components/JsonLd";
import { Label } from "@/components/Label";
import { LiveDemo } from "@/components/demo/LiveDemo";
import { AiAssistantMock, AiDashboardMock } from "@/components/services/AiAppMocks";
import hero from "@/components/Hero.module.css";
import faq from "@/components/Faq.module.css";
import cs from "../../work/[slug]/page.module.css";
import sv from "../../services/[slug]/page.module.css";

export const metadata: Metadata = {
  title: ai.seo.title,
  description: ai.seo.description,
  alternates: { canonical: ai.path },
  openGraph: { type: "website", url: ai.path, title: ai.seo.title, description: ai.seo.description, siteName: site.name },
  twitter: { card: "summary_large_image", title: ai.seo.title, description: ai.seo.description },
};

const pad2 = (n: number) => String(n).padStart(2, "0");

/**
 * AI software landing page for small businesses. The main site is for creators,
 * so this page stands alone: hero with the interactive demo, what we build, the
 * business FAQ and a contact form that asks about AI software.
 */
export default function AiSolutionsPage() {
  const h = ai.hero;
  const sc = ai.service;
  const steps = site.process.steps;
  const works = site.work.items;

  return (
    <div className="frame">
      <JsonLd data={serviceLd({ name: sc.title, description: sc.desc, path: ai.path })} />
      <JsonLd data={faqLd(ai.faq.items)} />
      <JsonLd data={breadcrumbLd([{ name: ai.footerLink, path: ai.path }])} />
      <main>
        <HeroShell
          titleId="ai-title"
          tone="cool"
          visualId="demo"
          hint={h.hint}
          intro={
            <>
              <Label title={h.eyebrow} />
              <h1 id="ai-title" className={hero.title}>
                {accent(h.headline)}
              </h1>
              <p className={hero.sub}>{h.subline}</p>
            </>
          }
          ctas={
            <div className={hero.ctas}>
              <a {...linkProps(links.booking)} className={hero.primary}>
                {h.cta} <span aria-hidden="true">↗</span>
              </a>
              <a href={h.secondaryCta.href} className={hero.secondary}>
                {h.secondaryCta.label} <span aria-hidden="true">↓</span>
              </a>
            </div>
          }
          proof={<HeroProof stats={h.stats} />}
          visual={<LiveDemo />}
        />

        <section id="build" className={sv.mockups} aria-label="What the software looks like">
          <div className={sv.mockGrid}>
            <AiDashboardMock />
            <AiAssistantMock />
          </div>
          <p className={sv.mockNote}>Illustrative · made-up data</p>
        </section>

        <article className={`${cs.panel} ${cs.body} spec`}>
          <Row title={sc.deliverLabel}>
            <p className={cs.line}>{sc.desc}</p>
            <ol className={sv.deliver}>
              {sc.bullets.map((b) => (
                <li key={b}>
                  <span className={sv.tick} aria-hidden="true">
                    ✓
                  </span>
                  <span>{b}</span>
                </li>
              ))}
            </ol>
          </Row>
          <Row title="Where it helps">
            <ul className={sv.helps}>
              {sc.helps.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          </Row>
          <Row title="Relevant work">
            <ul className={sv.experience}>
              {sc.experience.map((e) => {
                const w = e.caseSlug ? works.find((x) => x.slug === e.caseSlug) : undefined;
                return (
                  <li key={e.text}>
                    <p>{e.text}</p>
                    {w && (
                      <Link href={`/work/${w.slug}`} className={sv.caseLink}>
                        Case study: {w.title} <span aria-hidden="true">→</span>
                      </Link>
                    )}
                  </li>
                );
              })}
            </ul>
          </Row>
          <Row title={sc.howLabel}>
            <ol className={sv.steps}>
              {steps.map((st, i) => (
                <li key={st.title}>
                  <span className={sv.n}>{pad2(i + 1)}</span>
                  <div>
                    <h3>{st.title}</h3>
                    <p>{i === steps.length - 1 ? sc.handoff : st.text}</p>
                  </div>
                </li>
              ))}
            </ol>
            <p className={sv.mockNote}>{sc.timelineNote}</p>
          </Row>
          <Row title="Tools">
            <ul className={cs.chips}>
              {sc.tools.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </Row>
        </article>

        <section id="faq" className={`${faq.section} spec`} aria-labelledby="ai-faq-title">
          <div className={faq.head}>
            <Label title={site.faq.label} />
            <h2 id="ai-faq-title" className={faq.heading}>
              {accent(ai.faq.heading)}
            </h2>
          </div>
          <FaqList items={ai.faq.items} />
        </section>

        <Contact need="AI software" heading={ai.contact.heading} intro={ai.contact.intro} />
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
