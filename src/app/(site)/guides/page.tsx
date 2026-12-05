import type { Metadata } from "next";
import Link from "next/link";
import { guides, readingMinutes } from "@/content/guides";
import { PageHeader } from "@/components/sections/PageHeader";
import { FinalCta } from "@/components/sections/FinalCta";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "Guides for Small Business Owners",
  description:
    "Plain-English guides for small businesses in Shropshire, Cheshire and beyond: what a website should cost, getting found on Google Maps, and whether you need a site at all.",
  alternates: { canonical: "/guides" },
};

export default function GuidesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Guides"
        title="Straight answers. No jargon, no sales pitch."
        lead="The questions small business owners ask me most, answered properly, so you can make the decision yourself."
        image="/images/graded/park-path.jpg"
        imageAlt="A path across a park in Whitchurch under autumn trees"
        path="/guides"
      />

      <Section>
        <ul className="grid gap-px border border-line bg-line lg:grid-cols-3">
          {guides.map((guide, index) => (
            <li key={guide.slug} className="bg-ink">
              <Reveal delay={index * 100} className="h-full">
                <Link
                  href={`/guides/${guide.slug}`}
                  data-tilt
                  data-cursor="Read"
                  className="group relative flex h-full flex-col p-8 sm:p-10"
                >
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-accent transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:scale-x-100"
                  />
                  <span className="font-mono text-[10px] tracking-[0.22em] text-accent uppercase">
                    {guide.kicker} · {readingMinutes(guide)} min read
                  </span>
                  <h2 className="mt-6 font-display text-2xl leading-[1.2] font-medium tracking-[-0.015em] text-bone transition-colors group-hover:text-accent">
                    {guide.title}
                  </h2>
                  <p className="mt-4 flex-1 text-[0.9375rem] leading-relaxed text-mist-400">{guide.description}</p>
                  <span className="mt-8 font-mono text-[10px] tracking-[0.22em] text-bone-dim uppercase">Read the guide ↗</span>
                </Link>
              </Reveal>
            </li>
          ))}
        </ul>
      </Section>

      <FinalCta />
    </>
  );
}
