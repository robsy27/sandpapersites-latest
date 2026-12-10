import Image from "next/image";
import { projects, type Project } from "@/content/portfolio";
import { testimonials } from "@/content/testimonials";
import { ShowcaseStory } from "@/components/premium/ShowcaseStory";
import { LiveScreen } from "@/components/premium/LiveScreen";
import { Reveal } from "@/components/ui/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { Frame, Eyebrow } from "@/components/premium/Frame";
import { SplitLines } from "@/components/premium/SplitLines";
import { cn } from "@/lib/cn";

/**
 * The real client sites, given the room a case study deserves.
 *
 * Each one is three layers: the desktop site behind, a second picture in
 * the middle (inside the cafe, or the showroom map), and the live site on a
 * phone in front. Everything in it is real: the businesses, their sites,
 * and the screenshots, captured from the live sites.
 *
 * Each panel is a scroll story: on a desktop ShowcaseStory pins it and
 * brings the layers in one by one, then lets go for the next. Alternate
 * panels are mirrored, with the pictures on the left.
 *
 * Every real project with `showcase` set appears here, in the order of
 * content/portfolio.ts.
 */
export function WorkShowcase() {
  const shown = projects.filter((p) => !p.concept && p.showcase);
  if (shown.length === 0) return null;

  return (
    <section id="work" data-story data-light="teal" className="relative overflow-hidden border-y border-line bg-ink-2/80 py-24 sm:py-28 lg:py-0">
      <ShowcaseStory />
      <Frame>
        {shown.map((project, index) => (
          <Panel key={project.slug} project={project} index={index} total={shown.length} />
        ))}
      </Frame>
    </section>
  );
}

function Panel({ project, index, total }: { project: Project; index: number; total: number }) {
  const show = project.showcase!;
  const flip = index % 2 === 1;
  /* The client's own words, from the real review, shown beside their site. */
  const quote = show.quote ? testimonials.find((t) => t.project === project.slug) : undefined;
  const layer = (name: string) => ({ "data-layer": name });

  return (
    <div
      data-story-stage=""
      data-flip={flip ? "true" : "false"}
      className={cn(
        "grid gap-16 lg:grid-cols-12 lg:items-center lg:gap-10",
        "lg:min-h-[100svh] lg:py-24",
        index > 0 && "mt-28 border-t border-line pt-24 sm:mt-32 lg:mt-0",
      )}
    >
      <div className={cn("lg:col-span-5", flip && "lg:order-2 lg:col-start-8")}>
        <Reveal>
          <Eyebrow>{total > 1 ? `Selected work · ${String(index + 1).padStart(2, "0")} of ${String(total).padStart(2, "0")}` : "Selected work"}</Eyebrow>
          <SplitLines
            as={index === 0 ? "h2" : "h3"}
            className="mt-7 font-display text-5xl leading-[0.98] tracking-[-0.04em] sm:text-6xl lg:text-7xl"
            lines={[
              { text: show.title[0], className: "font-bold text-bone" },
              { text: show.title[1], className: "font-light text-bone-dim" },
            ]}
          />
        </Reveal>
        <Reveal delay={140}>
          <p className="mt-8 max-w-measure text-base leading-relaxed text-mist-300 sm:text-lg">{project.summary}</p>
          {quote && (
            <figure {...layer("quote")} className="mt-10 border-l-2 border-accent pl-6">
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
          <dl {...layer("facts")} className="mt-10 grid grid-cols-2 gap-px border border-line bg-line">
            {show.facts.map(([term, value]) => (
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

      {/* The composition. Mirrored on the alternate panels. */}
      <div className={cn("relative lg:col-span-7", flip && "lg:order-1 lg:col-start-1 lg:row-start-1")}>
        <div data-cursor="View" className="relative mx-auto aspect-[4/5] w-full max-w-[38rem] [perspective:1400px] sm:aspect-[5/5]">
          <div className="hud-corners absolute -inset-3" aria-hidden="true" />

          {/* Back layer: the desktop site. */}
          <div {...layer("screen")} className={cn("absolute top-[4%] w-[82%]", flip ? "left-0" : "right-0")}>
            <Reveal>
              <div className="img-reveal border border-line-strong bg-ink p-1 shadow-2xl shadow-black/60">
                <div className="relative aspect-[2560/1682]">
                  {project.homeScreenshot && (
                    <MaybeLive name={show.video}>
                      <Image
                        src={project.homeScreenshot}
                        alt={`The ${project.name} website on a desktop screen`}
                        fill
                        sizes="(min-width: 1024px) 32rem, 80vw"
                        quality={90}
                        className="object-cover object-top"
                      />
                    </MaybeLive>
                  )}
                </div>
              </div>
            </Reveal>
          </div>

          {/* Middle layer: the place, or the thing the site is for. */}
          <div {...layer("photo")} className={cn("absolute bottom-[2%] w-[52%]", flip ? "right-0" : "left-0")}>
            <Reveal delay={150}>
              <div data-ripple className="img-reveal relative aspect-[1040/1300] overflow-hidden border border-line-strong">
                <Image src={show.middle.src} alt={show.middle.alt} fill sizes="(min-width: 1024px) 20rem, 50vw" quality={90} className="object-cover" />
                <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink/70 to-transparent" />
                <p className="absolute bottom-3 left-3 font-mono text-[9px] tracking-[0.2em] text-bone uppercase">{show.middle.label}</p>
                {show.middle.credit && (
                  <p className="absolute top-2 right-2 bg-ink/60 px-1.5 py-0.5 font-mono text-[8px] tracking-[0.1em] text-bone-dim">{show.middle.credit}</p>
                )}
              </div>
            </Reveal>
          </div>

          {/* Front layer: the phone. */}
          <div {...layer("phone")} className={cn("absolute bottom-[-4%] w-[30%] max-w-[11rem]", flip ? "left-[6%]" : "right-[6%]")}>
            <Reveal delay={300}>
              <div className="rounded-[1.6rem] border border-line-strong bg-ink p-1.5 shadow-[0_30px_60px_-15px_rgba(0,0,0,0.9)]">
                <div className="relative aspect-[390/844] overflow-hidden rounded-[1.2rem] bg-white">
                  <Image src={show.phone} alt={show.phoneAlt} fill sizes="11rem" quality={90} className="object-cover object-top" />
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </div>
  );
}

/** The screenshot, playing a recording of the real site over it when the
 *  project has one (see LiveScreen). */
function MaybeLive({ name, children }: { name?: string; children: React.ReactNode }) {
  return name ? <LiveScreen name={name}>{children}</LiveScreen> : <>{children}</>;
}
