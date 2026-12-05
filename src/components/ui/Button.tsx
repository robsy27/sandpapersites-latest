import Link from "next/link";
import { cn } from "@/lib/cn";
import { Icon, type IconName } from "./Icon";

type Variant = "primary" | "secondary" | "ghost" | "light";
type Size = "md" | "lg";

/* Every target clears 44px height; focus ring is never removed. */
const base =
  "group/btn inline-flex items-center justify-center gap-3 rounded-none font-mono uppercase " +
  "tracking-[0.16em] transition-[background-color,border-color,color,transform] duration-300 ease-out " +
  "cursor-pointer select-none " +
  "focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-accent " +
  "disabled:cursor-not-allowed disabled:opacity-50 touch-manipulation";

/* Square edges and small spaced capitals: the redesign's engineered look.
   Teal stays the call to action; everything else is hairline and bone. */
const variants: Record<Variant, string> = {
  primary:
    "bg-accent text-ink hover:bg-bone active:scale-[0.98]",
  secondary:
    "border border-line-strong bg-ink/30 text-bone backdrop-blur-sm " +
    "hover:border-accent hover:text-accent active:scale-[0.98]",
  ghost:
    "text-bone-dim hover:text-accent active:scale-[0.98]",
  light:
    "border border-navy-900/20 bg-white text-navy-900 " +
    "hover:border-navy-900/50 active:scale-[0.98]",
};

const sizes: Record<Size, string> = {
  md: "min-h-11 px-5 text-[11px]",
  lg: "min-h-13 px-7 text-xs",
};

type CommonProps = {
  variant?: Variant;
  size?: Size;
  className?: string;
  icon?: IconName;
  children: React.ReactNode;
};

export function ButtonLink({
  href,
  external,
  variant = "primary",
  size = "md",
  className,
  icon,
  children,
}: CommonProps & { href: string; external?: boolean }) {
  const classes = cn(base, variants[variant], sizes[size], className);
  const content = (
    <>
      {children}
      {icon && (
        <Icon
          name={icon}
          className="size-4 shrink-0 transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover/btn:translate-x-1"
        />
      )}
    </>
  );

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={classes}
        data-magnetic
      >
        {content}
      </a>
    );
  }

  return (
    <Link href={href} className={classes} data-magnetic>
      {content}
    </Link>
  );
}

export function Button({
  variant = "primary",
  size = "md",
  className,
  icon,
  children,
  ...props
}: CommonProps & React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      data-magnetic
      className={cn(base, variants[variant], sizes[size], className)}
      {...props}
    >
      {children}
      {icon && (
        <Icon
          name={icon}
          className="size-4 shrink-0 transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover/btn:translate-x-1"
        />
      )}
    </button>
  );
}
