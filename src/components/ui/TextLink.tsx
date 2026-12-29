import Link from "next/link";
import type { ReactNode } from "react";

/**
 * A link inside a sentence. Links in the body of a page, rather than only
 * in the menus and footer, are how Google judges which pages matter and how
 * they relate, so the site's own pages are linked in prose where it reads
 * naturally.
 */
export function TextLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link
      href={href}
      className="text-bone underline decoration-accent/60 underline-offset-4 transition-colors hover:text-accent"
    >
      {children}
    </Link>
  );
}
