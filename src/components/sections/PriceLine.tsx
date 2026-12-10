import { plans } from "@/content/pricing";
import { Reveal } from "@/components/ui/Reveal";
import { Odometer } from "@/components/premium/Odometer";
import { ButtonLink } from "@/components/ui/Button";
import { Frame, Eyebrow } from "@/components/premium/Frame";
import { PricePause } from "@/components/premium/PricePause";

/**
 * The price, said once and said big.
 *
 * On a desktop the section holds still while the sentence is set down a
 * phrase at a time (PricePause). Each data-piece is one phrase; the two
 * figures roll up as they land.
 *
 * Figures come from content/pricing.ts, the only place prices live.
 */
export function PriceLine() {
  const starter = plans[0];
  if (!starter) return null;

  return (
    <section id="price" data-light="teal" className="relative border-y border-line">
      {/* The stage that PricePause holds in place. It is a child of the
          section, never the section itself: holding something wraps it in
          a spacer, and if that were the section, leaving the page would
          make React look for the section where it no longer is. */}
      <div data-price-stage className="relative py-24 sm:py-28 lg:py-32 full:flex full:min-h-[100svh] full:items-center">
      <PricePause />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_80%_at_50%_100%,rgba(45,212,191,0.08),transparent_70%)]" />
      <Frame className="relative full:w-full">
        <Reveal>
          <Eyebrow>What it costs</Eyebrow>
        </Reveal>
        <Reveal delay={80}>
          <p className="mt-8 max-w-5xl font-display text-4xl leading-[1.05] font-light tracking-[-0.035em] text-bone sm:text-6xl lg:text-[5.2rem]">
            <span data-piece className="inline-block">From</span>{" "}
            <span data-piece className="inline-block">
              <Odometer value={starter.initialFee} waitForCue className="font-bold text-accent tabular-nums" />
            </span>{" "}
            <span data-piece className="inline-block">to build,</span>{" "}
            <span data-piece className="inline-block">then</span>{" "}
            <span data-piece className="inline-block">
              <Odometer value={starter.monthlyFee} waitForCue className="font-bold text-accent tabular-nums" />
            </span>{" "}
            <span data-piece className="inline-block">a month.</span>
          </p>
        </Reveal>
        <Reveal delay={180}>
          <div data-piece-after className="mt-10 flex flex-col gap-8 border-t border-line pt-8 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-xl text-base leading-relaxed text-mist-300">
              Two packages, three clear fees, and edits quoted before any work
              starts. No retainer, no contract.
            </p>
            <ButtonLink href="/services" size="lg" icon="arrowRight" className="shrink-0">
              See the full pricing
            </ButtonLink>
          </div>
        </Reveal>
      </Frame>
      </div>
    </section>
  );
}
