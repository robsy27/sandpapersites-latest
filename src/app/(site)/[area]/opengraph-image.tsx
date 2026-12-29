import { getArea } from "@/content/areas";
import { site } from "@/content/site";
import { brandCard, ogSize } from "@/lib/og-card";

/* Share card for a town or county page. See lib/og-card.tsx for why these
   pages need their own. */
export const alt = `${site.name}: website design for small local businesses`;
export const size = ogSize;
export const contentType = "image/png";

export default async function AreaOgImage({
  params,
}: {
  params: Promise<{ area: string }>;
}) {
  const { area: slug } = await params;
  const area = getArea(slug);

  return brandCard({
    eyebrow: area ? `Website design · ${area.place}` : "Website design",
    title: area?.heading ?? "Websites for local business",
    corner: area?.kind === "county" ? area.place : "Whitchurch, Shropshire",
  });
}
