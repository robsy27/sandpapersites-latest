"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { currentTier } from "@/lib/mode";
import { play } from "@/lib/sound";

/**
 * Moving between pages: a dark panel with the logo mark sweeps up over the
 * page, the next page loads underneath it, and the panel carries on up and
 * away. About 0.8 seconds in all.
 *
 * It works by catching clicks on links to other pages of this site before
 * Next's own link handler sees them, playing the cover, then navigating.
 * Next skips a click that has already been handled, so there is no double
 * navigation. Anything unusual (a new tab, a download, a modifier key, a
 * link to another site, a link to a spot on the same page) is left alone,
 * and reduced motion skips the whole thing.
 */
export function PageTransition() {
  const router = useRouter();
  const pathname = usePathname();
  const [phase, setPhase] = useState<"idle" | "cover" | "reveal">("idle");
  const fallback = useRef(0);

  useEffect(() => {
    if (currentTier() === "minimal") return;

    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const link = (e.target as Element).closest<HTMLAnchorElement>("a[href]");
      if (!link || link.target || link.hasAttribute("download")) return;
      const url = new URL(link.href, location.href);
      if (url.origin !== location.origin) return;
      if (url.pathname === location.pathname) return;
      if (/\.(html|pdf|xml|txt)$/.test(url.pathname)) return;

      e.preventDefault();
      play("whoosh");
      setPhase("cover");
      window.setTimeout(() => router.push(url.pathname + url.search + url.hash), 420);
      window.clearTimeout(fallback.current);
      fallback.current = window.setTimeout(() => setPhase("idle"), 3000);
    };

    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, [router]);

  /* The new page has rendered under the cover: lift it away. Done by
     adjusting state during render, so there is no extra effect pass. */
  const [renderedPath, setRenderedPath] = useState(pathname);
  if (renderedPath !== pathname) {
    setRenderedPath(pathname);
    if (phase === "cover") setPhase("reveal");
  }

  useEffect(() => {
    if (phase !== "reveal") return;
    window.clearTimeout(fallback.current);
    const done = window.setTimeout(() => setPhase("idle"), 760);
    return () => window.clearTimeout(done);
  }, [phase]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[150] flex items-center justify-center bg-ink"
      style={{
        clipPath:
          phase === "cover"
            ? "inset(0 0 0 0)"
            : phase === "reveal"
              ? "inset(0 0 100% 0)"
              : "inset(100% 0 0 0)",
        transition:
          phase === "idle" ? "none" : "clip-path 700ms cubic-bezier(0.76, 0, 0.24, 1)",
      }}
    >
      <svg viewBox="0 0 32 32" fill="none" className="size-12 text-accent">
        <path d="M7 20.5c3.4 0 4.6-3 6.6-6.2C15.2 11.7 17 9.5 20 9.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <path d="M12 22.5c3.6 0 5.2-2.4 7.2-4.6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" opacity="0.55" />
        <circle cx="22.5" cy="10.5" r="2.25" fill="currentColor" />
      </svg>
    </div>
  );
}
