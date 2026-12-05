import { plans } from "@/content/pricing";
import { Reveal } from "@/components/ui/Reveal";
import { Odometer } from "@/components/premium/Odometer";
import { ButtonLink } from "@/components/ui/Button";
import { Frame, Eyebrow } from "@/components/premium/Frame";

/**
 * The price, said once and said big.
 *
 * Figures come from content/pricing.ts, the only place prices live.
 */
export function PriceLine() {
  const starter = plans[0];
  if (!starter) return null;

  return (
    <section id="price" data-light="teal" className="relative border-y border-line py-24 sm:py-28 lg:py-32">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_80%_at_50%_100%,rgba(45,212,191,0.08),transparent_70%)]" />
      <Frame className="relative">
        <Reveal>
          <Eyebrow>What it costs</Eyebrow>
        </Reveal>
        <Reveal delay={80}>
          <p className="mt-8 max-w-5xl font-display text-4xl leading-[1.05] font-light tracking-[-0.035em] text-bone sm:text-6xl lg:text-[5.2rem]">
            From{" "}
            <Odometer value={starter.initialFee} className="font-bold text-accent tabular-nums" />{" "}
            to build, then{" "}
            <Odometer value={starter.monthlyFee} className="font-bold text-accent tabular-nums" />{" "}
            a month.
          </p>
        </Reveal>
        <Reveal delay={180}>
          <div className="mt-10 flex flex-col gap-8 border-t border-line pt-8 sm:flex-row sm:items-center sm:justify-between">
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
    </section>
  );
}
