import Image from "next/image";
import { booking, site } from "@/content/site";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { Frame, Eyebrow } from "@/components/premium/Frame";

/**
 * The closing scene on every page: a wide, graded photograph of the fields
 * outside Whitchurch at sunrise, the invitation on the left, and a small
 * card with the plain contact details on the right.
 *
 * `title` and `lead` can be overridden per page, as before.
 */
export function FinalCta({
  title = "Ready for a website that pulls its weight?",
  lead = "Tell me about your business and I’ll come back with a straight answer on cost and timescale — usually within a working day. No pitch deck, no pressure.",
}: {
  title?: string;
  lead?: string;
}) {
  return (
    <section id="get-started" data-light="warm" className="relative isolate overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <Image
          src="/images/graded/cta-oak.jpg"
          alt=""
          fill
          sizes="100vw"
          quality={80}
          className="object-cover object-[50%_40%]"
        />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-ink via-ink/80 to-ink/30" />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-ink/70" />
        <div aria-hidden="true" className="bg-grain absolute inset-0 opacity-[0.08] mix-blend-soft-light" />
      </div>

      <Frame className="py-28 sm:py-32 lg:py-44">
        <div className="grid gap-14 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Reveal>
              <Eyebrow>Get started</Eyebrow>
              <h2 className="mt-7 font-display text-4xl leading-[1.02] font-bold tracking-[-0.035em] text-bone sm:text-5xl lg:text-[4.2rem]">
                {title}
              </h2>
            </Reveal>
            <Reveal delay={140}>
              <p className="mt-7 max-w-measure text-base leading-relaxed text-mist-300 sm:text-lg">{lead}</p>
              <div className="mt-10 flex flex-col gap-3 sm:flex-row">
                <ButtonLink href="/contact" size="lg" icon="arrowRight">
                  Get in touch
                </ButtonLink>
                <ButtonLink href={booking.href} external={booking.external} variant="secondary" size="lg" icon="calendar">
                  {booking.label}
                </ButtonLink>
              </div>
            </Reveal>
          </div>

          <Reveal delay={240} className="lg:col-span-4 lg:col-start-9">
            <div className="relative border border-line-strong bg-ink/60 p-7 backdrop-blur-md">
              <p className="font-display text-lg font-medium text-bone">{site.name}</p>
              <p className="mt-1 font-mono text-[10px] tracking-[0.2em] text-bone-dim uppercase">Whitchurch, Shropshire</p>
              <ul className="mt-6 divide-y divide-line border-t border-line text-sm">
                <li>
                  <a href={`mailto:${site.email}`} className="flex min-h-12 items-center justify-between gap-3 break-words text-bone transition-colors hover:text-accent">
                    {site.email}
                    <span aria-hidden="true" className="text-accent">↗</span>
                  </a>
                </li>
                <li>
                  <a href={`tel:${site.phone}`} className="flex min-h-12 items-center justify-between gap-3 text-bone transition-colors hover:text-accent">
                    {site.phoneDisplay}
                    <span aria-hidden="true" className="text-accent">↗</span>
                  </a>
                </li>
              </ul>
            </div>
          </Reveal>
        </div>
      </Frame>
    </section>
  );
}
