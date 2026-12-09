import Image from "next/image";
import { getProject } from "@/content/portfolio";
import { testimonials } from "@/content/testimonials";
import { ShowcaseStory } from "@/components/premium/ShowcaseStory";
import { LiveScreen } from "@/components/premium/LiveScreen";
import { Reveal } from "@/components/ui/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { Frame, Eyebrow } from "@/components/premium/Frame";
import { SplitLines } from "@/components/premium/SplitLines";

/**
 * The one real case study, given the room a case study deserves.
 *
 * A photograph from inside the cafe, the live site on a phone in front of
 * it, and the desktop site behind — three layers that drift apart slightly
 * as you scroll. Everything in it is real: the cafe, its site, and the
 * screenshots, captured from danscafe.co.uk.
 */
export function WorkShowcase() {
  const project = getProject("dans-cafe");
  if (!project) return null;
  /* Dan's own words, from the real review, shown beside his site. */
  const quote = testimonials.find((t) => t.role.includes("Dan"));

  return (
    <section id="work" data-story data-light="teal" className="relative overflow-hidden border-y border-line bg-ink-2/80 py-24 sm:py-28 lg:py-0">
      <ShowcaseStory />
      <Frame>
        <div data-story-stage className="grid gap-16 lg:min-h-[100svh] lg:grid-cols-12 lg:items-center lg:gap-10 lg:py-24">
          <div className="lg:col-span-5">
            <Reveal>
              <Eyebrow>Selected work</Eyebrow>
              <SplitLines
                className="mt-7 font-display text-5xl leading-[0.98] tracking-[-0.04em] sm:text-6xl lg:text-7xl"
                lines={[
                  { text: "Dan's Cafe,", className: "font-bold text-bone" },
                  { text: "Whitchurch.", className: "font-light text-bone-dim" },
                ]}
              />
            </Reveal>
            <Reveal delay={140}>
              <p className="mt-8 max-w-measure text-base leading-relaxed text-mist-300 sm:text-lg">
                {project.summary}
              </p>
              {quote && (
                <figure data-layer="quote" className="mt-10 border-l-2 border-accent pl-6">
                  <blockquote className="font-display text-lg leading-[1.5] font-light text-bone">
                    &ldquo;{quote.quote}&rdquo;
                  </blockquote>
                  <figcaption className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[10px] tracking-[0.2em] text-bone-dim uppercase">
                    <span className="text-bone">{quote.name}</span>
                    <span>{quote.role}</span>
                    {quote.sourceUrl && (
                      <a href={quote.sourceUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center text-accent transition-colors hover:text-bone">
                        {quote.sourceLabel ?? "Read the original"} ↗
                      </a>
                    )}
                  </figcaption>
                </figure>
              )}
              <dl data-layer="facts" className="mt-10 grid grid-cols-2 gap-px border border-line bg-line">
                {[
                  ["Sector", "Café"],
                  ["Place", "Whitchurch"],
                  ["Built", "Design & build"],
                  ["Looked after", "Hosting & edits"],
                ].map(([term, value]) => (
                  <div key={term} className="bg-ink-2 p-4">
                    <dt className="font-mono text-[10px] tracking-[0.22em] text-bone-dim uppercase">{term}</dt>
                    <dd className="mt-1.5 font-display text-base text-bone">{value}</dd>
                  </div>
                ))}
              </dl>
              <div className="mt-10 flex flex-col gap-3 sm:flex-row">
                <ButtonLink href={`/work/${project.slug}`} icon="arrowRight">
                  Read the case study
                </ButtonLink>
                {project.liveUrl && (
                  <ButtonLink href={project.liveUrl} external variant="secondary" icon="external">
                    Visit the live site
                  </ButtonLink>
                )}
              </div>
            </Reveal>
          </div>

          {/* The composition. */}
          <div className="relative lg:col-span-7">
            <div data-cursor="View" className="relative mx-auto aspect-[4/5] w-full max-w-[38rem] [perspective:1400px] sm:aspect-[5/5]">
              <div className="hud-corners absolute -inset-3" aria-hidden="true" />

              {/* Back layer: the desktop site. */}
              <div data-layer="screen" className="absolute top-[4%] right-0 w-[82%]">
                <Reveal>
                  <div className="img-reveal border border-line-strong bg-ink p-1 shadow-2xl shadow-black/60">
                    <div className="relative aspect-[2560/1682]">
                      <LiveScreen name="danscafe-scroll">
                        <Image
                          src="/images/hero-screen-danscafe.jpg"
                          alt="The Dan's Cafe website on a desktop screen"
                          fill
                          sizes="(min-width: 1024px) 32rem, 80vw"
                          quality={90}
                          className="object-cover object-top"
                        />
                      </LiveScreen>
                    </div>
                  </div>
                </Reveal>
              </div>

              {/* Middle layer: inside the cafe. */}
              <div data-layer="photo" className="absolute bottom-[2%] left-0 w-[52%]">
                <Reveal delay={150}>
                  <div data-ripple className="img-reveal relative aspect-[1040/1300] overflow-hidden border border-line-strong">
                    <Image
                      src={project.image ?? "/images/work-dans-cafe.jpg"}
                      alt={project.imageAlt ?? "Inside Dan's Cafe"}
                      fill
                      sizes="(min-width: 1024px) 20rem, 50vw"
                      quality={90}
                      className="object-cover"
                    />
                    <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink/70 to-transparent" />
                    <p className="absolute bottom-3 left-3 font-mono text-[9px] tracking-[0.2em] text-bone uppercase">
                      Inside the cafe
                    </p>
                  </div>
                </Reveal>
              </div>

              {/* Front layer: the phone. */}
              <div data-layer="phone" className="absolute right-[6%] bottom-[-4%] w-[30%] max-w-[11rem]">
                <Reveal delay={300}>
                  <div className="rounded-[1.6rem] border border-line-strong bg-ink p-1.5 shadow-[0_30px_60px_-15px_rgba(0,0,0,0.9)]">
                    <div className="relative aspect-[390/844] overflow-hidden rounded-[1.2rem] bg-white">
                      <Image
                        src="/images/work-dans-cafe-phone.jpg"
                        alt="The Dan's Cafe website on a phone"
                        fill
                        sizes="11rem"
                        quality={90}
                        className="object-cover object-top"
                      />
                    </div>
                  </div>
                </Reveal>
              </div>
            </div>
          </div>
        </div>
      </Frame>
    </section>
  );
}
