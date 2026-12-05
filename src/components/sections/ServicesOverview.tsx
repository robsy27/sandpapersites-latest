import Link from "next/link";
import { services } from "@/content/services";
import { Reveal } from "@/components/ui/Reveal";
import { Icon } from "@/components/ui/Icon";
import { ButtonLink } from "@/components/ui/Button";
import { Frame, Eyebrow } from "@/components/premium/Frame";
import { SplitLines } from "@/components/premium/SplitLines";

/**
 * Build, host, edit — as three wide rows rather than three cards.
 *
 * They are numbered because they are a real sequence: a site is built,
 * then hosted, then edited for as long as it lives. Each row lights up
 * under the pointer and links through to the full services page.
 */
export function ServicesOverview() {
  return (
    <section id="services" className="relative py-24 sm:py-28 lg:py-36">
      <Frame>
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-7">
            <Eyebrow>What you get</Eyebrow>
            <SplitLines
              className="mt-7 font-display text-4xl leading-[1.02] tracking-[-0.03em] sm:text-5xl lg:text-[4rem]"
              lines={[
                { text: "Build, host, edit —", className: "font-light text-bone" },
                { text: "the whole thing, handled.", className: "font-bold text-bone" },
              ]}
            />
          </Reveal>
          <Reveal delay={120} className="lg:col-span-5">
            <p className="max-w-measure text-base leading-relaxed text-mist-300 sm:text-lg">
              Most small businesses don&rsquo;t want a website project. They want a
              website that exists, works and stays current. That&rsquo;s the
              three-part package.
            </p>
          </Reveal>
        </div>

        <ol className="mt-16 border-t border-line lg:mt-20">
          {services.map((service, index) => (
            <Reveal as="li" key={service.id} delay={index * 90} className="border-b border-line">
              <Link
                href="/services"
                data-cursor="Open"
                className="group relative grid gap-6 overflow-hidden py-9 sm:py-11 lg:grid-cols-12 lg:items-center lg:gap-10"
              >
                {/* The light that sweeps across the row on hover. */}
                <span
                  aria-hidden="true"
                  className="absolute inset-0 origin-left scale-x-0 bg-gradient-to-r from-accent/[0.07] via-accent/[0.03] to-transparent transition-transform duration-[900ms] ease-[var(--ease-out-expo)] group-hover:scale-x-100"
                />
                <span className="relative font-mono text-xs tracking-[0.2em] text-bone-dim lg:col-span-1">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="relative font-display text-5xl font-light tracking-[-0.04em] text-bone transition-[color,transform] duration-700 ease-[var(--ease-out-expo)] group-hover:translate-x-2 group-hover:text-accent sm:text-6xl lg:col-span-3 lg:text-7xl">
                  {service.title}
                </h3>
                <p className="relative max-w-md text-base leading-relaxed text-mist-300 lg:col-span-4">
                  {service.summary}
                </p>
                <ul className="relative space-y-2 lg:col-span-3">
                  {service.details.slice(0, 3).map((detail) => (
                    <li key={detail} className="flex gap-3 text-sm leading-relaxed text-mist-400">
                      <Icon name="check" className="mt-1 size-3.5 shrink-0 text-accent" />
                      {detail}
                    </li>
                  ))}
                </ul>
                <span
                  aria-hidden="true"
                  className="relative hidden justify-self-end text-bone-dim transition-all duration-500 ease-[var(--ease-out-expo)] group-hover:rotate-45 group-hover:text-accent lg:col-span-1 lg:block"
                >
                  <svg viewBox="0 0 24 24" fill="none" className="size-8">
                    <path d="M6 18L18 6M9 6h9v9" stroke="currentColor" strokeWidth="1.2" />
                  </svg>
                </span>
              </Link>
            </Reveal>
          ))}
        </ol>

        <Reveal delay={120} className="mt-12">
          <ButtonLink href="/services" variant="secondary" icon="arrowRight">
            See everything that&rsquo;s included
          </ButtonLink>
        </Reveal>
      </Frame>
    </section>
  );
}
