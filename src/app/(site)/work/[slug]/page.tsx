import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProject, projects } from "@/content/portfolio";
import Image from "next/image";
import { Scene } from "@/components/ui/Scene";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { AmbientBackground } from "@/components/ui/AmbientBackground";
import { CollapsibleCard } from "@/components/ui/CollapsibleCard";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { BreadcrumbSchema } from "@/components/layout/StructuredData";
import { ButtonLink } from "@/components/ui/Button";
import { FinalCta } from "@/components/sections/FinalCta";
import { SandSlider } from "@/components/premium/SandSlider";

/** Pre-render every project at build time. */
export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};

  return {
    title: `${project.name} — ${project.sector}`,
    description: project.summary,
    alternates: { canonical: `/work/${project.slug}` },
  };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();


  return (
    <>
      <BreadcrumbSchema
        trail={[
          { name: "Work", path: "/work" },
          { name: project.name, path: `/work/${project.slug}` },
        ]}
      />

      {/* Header */}
      <section className="relative overflow-hidden pt-12 pb-20 sm:pt-16 sm:pb-24 lg:pt-20 lg:pb-32">
        <AmbientBackground intensity="soft" />

        <Container className="relative">
          <Reveal>
            <Link
              href="/work"
              className="inline-flex min-h-11 items-center gap-2 font-mono text-[10px] tracking-[0.22em] text-bone-dim uppercase transition-colors hover:text-accent"
            >
              <Icon name="arrowRight" className="size-4 rotate-180" />
              All work
            </Link>
          </Reveal>

          <div className="mt-6 grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <Reveal delay={70}>
                <div className="flex flex-wrap items-center gap-3">
                  <p className="flex items-center gap-4 font-mono text-[10px] tracking-[0.24em] text-bone-dim uppercase">
                    <span aria-hidden="true" className="h-px w-10 bg-accent" />
                    {project.sector}
                  </p>
                  {project.concept ? (
                    <span className="rounded-full border border-mist-400/30 px-2.5 py-1 text-[10px] font-semibold tracking-wide text-mist-300 uppercase">
                      Concept build
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-2 border border-accent/50 px-2.5 py-1 font-mono text-[9px] tracking-[0.2em] text-accent uppercase">
                      <span aria-hidden="true" className="size-1.5 animate-pulse rounded-full bg-accent" />
                      Live client site
                    </span>
                  )}
                </div>
                <h1 className="mt-8 font-display text-6xl leading-[0.95] font-bold tracking-[-0.045em] text-bone sm:text-7xl lg:text-8xl">
                  {project.name}
                </h1>
                <p className="mt-6 text-lg leading-relaxed text-mist-300">
                  {project.summary}
                </p>

                <ul className="mt-8 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <li
                      key={tag}
                      className="border border-line px-3 py-1.5 font-mono text-[10px] tracking-[0.18em] text-bone-dim uppercase"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>

                {/* liveUrl existed on the type but was never rendered — the
                    template predated having a real client to link to. */}
                {project.liveUrl && (
                  <div className="mt-8">
                    <ButtonLink
                      href={project.liveUrl}
                      external
                      size="lg"
                      icon="arrowRight"
                    >
                      Visit {project.name}
                    </ButtonLink>
                  </div>
                )}
              </Reveal>
            </div>

            <Reveal delay={140} className="relative lg:col-span-6">
              <div className="hud-corners absolute -inset-3" aria-hidden="true" />
              <div className="img-reveal relative aspect-[16/10] overflow-hidden border border-line">
                {project.image ? (
                  <Image
                    src={project.image}
                    alt={project.imageAlt ?? ""}
                    fill
                    priority
                    sizes="(min-width: 1024px) 50vw, 100vw"
                    className="object-cover"
                  />
                ) : (
                  <Scene name={project.scene} />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-ink/45 to-transparent" />
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* Drag to sand the plan into the finished site. Only for a live
          project with a real desktop screenshot of its home page. */}
      {!project.concept && project.homeScreenshot && (
        <Section tone="deep">
          <SectionHeading
            eyebrow="From plan to finished"
            title="Sand it smooth."
            lead="Every site starts as a plan of boxes and lines. Drag the handle to sand the plan away and see what it became."
          />
          <div className="mt-12">
            <SandSlider src={project.homeScreenshot} alt={`The finished home page of the ${project.name} website`} />
          </div>
        </Section>
      )}

      {/* The brief.
          Was a 5/7 split with nothing but two words in the left column, which
          left a large hole beside a single paragraph. The heading now sits
          above its text in one measured column. */}
      <Section tone="deep" ghost="Brief" ghostAt="right">
        <div className="max-w-3xl">
          <Reveal>
            <p className="font-mono text-[10px] tracking-[0.22em] text-accent uppercase">
              01 — The brief
            </p>
            {/* Generic, not the client's name: this template serves every
                project, so a hardcoded "What Dan needed" would be wrong the
                moment a second one is added. */}
            <h2 className="mt-4 font-display text-3xl font-bold text-bone sm:text-4xl">
              Where they started
            </h2>
          </Reveal>
          <Reveal delay={70}>
            <p className="mt-6 text-lg leading-relaxed text-mist-300">
              {project.brief}
            </p>
          </Reveal>
        </div>
      </Section>

      {/* Screenshots of the live site.
          A case study that describes decisions without showing the result
          asks the reader to take the work on trust. These are captures of
          the real site, so the section renders only where they exist, and
          the page keeps numbering sections in reading order.

          This is also the one light panel on the page, deliberately.
          Screenshots of a site read as work on a bright ground and as
          decoration on a dark one, and a page that is navy end to end gives
          the eye nowhere to stop. `accent` is a dark-background colour, so
          the eyebrow uses accent-ink and the captions use the text tokens
          meant for light surfaces. */}
      {project.gallery && project.gallery.length > 0 && (
        <Section tone="light" ghost="Live" ghostAt="left">
          <div className="max-w-3xl">
            <Reveal>
              <p className="font-display text-xs font-semibold tracking-[0.18em] text-accent-ink uppercase">
                02 — What got built
              </p>
              <h2 className="mt-4 font-display text-3xl font-bold text-navy-900 sm:text-4xl">
                The site itself
              </h2>
            </Reveal>
          </div>
          <div className="mt-10 grid gap-8 lg:grid-cols-2">
            {project.gallery.map((shot, index) => (
              <Reveal key={shot.src} delay={index * 90}>
                <figure>
                  <div className="relative aspect-[16/10] overflow-hidden border border-navy-900/10 shadow-lg">
                    <Image
                      src={shot.src}
                      alt={shot.alt}
                      fill
                      sizes="(min-width: 1024px) 46vw, 100vw"
                      className="object-cover"
                    />
                  </div>
                  <figcaption className="mt-3 text-body leading-relaxed text-mist-700">
                    {shot.caption}
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </Section>
      )}

      {/* Results: only real, sourced figures, and only once they exist. */}
      {project.results && project.results.length > 0 && (
        <Section>
          <SectionHeading eyebrow="Results" title="What changed." />
          <ul className="mt-14 grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
            {project.results.map((result) => (
              <li key={result.label} className="bg-ink p-8 sm:p-10">
                <p className="font-display text-6xl font-light tracking-[-0.04em] text-accent tabular-nums">{result.value}</p>
                <p className="mt-4 text-base text-bone">{result.label}</p>
                <p className="mt-2 font-mono text-[10px] tracking-[0.2em] text-bone-dim uppercase">{result.source}</p>
              </li>
            ))}
          </ul>
        </Section>
      )}

      {/* Decisions */}
      <Section tone="navy" ghost="Built" ghostAt="left">
        <Reveal>
          {/* Conditional tense: speculative for a concept, past for work that
              actually shipped. Saying "what I'd build" about a live client
              site undersells it and reads as though it never happened. */}
          <h2 className="font-display text-3xl font-bold text-bone">
            {project.concept
              ? "What I’d build, and why"
              : "What I built, and why"}
          </h2>
        </Reveal>

        <ol className="mt-10 space-y-3">
          {project.decisions.map((decision, index) => (
            <Reveal as="li" key={decision.title} delay={index * 70}>
              <CollapsibleCard
                eyebrow={`Decision ${String(index + 1).padStart(2, "0")}`}
                title={decision.title}
                defaultOpen={index === 0}
              >
                <p className="text-body leading-relaxed text-mist-300">
                  {decision.body}
                </p>
              </CollapsibleCard>
            </Reveal>
          ))}
        </ol>
      </Section>


      <FinalCta
        title={`Need something like ${project.name}?`}
        lead="Tell me what your business does and I'll come back with a straight answer on cost and timescale — usually within a working day."
      />
    </>
  );
}
