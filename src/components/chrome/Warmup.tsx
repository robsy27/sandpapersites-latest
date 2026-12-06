"use client";

import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import imageLoader from "@/lib/image-loader";
import { pageImages, warmPaths } from "@/lib/page-images";

/* The widths next/image offers in a srcset (next.config.ts deviceSizes and
   imageSizes). Using the same list and the same `sizes` means the browser
   picks the same file here as it will on the page, so it is a cache hit. */
const WIDTHS = [256, 384, 640, 828, 1200, 1920];

const warmed = new Set<string>();

/** Fetch a page's header photo into the cache, quietly. */
function warmImage(path: string) {
  const entry = pageImages[path];
  if (!entry || warmed.has(entry.src)) return;
  warmed.add(entry.src);
  const img = new Image();
  img.decoding = "async";
  img.fetchPriority = "low";
  img.sizes = entry.sizes;
  img.srcset = WIDTHS.map((w) => `${imageLoader({ src: entry.src, width: w })} ${w}w`).join(", ");
}

/** On a slow or metered connection, fetch nothing that was not asked for. */
function canWarmEverything() {
  const c = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
  if (!c) return true;
  if (c.saveData) return false;
  return !c.effectiveType || c.effectiveType === "4g";
}

/**
 * Makes the next page feel instant, two ways.
 *
 * 1. Once the current page has fully loaded and the browser is idle, the
 *    code and the top photograph of each main page are fetched in the
 *    background, so clicking through finds them already there. Only on a
 *    good connection, and never with Data Saver on.
 * 2. The moment a pointer rests on, a finger touches, or the keyboard
 *    reaches a link to another page on the site, that page starts loading.
 *    This covers the footer and menu links, which do not prefetch on their
 *    own (a footer full of links would otherwise fetch every page).
 */
export function Warmup() {
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (!canWarmEverything()) return;
    let idle = 0;
    let timer = 0;
    const run = () => {
      for (const path of warmPaths) {
        if (path === pathname) continue;
        router.prefetch(path);
        warmImage(path);
      }
    };
    const schedule = () => {
      /* A little after load, so nothing here competes with the page itself
         or the intro. */
      timer = window.setTimeout(() => {
        idle = window.requestIdleCallback ? window.requestIdleCallback(run, { timeout: 4000 }) : window.setTimeout(run, 0);
      }, 1800);
    };
    if (document.readyState === "complete") schedule();
    else window.addEventListener("load", schedule, { once: true });
    return () => {
      window.removeEventListener("load", schedule);
      clearTimeout(timer);
      if (window.cancelIdleCallback) window.cancelIdleCallback(idle);
    };
  }, [pathname, router]);

  useEffect(() => {
    const seen = new Set<string>();
    const onIntent = (e: Event) => {
      const a = (e.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!a || a.target === "_blank" || a.hasAttribute("download")) return;
      const url = new URL(a.href, location.href);
      if (url.origin !== location.origin || url.pathname === location.pathname) return;
      /* Files rather than pages: images, the contact card, the old HTML pages. */
      if (/\.[a-z0-9]+$/i.test(url.pathname)) return;
      if (seen.has(url.pathname)) return;
      seen.add(url.pathname);
      router.prefetch(url.pathname);
      warmImage(url.pathname);
    };
    document.addEventListener("pointerover", onIntent, { passive: true });
    document.addEventListener("touchstart", onIntent, { passive: true });
    document.addEventListener("focusin", onIntent);
    return () => {
      document.removeEventListener("pointerover", onIntent);
      document.removeEventListener("touchstart", onIntent);
      document.removeEventListener("focusin", onIntent);
    };
  }, [router]);

  return null;
}
