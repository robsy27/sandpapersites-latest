import Image from "next/image";
import { getProject } from "@/content/portfolio";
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

  return (
    <section id="work" className="relative overflow-hidden border-y border-line bg-ink-2/80 py-24 sm:py-28 lg:py-36">
      <Frame>
        <div className="grid gap-16 lg:grid-cols-12 lg:items-center lg:gap-10">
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
              <dl className="mt-10 grid grid-cols-2 gap-px border border-line bg-line">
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
            <div className="relative mx-auto aspect-[4/5] w-full max-w-[38rem] sm:aspect-[5/5]">
              <div className="hud-corners absolute -inset-3" aria-hidden="true" />

              {/* Back layer: the desktop site. */}
              <div data-parallax="10" className="absolute top-[4%] right-0 w-[82%]">
                <Reveal>
                  <div className="img-reveal border border-line-strong bg-ink p-1 shadow-2xl shadow-black/60">
                    <div className="relative aspect-[2560/1682]">
                      <Image
                        src="/images/hero-screen-danscafe.jpg"
                        alt="The Dan's Cafe website on a desktop screen"
                        fill
                        sizes="(min-width: 1024px) 32rem, 80vw"
                        quality={90}
                        className="object-cover object-top"
                      />
                    </div>
                  </div>
                </Reveal>
              </div>

              {/* Middle layer: inside the cafe. */}
              <div data-parallax="4" className="absolute bottom-[2%] left-0 w-[52%]">
                <Reveal delay={150}>
                  <div className="img-reveal relative aspect-[1040/1300] overflow-hidden border border-line-strong">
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
              <div data-parallax="-8" className="absolute right-[6%] bottom-[-4%] w-[30%] max-w-[11rem]">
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
