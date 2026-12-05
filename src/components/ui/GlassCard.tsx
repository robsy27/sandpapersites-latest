import { cn } from "@/lib/cn";

/**
 * Frosted-glass surface for dark sections.
 *
 * Relies on the ambient background showing through, so it is only used on
 * navy tones — over a flat light panel there is nothing to frost and it
 * just looks murky.
 *
 * `active` is the lit state: a brighter pane, an accent rim and a soft glow.
 */
export function glassSurface({
  active = false,
  interactive = false,
}: { active?: boolean; interactive?: boolean } = {}) {
  return cn(
    "border backdrop-blur-md transition-[border-color,background-color,box-shadow] duration-500 ease-[var(--ease-out-expo)]",
    // Base pane: a faint panel with a hairline edge
    "border-line bg-ink-2/60",
    interactive && "hover:border-line-strong hover:bg-ink-2/90",
    active && "border-accent/60 bg-ink-2 shadow-[0_20px_60px_-25px_rgba(45,212,191,0.35)]",
  );
}

export function GlassCard({
  active = false,
  interactive = false,
  className,
  children,
}: {
  active?: boolean;
  interactive?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={cn(glassSurface({ active, interactive }), className)}>
      {children}
    </div>
  );
}
