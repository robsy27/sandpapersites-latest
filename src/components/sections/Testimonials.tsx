import { testimonials } from "@/content/testimonials";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { Frame, Eyebrow } from "@/components/premium/Frame";
import { googleRating, site } from "@/content/site";
import { projects } from "@/content/portfolio";

/**
 * The reviews that are not already shown beside their client's site in the
 * home page showcase (Dan's is), each set as one large quote, with the
 * Google rating above.
 *
 * Quotes come only from content/testimonials.ts and are shown exactly as
 * written, each linked to where it was posted.
 *
 * This is the quiet stretch of the home page, on purpose: nothing moves,
 * the quotes simply fade in slowly with room around them, so the sunrise
 * in the closing section that follows has stillness to rise out of.
 */
export function Testimonials() {
  const besideTheirSite = new Set(projects.filter((p) => p.showcase?.quote).map((p) => p.slug));
  const others = testimonials.filter((t) => !t.project || !besideTheirSite.has(t.project));
  if (others.length === 0) return null;

  return (
    <section id="testimonials" className="relative py-24 sm:py-32 lg:py-48">
      <Frame>
        <Reveal calm className="flex flex-wrap items-end justify-between gap-6">
          <Eyebrow>Client feedback</Eyebrow>
          {site.social.google && (
            <a
              href={site.social.google}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-3 font-mono text-[10px] tracking-[0.2em] text-bone-dim uppercase transition-colors hover:text-accent"
            >
              <span className="flex text-accent" aria-hidden="true">
                {Array.from({ length: 5 }, (_, i) => (
                  <Icon key={i} name="star" className="size-3.5" />
                ))}
              </span>
              {googleRating.score} on Google · {googleRating.count} reviews
            </a>
          )}
        </Reveal>

        <ul className="mt-12 space-y-16">
          {others.map((testimonial, index) => (
            <li key={testimonial.name + index}>
              <Reveal calm delay={200}>
                <figure className="grid gap-8 border-t border-line pt-12 lg:grid-cols-12">
                  <span aria-hidden="true" className="font-display text-8xl leading-[0.7] font-light text-accent lg:col-span-1">
                    &ldquo;
                  </span>
                  <div className="lg:col-span-10">
                    <blockquote className="font-display text-2xl leading-[1.4] font-light tracking-[-0.015em] text-bone sm:text-3xl lg:text-[2.35rem]">
                      {testimonial.quote}
                    </blockquote>
                    <figcaption className="mt-10 flex flex-wrap items-end justify-between gap-4">
                      <span>
                        <span className="block font-display text-lg font-medium text-bone">{testimonial.name}</span>
                        <span className="mt-1 block font-mono text-[10px] tracking-[0.2em] text-bone-dim uppercase">
                          {testimonial.role}
                        </span>
                      </span>
                      {testimonial.sourceUrl && (
                        <a
                          href={testimonial.sourceUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-11 items-center gap-2 font-mono text-[10px] tracking-[0.2em] text-accent uppercase transition-colors hover:text-bone"
                        >
                          {testimonial.sourceLabel ?? "Read the original"}
                          <Icon name="external" className="size-3.5" />
                        </a>
                      )}
                    </figcaption>
                  </div>
                </figure>
              </Reveal>
            </li>
          ))}
        </ul>
      </Frame>
    </section>
  );
}
