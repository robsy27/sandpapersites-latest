import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { areas, getArea } from "@/content/areas";
import { getGuide } from "@/content/guides";
import { TextLink } from "@/components/ui/TextLink";
import { PageHeader } from "@/components/sections/PageHeader";
import { PricingTeaser } from "@/components/sections/PricingTeaser";
import { FinalCta } from "@/components/sections/FinalCta";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GlassCard } from "@/components/ui/GlassCard";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { ImageBand } from "@/components/ui/ImageBand";
import { PhotoMosaic } from "@/components/ui/PhotoMosaic";

/**
 * Location landing pages: the two counties, plus Whitchurch itself.
 *
 * One route, but the content is written separately per place in
 * `areas.ts` — near-duplicate location pages are treated as doorway pages
 * by Google and can be penalised rather than ranked. The layout is shared
 * because that is what keeps the site consistent; the words are not.
 *
 * The only thing `kind` changes here is how the covered-area section reads:
 * a county contains towns, a town has places around it, and describing
 * either as the other reads as though nobody checked.
 */

/**
 * This is a root-level dynamic segment, so without this it would render on
 * demand for every unmatched top-level path. Locked to the known slugs:
 * the two pages prerender, anything else is a static 404.
 */
export const dynamicParams = false;

export function generateStaticParams() {
  return areas.map((area) => ({ area: area.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ area: string }>;
}): Promise<Metadata> {
  const { area: slug } = await params;
  const area = getArea(slug);
  if (!area) return {};

  return {
    title: area.metaTitle ? { absolute: area.metaTitle } : area.title,
    description: area.description,
    alternates: { canonical: `/${area.slug}` },
    openGraph: {
      title: area.metaTitle ?? area.title,
      description: area.description,
      url: `/${area.slug}`,
    },
  };
}

export default async function AreaPage({
  params,
}: {
  params: Promise<{ area: string }>;
}) {
  const { area: slug } = await params;
  const area = getArea(slug);
  if (!area) notFound();

  /* Places named in the covered list that have a page of their own are
     linked to it. */
  const pageFor = (place: string) =>
    areas.find((other) => other.place === place && other.slug !== area.slug)?.slug;
  const neighbours = area.nearby.flatMap((nearbySlug) => {
    const other = getArea(nearbySlug);
    return other ? [other] : [];
  });
  const guide = getGuide(area.guide);
  const nearbyTowns = neighbours.filter((other) => other.kind === "town");
  const nearbyCounties = neighbours.filter((other) => other.kind === "county");

  return (
    <>
      <PageHeader
        eyebrow={area.eyebrow}
        title={area.heading}
        lead={area.lead}
        video={area.video}
        image={area.image}
        path={`/${area.slug}`}
      />

      {/* The county in its own right — the part that has to be genuinely
          about this place rather than a name swap. */}
      <Section tone="deep">
        <SectionHeading
          eyebrow={`Working in ${area.place}`}
          title={`What ${area.place} businesses are actually up against.`}
        />
        <div className="mt-10 max-w-3xl space-y-6">
          {area.context.map((paragraph, index) => (
            <Reveal key={paragraph.slice(0, 24)} delay={index * 70}>
              <p className="text-body leading-relaxed text-mist-300">
                {paragraph}
              </p>
            </Reveal>
          ))}
        </div>

        {area.gallery && <PhotoMosaic className="mt-14" photos={area.gallery} />}
      </Section>

      <Section tone="navy">
        <SectionHeading
          eyebrow="Who this is for"
          title={`The businesses I build for in ${area.place}.`}
          lead="Not an exhaustive list — but if you recognise yourself here, the fit is usually good."
        />
        <ul className="mt-10 grid gap-5 sm:grid-cols-2">
          {area.needs.map((need, index) => (
            <Reveal as="li" key={need.title} delay={index * 70}>
              <GlassCard interactive className="h-full p-6">
                <h3 className="font-display text-lg font-bold text-bone">
                  {need.title}
                </h3>
                <p className="mt-2.5 text-body leading-relaxed text-mist-300">
                  {need.body}
                </p>
              </GlassCard>
            </Reveal>
          ))}
        </ul>
      </Section>

      {area.band && (
        <ImageBand
          src={area.band.src}
          alt={area.band.alt}
          eyebrow={area.band.eyebrow}
          title={area.band.title}
          body={area.band.body}
        />
      )}

      <Section tone="deep">
        <SectionHeading
          eyebrow="Areas covered"
          title={
            area.kind === "county"
              ? `Across ${area.place}, and the towns in it.`
              : `${area.place}, and the places around it.`
          }
          lead={area.close}
        />
        <ul className="mt-10 flex flex-wrap gap-3">
          {area.towns.map((town, index) => (
            <Reveal as="li" key={town} delay={index * 40}>
              {pageFor(town) ? (
                <Link
                  href={`/${pageFor(town)}`}
                  className="inline-flex min-h-11 items-center gap-2 rounded-full border border-line bg-ink-2/50 px-4 py-2 text-body text-bone underline decoration-accent/60 underline-offset-4 transition-colors hover:border-accent hover:text-accent"
                >
                  <Icon name="check" className="size-3.5 shrink-0 text-accent" />
                  {town}
                </Link>
              ) : (
                <span className="inline-flex items-center gap-2 rounded-full border border-line bg-ink-2/50 px-4 py-2 text-body text-mist-300">
                  <Icon name="check" className="size-3.5 shrink-0 text-accent" />
                  {town}
                </span>
              )}
            </Reveal>
          ))}
        </ul>

        <Reveal>
          <p className="mt-10 max-w-3xl text-body leading-relaxed text-mist-300">
            I also work with businesses
            {nearbyTowns.length > 0 && <> in {linkList(nearbyTowns)}</>}
            {nearbyTowns.length > 0 && nearbyCounties.length > 0 && ","}
            {nearbyCounties.length > 0 && <> {nearbyTowns.length > 0 && "and "}across {linkList(nearbyCounties)}</>}
            .{" "}
            {guide && (
              <>
                Before you get in touch, it’s worth reading{" "}
                <TextLink href={`/guides/${guide.slug}`}>{guide.linkLabel}</TextLink>.{" "}
              </>
            )}
            You can also see <TextLink href="/work">the sites I’ve built</TextLink>, and what a site includes for{" "}
            <TextLink href="/websites-for/cafes">cafés</TextLink>,{" "}
            <TextLink href="/websites-for/trades">trades</TextLink> or{" "}
            <TextLink href="/websites-for/salons">salons</TextLink>.
          </p>
        </Reveal>
      </Section>

      <PricingTeaser />

      <FinalCta
        title={`Based in ${area.place}? Let's talk.`}
        lead="Tell me what your business does and roughly what you need. You'll get a straight answer on whether I can help, and what it would cost."
      />
    </>
  );
}

/* "Whitchurch, Wem and Nantwich", each linked to its page. */
function linkList(places: { slug: string; place: string }[]) {
  return places.map((other, index) => (
    <span key={other.slug}>
      {index > 0 && (index === places.length - 1 ? " and " : ", ")}
      <TextLink href={`/${other.slug}`}>{other.place}</TextLink>
    </span>
  ));
}
