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
    url: absolute("/"),
    logo: absolute("/brand/forte-icon-sora-light.svg"),
    description: site.seo.description,
    email: links.email.replace(/^mailto:/, ""),
    sameAs: [links.linkedin, links.github],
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
