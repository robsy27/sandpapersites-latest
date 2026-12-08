import Image from "next/image";
import Link from "next/link";
import { projects } from "@/content/portfolio";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";

/**
 * The live client sites, on the Work page.
 *
 * Every real (non-concept) project in content/portfolio.ts, one row each,
 * the picture swapping sides from one row to the next so two in a row do
 * not read as a template.
 */
export function WorkTeaser() {
  const real = projects.filter((entry) => !entry.concept);
  if (real.length === 0) return null;

  return (
    <Section id="work" tone="deep" ghost="Proof" ghostAt="left">
      <SectionHeading
        eyebrow="Client work"
        title={real.length > 1 ? "Real sites, for real businesses." : "A real site, for a real business."}
        lead="Not mock-ups. Go and look at them, then decide whether you want one."
      />

      <ol className="mt-10 space-y-20 sm:space-y-24">
        {real.map((project, index) => (
          <li key={project.slug} className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <Reveal className={index % 2 === 1 ? "lg:order-2 lg:col-span-6" : "lg:col-span-6"}>
              <Link
                href={`/work/${project.slug}`}
                className="group block overflow-hidden border border-line focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                <div
                  className="relative aspect-[4/3] overflow-hidden bg-ink"
                  data-parallax="5"
                >
                  {project.image && (
                    <Image
                      src={project.image}
                      alt={project.imageAlt ?? ""}
                      fill
                      sizes="(min-width: 1024px) 46vw, 100vw"
                      className={`object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04] ${project.imageFocus ?? ""}`}
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent" />
                </div>
              </Link>
            </Reveal>

            <Reveal delay={90} className={index % 2 === 1 ? "lg:order-1 lg:col-span-6" : "lg:col-span-6"}>
              <p className="font-mono text-[10px] tracking-[0.22em] text-accent uppercase">
                {project.sector}
              </p>
              <h3 className="mt-4 font-display text-3xl font-bold break-words text-bone sm:text-4xl">
                {project.name}
              </h3>
              <p className="mt-5 text-lg leading-relaxed text-mist-300">
                {project.summary}
              </p>

              <ul className="mt-7 space-y-3">
                {project.tags.map((tag) => (
                  <li key={tag} className="flex gap-3 text-body text-mist-300">
                    <Icon name="check" className="mt-1.5 size-3.5 shrink-0 text-accent" />
                    {tag}
                  </li>
                ))}
              </ul>

              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <ButtonLink href={`/work/${project.slug}`} icon="arrowRight">
                  Read the case study
                </ButtonLink>
                {project.liveUrl && (
                  <ButtonLink
                    href={project.liveUrl}
                    external
                    variant="secondary"
                    icon="arrowRight"
                  >
                    Visit the site
                  </ButtonLink>
                )}
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  );
}
