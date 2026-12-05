import { cn } from "@/lib/cn";

/** Surface card. `tone` matches the section background it sits on. */
export function Card({
  tone = "dark",
  interactive = false,
  className,
  children,
}: {
  tone?: "dark" | "light";
  interactive?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      data-tilt={interactive ? "" : undefined}
      className={cn(
        "relative border p-6 transition-[border-color,background-color,transform] duration-500 ease-[var(--ease-out-expo)] sm:p-8",
        tone === "dark" ? "border-line bg-ink-2/70" : "border-ink/10 bg-white",
        interactive &&
          (tone === "dark"
            ? "hover:-translate-y-1 hover:border-accent/60 hover:bg-ink-2"
            : "hover:-translate-y-1 hover:border-accent-ink/40"),
        className,
      )}
    >
      {children}
    </div>
  );
}
