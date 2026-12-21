import { ai } from "@/content/ai";
import { creatorPages, creatorPath } from "@/content/creatorPages";
import { guidePath, guides } from "@/content/guides";
import { seoPage } from "@/content/seoPage";
import { links, site } from "@/content/site";
import { plain } from "@/components/Accent";
import { absolute } from "@/lib/siteUrl";

// Built once at build time from the content files.
export const dynamic = "force-static";

/**
 * /llms.txt: a short, plain summary of Forte for AI assistants (the llmstxt.org
 * format). It's what we offer creators as "Get found", done for ourselves.
 * Only facts already on the site.
 */
export function GET() {
  const hero = site.hero.slides[0];
  const service = site.services.items[0];
  const faq = site.faq.groups.flatMap((g) => g.items);
  const line = (label: string, path: string, note?: string) =>
    `- [${label}](${absolute(path)})${note ? `: ${note}` : ""}`;

  const text = [
    `# ${site.name}`,
    "",
    `> ${plain(hero.headline).replace("{creators}", "creators")}. ${hero.subline}`,
    "",
    `${site.name} (${site.legalName}) is a small software studio. ${service.desc}`,
    "",
    "Key facts:",
    ...site.hero.stats.map((s) => `- ${s.value} ${s.label}`),
    "- Fixed price in a written proposal after a 30-minute call.",
    "- The domain, the content and the site itself belong to the creator.",
    `- Contact: ${links.email.replace(/^mailto:/, "")}`,
    "",
    "## Pages",
    line(service.title, `/services/${service.slug}`, service.output),
    ...creatorPages.map((p) => line(p.label, creatorPath(p.slug), p.line)),
    line(seoPage.label, seoPage.path, seoPage.line),
    line("FAQ", "/faq", "cost, timeline, ownership and getting found"),
    line("AI software", ai.path, "a separate offer for small businesses: AI, automation, dashboards and apps"),
    "",
    "## Guides",
    ...guides.map((g) => line(g.title, guidePath(g.slug), g.answer)),
    "",
    "## Work",
    ...site.work.items.map((w) => line(w.title, `/work/${w.slug}`, w.line)),
    "",
    "## Questions",
    ...faq.map((f) => `- ${f.q} ${f.a}`),
    "",
  ].join("\n");

  return new Response(text, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
