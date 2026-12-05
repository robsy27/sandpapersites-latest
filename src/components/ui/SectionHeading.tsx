import { cn } from "@/lib/cn";
import { splitTitle } from "@/lib/splitTitle";
import { SplitLines } from "@/components/premium/SplitLines";
import { Reveal } from "./Reveal";

/**
 * Eyebrow, heading and lead, in the redesign's voice: a teal stroke and
 * spaced capitals above, the heading split into a bold and a light part at
 * its natural break with each word rising into place, and the lead below.
 *
 * A heading passed as anything other than a plain string is shown as given.
 */
export function SectionHeading({
  eyebrow,
  title,
  lead,
  tone = "dark",
  align = "left",
  as: Tag = "h2",
  className,
}: {
  eyebrow?: string;
  title: React.ReactNode;
  lead?: string;
  tone?: "dark" | "light";
  align?: "left" | "center";
  as?: "h1" | "h2";
  className?: string;
}) {
  const isDark = tone === "dark";
  const size =
    Tag === "h1"
      ? "text-4xl sm:text-5xl lg:text-6xl"
      : "text-[2.15rem] sm:text-5xl lg:text-[3.4rem]";

  return (
    <Reveal className={cn("max-w-4xl", align === "center" && "mx-auto text-center", className)}>
      {eyebrow && (
        <p
          className={cn(
            "mb-7 flex items-center gap-4 font-mono text-[10px] tracking-[0.24em] uppercase",
            align === "center" && "justify-center",
            isDark ? "text-bone-dim" : "text-ink/60",
          )}
        >
          <span aria-hidden="true" className={cn("h-px w-10", isDark ? "bg-accent" : "bg-accent-ink")} />
          {eyebrow}
        </p>
      )}
      {typeof title === "string" && isDark ? (
        <SplitLines
          as={Tag}
          className={cn("font-display leading-[1.02] tracking-[-0.035em]", size)}
          lines={splitTitle(title)}
        />
      ) : (
        <Tag
          className={cn(
            "font-display leading-[1.04] font-bold tracking-[-0.03em]",
            size,
            isDark ? "text-bone" : "text-ink",
          )}
        >
          {title}
        </Tag>
      )}
      {lead && (
        <p
          className={cn(
            "mt-7 max-w-measure text-base leading-relaxed sm:text-lg",
            align === "center" && "mx-auto",
            isDark ? "text-mist-300" : "text-mist-700",
          )}
        >
          {lead}
        </p>
      )}
    </Reveal>
  );
}
