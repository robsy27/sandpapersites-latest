import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { getTrade, trades } from "@/content/trades";
import { getProject } from "@/content/portfolio";
import { PageHeader } from "@/components/sections/PageHeader";
import { PricingTeaser } from "@/components/sections/PricingTeaser";
import { FinalCta } from "@/components/sections/FinalCta";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Icon } from "@/components/ui/Icon";
import { ButtonLink } from "@/components/ui/Button";

export const dynamicParams = false;

export function generateStaticParams() {
  return trades.map((trade) => ({ trade: trade.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ trade: string }> }): Promise<Metadata> {
  const { trade: slug } = await params;
  const trade = getTrade(slug);
  if (!trade) return {};
  return {
    title: trade.title,
    description: trade.description,
    alternates: { canonical: `/websites-for/${trade.slug}` },
  };
}

export default async function TradePage({ params }: { params: Promise<{ trade: string }> }) {
  const { trade: slug } = await params;
  const trade = getTrade(slug);
  if (!trade) notFound();
  const project = trade.caseStudy ? getProject(trade.caseStudy) : undefined;
  const others = trades.filter((t) => t.slug !== trade.slug);

  return (
    <>
      <PageHeader
        eyebrow={`Websites for ${trade.plural}`}
        title={trade.heading}
        lead={trade.lead}
        image={trade.image}
        imageAlt={trade.imageAlt}
        path={`/websites-for/${trade.slug}`}
      />

      <Section tone="deep">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading eyebrow="How customers choose" title={`What ${trade.plural} are up against.`} />
          </div>
          <div className="space-y-6 lg:col-span-6 lg:col-start-7">
            {trade.context.map((paragraph, index) => (
              <Reveal key={paragraph.slice(0, 30)} delay={index * 90}>
                <p className="text-base leading-relaxed text-mist-300 sm:text-lg">{paragraph}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      <Section>
        <SectionHeading eyebrow="What the site has to do" title="Four things that decide it." />
        <ul className="mt-14 grid gap-px border border-line bg-line sm:grid-cols-2">
          {trade.needs.map((need, index) => (
            <li key={need.title} className="group relative bg-ink">
              <Reveal delay={(index % 2) * 90} className="relative h-full">
                <div data-tilt className="relative h-full p-8 sm:p-10">
                  <span className="inline-flex size-12 items-center justify-center border border-line-strong text-accent transition-colors duration-500 group-hover:border-accent">
                    <Icon name={need.icon} className="size-5" />
                  </span>
                  <h3 className="mt-8 font-display text-xl font-medium text-bone">{need.title}</h3>
                  <p className="mt-3 text-[0.9375rem] leading-relaxed text-mist-400">{need.body}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
        <Reveal className="mt-14 grid gap-10 border-t border-line pt-10 lg:grid-cols-12">
          <p className="font-mono text-[10px] tracking-[0.22em] text-bone-dim uppercase lg:col-span-3">Also built in</p>
          <ul className="grid gap-x-10 gap-y-3 sm:grid-cols-2 lg:col-span-9">
            {trade.features.map((feature) => (
              <li key={feature} className="flex gap-3 text-[0.9375rem] leading-relaxed text-mist-300">
                <Icon name="check" className="mt-1 size-3.5 shrink-0 text-accent" />
                {feature}
              </li>
            ))}
          </ul>
        </Reveal>
      </Section>

      {project && (
        <Section tone="raised">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <Reveal>
              <div data-ripple className="img-reveal relative aspect-[4/3] overflow-hidden border border-line-strong">
                <Image src={project.homeScreenshot ?? project.image ?? "/images/hero-screen-danscafe.jpg"} alt={`The ${project.name} website`} fill sizes="(min-width: 1024px) 45vw, 100vw" quality={90} className="object-cover object-top" />
              </div>
            </Reveal>
            <Reveal delay={120}>
              <p className="font-mono text-[10px] tracking-[0.22em] text-accent uppercase">A real one</p>
              <h2 className="mt-5 font-display text-4xl font-bold tracking-[-0.03em] text-bone sm:text-5xl">{project.name}</h2>
              <p className="mt-5 max-w-measure text-base leading-relaxed text-mist-300 sm:text-lg">{project.summary}</p>
              <div className="mt-8">
                <ButtonLink href={`/work/${project.slug}`} icon="arrowRight">
                  Read the case study
                </ButtonLink>
              </div>
            </Reveal>
          </div>
        </Section>
      )}

      <PricingTeaser />

      <Section>
        <p className="font-mono text-[10px] tracking-[0.22em] text-bone-dim uppercase">Other kinds of business</p>
        <ul className="mt-4 divide-y divide-line border-y border-line">
          {others.map((other) => (
            <li key={other.slug}>
              <Link
                href={`/websites-for/${other.slug}`}
                className="group flex min-h-20 items-center justify-between gap-6 py-5 font-display text-2xl text-bone transition-colors hover:text-accent sm:text-3xl"
              >
                Websites for {other.plural}
                <span aria-hidden="true" className="text-bone-dim transition-transform duration-500 group-hover:rotate-45 group-hover:text-accent">
                  ↗
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <FinalCta />
    </>
  );
}
