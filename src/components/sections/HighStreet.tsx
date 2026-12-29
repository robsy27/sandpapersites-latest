import Image from "next/image";
import { Reveal } from "@/components/ui/Reveal";
import { Frame, Eyebrow } from "@/components/premium/Frame";
import { SplitLines } from "@/components/premium/SplitLines";
import { TextLink } from "@/components/ui/TextLink";

/**
 * Who the sites are for, beside a real Whitchurch shopfront.
 *
 * The photograph is shown at about half the page width, which is where a
 * phone photograph holds its detail, and is uncovered by a rising mask as
 * it scrolls in.
 */
export function HighStreet() {
  return (
    <section id="who" className="relative py-24 sm:py-28 lg:py-36">
      <Frame>
        <div className="grid gap-14 lg:grid-cols-12 lg:items-center lg:gap-10">
          <div className="relative lg:col-span-6">
            <Reveal>
              <div className="relative">
                <div className="hud-corners absolute -inset-3" aria-hidden="true" />
                <div data-ripple className="img-reveal relative aspect-[4/3] overflow-hidden">
                  <Image
                    src="/images/graded/high-street.jpg"
                    alt="A black-and-white timber-framed building in Whitchurch with a traditional gold-lettered shopfront"
                    fill
                    sizes="(min-width: 1024px) 46vw, 100vw"
                    quality={90}
                    className="object-cover"
                  />
                </div>
                <div className="absolute -bottom-px left-0 flex items-center gap-3 bg-ink py-2 pr-4 font-mono text-[10px] tracking-[0.22em] text-bone uppercase">
                  <span aria-hidden="true" className="size-1.5 bg-accent" />
                  Whitchurch town centre
                </div>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-5 lg:col-start-8">
            <Reveal>
              <Eyebrow>Who this is for</Eyebrow>
              <SplitLines
                className="mt-7 font-display text-4xl leading-[1.02] tracking-[-0.03em] sm:text-5xl lg:text-[3.6rem]"
                lines={[
                  { text: "The businesses on", className: "font-light text-bone" },
                  { text: "your high street.", className: "font-bold text-bone" },
                ]}
              />
            </Reveal>
            <Reveal delay={140}>
              <p className="mt-8 max-w-measure text-base leading-relaxed text-mist-300 sm:text-lg">
                <TextLink href="/websites-for/cafes">Cafés</TextLink>,{" "}
                <TextLink href="/websites-for/trades">trades</TextLink>,{" "}
                <TextLink href="/websites-for/salons">salons</TextLink>, garages, instructors — the ones
                people find by searching a trade and a town. That search is the whole job, and
                it is what every site I build is pointed at.
              </p>
            </Reveal>
            <Reveal delay={200}>
              <p className="mt-5 max-w-measure text-base leading-relaxed text-mist-300">
                I’m Tom, and I <TextLink href="/about">build every site myself</TextLink>, from
                Whitchurch. If you’re still deciding, read{" "}
                <TextLink href="/guides/small-business-website-cost-uk">what a website should cost</TextLink>,
                see <TextLink href="/compare">how I compare with Wix and agencies</TextLink>, or{" "}
                <TextLink href="/getting-started">what I need from you to start</TextLink>.
              </p>
            </Reveal>
          </div>
        </div>
      </Frame>
    </section>
  );
}
