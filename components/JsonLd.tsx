import { links, site } from "@/content/site";
import { absolute } from "@/lib/siteUrl";

/**
 * Structured data (schema.org JSON-LD) so search engines understand the studio,
 * its services and FAQs. Only facts already on the page.
 */
export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      // Escape "<" so the JSON can never close the script tag.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

const orgId = () => absolute("/#organization");

/** The studio (home page). */
export function organizationLd() {
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": orgId(),
    name: site.name,
    alternateName: site.legalName,
    url: absolute("/"),
    logo: absolute("/brand/forte-icon-512.png"),
    description: site.seo.description,
    email: links.email.replace(/^mailto:/, ""),
    sameAs: [links.linkedin, links.github],
    areaServed: "Worldwide",
    knowsAbout: ["Websites for creators", "Search engine optimization", "Being found in AI answers", "AI software"],
  };
}

/** The site itself, so search can show its name (home page). */
export function websiteLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": absolute("/#website"),
    name: site.name,
    alternateName: site.legalName,
    url: absolute("/"),
    publisher: { "@id": orgId() },
  };
}

/** Where a page sits: Home is added for you; the last item is the page itself. */
export function breadcrumbLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Home", path: "/" }, ...items].map((i, n) => ({
      "@type": "ListItem",
      position: n + 1,
      name: i.name,
      item: absolute(i.path),
    })),
  };
}

/** One service page. */
export function serviceLd({ name, description, path }: { name: string; description: string; path: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    url: absolute(path),
    provider: { "@type": "ProfessionalService", "@id": orgId(), name: site.name, url: absolute("/") },
  };
}

/** A page of questions and answers. */
export function faqLd(items: readonly { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((i) => ({
      "@type": "Question",
      name: i.q,
      acceptedAnswer: { "@type": "Answer", text: i.a },
    })),
  };
}

/** A guide: an article written by the studio. */
export function articleLd({
  title,
  description,
  path,
  published,
  updated,
}: {
  title: string;
  description: string;
  path: string;
  published: string;
  updated: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: title,
    description,
    url: absolute(path),
    mainEntityOfPage: absolute(path),
    datePublished: published,
    dateModified: updated,
    author: { "@type": "Organization", "@id": orgId(), name: site.name },
    publisher: { "@type": "Organization", "@id": orgId(), name: site.name, logo: absolute("/brand/forte-icon-512.png") },
  };
}
