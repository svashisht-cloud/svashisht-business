import { creatorPages, getCreatorPage } from "@/content/creatorPages";
import { site } from "@/content/site";
import { ogImage, ogSize } from "@/lib/og";

export const alt = "Custom websites by Forte";
export const size = ogSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return creatorPages.map((p) => ({ slug: p.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = getCreatorPage(slug);
  return ogImage({ eyebrow: "Websites for creators", title: page?.title ?? site.name, line: page?.line });
}
