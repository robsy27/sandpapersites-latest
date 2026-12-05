import { promises, testimonials } from "@/content/testimonials";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { Frame, Eyebrow } from "@/components/premium/Frame";
import { SplitLines } from "@/components/premium/SplitLines";

/**
 * Real reviews, set large, then the six promises a client can hold me to.
 *
 * Quotes come only from content/testimonials.ts and are shown exactly as
 * written, each linked to where it was posted.
 */
export function Testimonials() {
  return (
    <section id="testimonials" className="relative py-24 sm:py-28 lg:py-36">
      <Frame>
        {testimonials.length > 0 && (
          <>
            <Reveal>
              <Eyebrow>Client feedback</Eyebrow>
            </Reveal>
            <ul className="mt-12 grid gap-px border-y border-line bg-line lg:grid-cols-2">
              {testimonials.map((testimonial, index) => (
                <li key={testimonial.name + index} className="bg-ink">
                  <Reveal delay={index * 120} className="h-full">
                  <figure className="flex h-full flex-col py-10 lg:px-10">
                    <span aria-hidden="true" className="font-display text-7xl leading-none font-light text-accent">
                      &ldquo;
                    </span>
                    <blockquote className="mt-2 flex-1 font-display text-xl leading-[1.45] font-light tracking-[-0.01em] text-bone sm:text-2xl">
                      {testimonial.quote}
                    </blockquote>
                    <figcaption className="mt-10 flex flex-wrap items-end justify-between gap-4 border-t border-line pt-6">
                      <span>
                        <span className="block font-display text-base font-medium text-bone">{testimonial.name}</span>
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
                  </figure>
                  </Reveal>
                </li>
              ))}
            </ul>
          </>
        )}

        <div className="mt-24 grid gap-12 lg:mt-32 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <Eyebrow>What you can count on</Eyebrow>
            <SplitLines
              className="mt-7 font-display text-4xl leading-[1.02] tracking-[-0.03em] sm:text-5xl"
              lines={[
                { text: "Six things", className: "font-light text-bone" },
                { text: "I'll put in writing.", className: "font-bold text-bone" },
              ]}
            />
            <p className="mt-7 max-w-measure text-base leading-relaxed text-mist-300">
              Every review above is real and linked to where it was posted. Here
              is what I commit to on top of them — hold me to all of it.
            </p>
          </Reveal>

          <ul className="grid gap-x-10 sm:grid-cols-2 lg:col-span-7">
            {promises.map((promise, index) => (
              <Reveal as="li" key={promise.title} delay={(index % 2) * 90} className="border-t border-line py-7">
                <div className="flex items-start gap-4">
                  <Icon name={promise.icon} className="mt-1 size-4 shrink-0 text-accent" />
                  <div>
                    <h3 className="font-display text-lg font-medium text-bone">{promise.title}</h3>
                    <p className="mt-2 text-[0.9375rem] leading-relaxed text-mist-400">{promise.body}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </Frame>
    </section>
  );
}
