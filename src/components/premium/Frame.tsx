import { cn } from "@/lib/cn";

/** The page's width and side margins, shared by the header and every section. */
export function Frame({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <div className={cn("mx-auto w-full max-w-[96rem] px-5 sm:px-8 lg:px-12", className)}>{children}</div>
  );
}

/** The small label above a heading: a teal stroke, then spaced capitals. */
export function Eyebrow({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <p
      className={cn(
        "flex items-center gap-4 font-mono text-[10px] tracking-[0.24em] text-bone-dim uppercase",
        className,
      )}
    >
      <span aria-hidden="true" className="h-px w-10 bg-accent" />
      {children}
    </p>
  );
}
