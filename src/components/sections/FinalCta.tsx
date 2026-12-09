import Image from "next/image";
import { booking, site } from "@/content/site";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { Frame, Eyebrow } from "@/components/premium/Frame";
import { Sunrise } from "@/components/premium/Sunrise";

/**
 * The closing scene on every page: a wide, graded photograph of the fields
 * outside Whitchurch at sunrise, the invitation on the left, and a small
 * card with the plain contact details on the right. As you scroll down to
 * it the light comes up, from blue before dawn to sunrise (see Sunrise),
 * and holds there.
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
    <section
      id="get-started"
      data-light="warm"
      className="relative isolate overflow-hidden [--sun:1]"
    >
      <Sunrise />
      <div className="absolute inset-0 -z-10">
        <Image
          src="/images/graded/cta-oak.jpg"
          alt=""
          fill
          sizes="100vw"
          quality={80}
          className="object-cover object-[50%_40%]"
        />
        {/* Before dawn: the whole field sits in deep blue. It lifts as the
            sun comes up (--sun, written by Sunrise). */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[#060b18] mix-blend-multiply"
          style={{ opacity: "calc((1 - var(--sun)) * 0.78)" }}
        />
        {/* Keep the words on the left readable whatever the light does. */}
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-ink via-ink/75 to-ink/10" />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink via-ink/10 to-ink/40" />
        {/* The warmth spreading along the horizon and catching the frost.
            Gentler on a phone, where the horizon sits behind the words. */}
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-[calc(var(--sun)*0.45)] mix-blend-soft-light lg:opacity-[var(--sun)]"
          style={{
            background:
              "linear-gradient(to bottom, transparent 4%, rgba(255,160,96,0.9) 22%, rgba(255,186,130,0.45) 40%, transparent 70%)",
          }}
        />
        {/* The light itself, rising a little as it brightens. On a desktop
            it sits low behind the line of trees on the right, clear of the
            words; on a phone, where the words fill the width, it sits up in
            the sky above them. */}
        <div
          aria-hidden="true"
          className="absolute inset-0 mix-blend-screen will-change-[opacity,transform] lg:hidden"
          style={{
            opacity: "var(--sun)",
            transform: "translate3d(0, calc((1 - var(--sun)) * 10%), 0)",
            background:
              "radial-gradient(ellipse 90% 12% at 70% 4%, rgba(255,170,104,0.42), rgba(255,150,90,0.14) 60%, transparent 100%)",
          }}
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 hidden mix-blend-screen will-change-[opacity,transform] lg:block"
          style={{
            opacity: "var(--sun)",
            transform: "translate3d(0, calc((1 - var(--sun)) * 18%), 0)",
            background:
              "radial-gradient(ellipse 9% 8% at 76% 22%, rgba(255,226,180,0.85), rgba(255,190,120,0.35) 55%, transparent 100%), radial-gradient(ellipse 28% 20% at 74% 23%, rgba(255,170,100,0.45), transparent 75%), radial-gradient(ellipse 60% 18% at 70% 26%, rgba(255,150,90,0.22), transparent 80%)",
          }}
        />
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
