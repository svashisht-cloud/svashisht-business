import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/content/site";
import { accent } from "@/components/Accent";
import { FaqList } from "@/components/FaqList";
import { Footer } from "@/components/Footer";
import { JsonLd, breadcrumbLd, faqLd } from "@/components/JsonLd";
import { Label } from "@/components/Label";
import cs from "../work/[slug]/page.module.css";
import fs from "@/components/Faq.module.css";
import s from "./page.module.css";

const f = site.faq;
const { title, description } = f.page.seo;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/faq" },
  openGraph: { type: "website", url: "/faq", title, description, siteName: site.name },
  twitter: { card: "summary_large_image", title, description },
};

/** Every creator FAQ (the home page shows the first few). Business questions are on /solutions/ai. */
export default function FaqPage() {
  return (
    <div className="frame">
      <JsonLd data={faqLd(f.groups.flatMap((g) => g.items))} />
      <JsonLd data={breadcrumbLd([{ name: f.label, path: "/faq" }])} />
      <main>
        <header className={`${cs.panel} ${cs.head} spec`}>
          <nav aria-label="Breadcrumb" className={cs.barLinks}>
            <Link href="/#faq">{f.page.back}</Link>
          </nav>
          <div className={`${cs.headBody} reveal`}>
            <Label title={f.label} />
            <h1 className={cs.title}>{accent(f.page.title)}</h1>
            <p className={cs.line}>{f.page.intro}</p>
            {f.groups.length > 1 && (
            <nav aria-label="Jump to" className={s.jump}>
              {f.groups.map((g) => (
                <a key={g.id} href={`#${g.id}`} data-warm={"warm" in g && g.warm ? "" : undefined}>
                  {g.title} <span>({g.items.length})</span>
                </a>
              ))}
            </nav>
            )}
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

      </main>
      <Footer />
    </div>
  );
}
