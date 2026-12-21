import type { MetadataRoute } from "next";
import { ai } from "@/content/ai";
import { caseStudies } from "@/content/caseStudies";
import { creatorPages, creatorPath } from "@/content/creatorPages";
import { guidePath, guides, guidesIndex } from "@/content/guides";
import { seoPage } from "@/content/seoPage";
import { servicePages } from "@/content/servicePages";
import { absolute } from "@/lib/siteUrl";

/** Every public page. No lastModified: we don't track real edit dates, and made-up ones get ignored. */
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    "/",
    ...servicePages.map((p) => `/services/${p.slug}`),
    ...creatorPages.map((p) => creatorPath(p.slug)),
    seoPage.path,
    ...caseStudies.map((c) => `/work/${c.slug}`),
    "/faq",
    guidesIndex.path,
    ...guides.map((g) => guidePath(g.slug)),
    ai.path,
  ].map((path) => ({ url: absolute(path) }));
}
