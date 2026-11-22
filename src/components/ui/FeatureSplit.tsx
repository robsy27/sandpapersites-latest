import { cn } from "@/lib/cn";
import { Section } from "./Section";
import { SectionHeading } from "./SectionHeading";
import { Reveal } from "./Reveal";

/**
 * A section with words on one side and a picture on the other.
 *
 * It exists because a full-width photographic band is the wrong shape for
 * most of the photographs this site has. A band 1900 pixels across and
 * 400 tall needs an image roughly 3800 pixels wide to look sharp on a
 * high-density screen. A phone photograph, cut down to a strip, gives it
 * 1500 — so it is stretched, and it shows: soft detail and visible
 * compression blocks. Here the picture is shown at around 560 pixels
 * across, where the same file has a good deal to spare.
 *
 * On narrow screens it stacks, words first.
 */
export function FeatureSplit({
  tone = "deep",
  eyebrow,
  title,
  body,
  side = "right",
  className,
  children,
}: {
  tone?: "navy" | "deep" | "raised" | "light";
  eyebrow: string;
  title: string;
  body: string;
  /** Which side the picture sits on at large widths. */
  side?: "left" | "right";
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <Section tone={tone} className={className}>
      <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <div className={cn(side === "left" && "lg:order-2")}>
          <SectionHeading eyebrow={eyebrow} title={title} lead={body} />
        </div>
        <Reveal delay={100} className={cn(side === "left" && "lg:order-1")}>
          {children}
        </Reveal>
      </div>
    </Section>
  );
}
