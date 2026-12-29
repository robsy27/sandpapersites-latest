import { getGuide, guides } from "@/content/guides";
import { site } from "@/content/site";
import { brandCard, ogSize } from "@/lib/og-card";

/* Share card for a guide. See lib/og-card.tsx for why guides need their
   own. */
export const alt = `A guide for small business owners from ${site.name}`;
export const size = ogSize;
export const contentType = "image/png";

/* Drawn once per guide when the site is built, not on each request. */
export function generateStaticParams() {
  return guides.map((guide) => ({ slug: guide.slug }));
}

export default async function GuideOgImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const guide = getGuide(slug);

  return brandCard({
    eyebrow: guide ? `Guide · ${guide.kicker}` : "Guide",
    title: guide?.title ?? "Guides for small business owners",
  });
}
