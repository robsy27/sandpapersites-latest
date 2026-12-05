import { cn } from "@/lib/cn";
import { Container } from "./Container";
import { GhostWord } from "./GhostWord";

type Tone = "navy" | "deep" | "light" | "raised";

/**
 * The redesign's tones. The page's own atmosphere (fixed light, haze and
 * dust) shows through `navy`, so most sections are see-through; `deep` and
 * `raised` lay a faint panel over it with hairlines top and bottom, which
 * is how one section is told from the next; `light` is a bone-white panel
 * for the rare place a bright break helps.
 */
const tones: Record<Tone, string> = {
  navy: "text-mist-200",
  deep: "border-y border-line bg-ink-2/60 text-mist-200",
  raised: "border-y border-line bg-ink-2/85 text-mist-200",
  light: "bg-bone text-ink",
};

export function Section({
  id,
  ghost,
  ghostAt = "right",
  tone = "navy",
  className,
  containerClassName,
  children,
  decoration,
}: {
  id?: string;
  ghost?: string;
  ghostAt?: "right" | "left" | "centre";
  tone?: Tone;
  className?: string;
  containerClassName?: string;
  decoration?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <section
      id={id}
      className={cn("relative py-20 sm:py-24 lg:py-32", tones[tone], ghost && "overflow-hidden", className)}
    >
      {ghost && (
        <GhostWord position={ghostAt} className={tone === "light" ? "text-ink/[0.05]" : undefined}>
          {ghost}
        </GhostWord>
      )}
      {decoration}
      <Container className={cn("relative", containerClassName)}>{children}</Container>
    </section>
  );
}
