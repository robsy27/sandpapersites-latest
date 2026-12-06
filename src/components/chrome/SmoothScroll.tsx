"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import type Lenis from "lenis";
import { loadMotion } from "@/lib/motion";
import { isFull } from "@/lib/mode";

declare global {
  interface Window {
    __lenis?: Lenis;
  }
}

/**
 * Inertial scrolling, full tier only. Lenis drives the scroll and GSAP's
 * ticker drives Lenis, so ScrollTrigger and the scroll position stay in
 * lockstep — running them off separate clocks makes pinned sections drift.
 *
 * Phones keep native scrolling. Hijacking it there costs more than it adds:
 * it fights momentum, breaks pull-to-refresh, and most of this site's
 * visitors are on a phone.
 */
export function SmoothScroll() {
  const pathname = usePathname();

  /* Next resets the scroll position on navigation, but Lenis keeps its own
     and immediately restores it — so following a footer link from the bottom
     of one page dropped you at the bottom of the next. Reset Lenis too. */
  /* Every new page opens at the top.

     A click through to another page used to land part-way down it: the
     smooth scroller and the scroll-linked animations each keep their own
     idea of the scroll position, and whichever measured last won. So the
     reset is forced, on both the scroller and the window, and repeated
     over the next two frames and once shortly after, by which time the
     new page's pinned sections have measured themselves.

     Two exceptions: a link to a spot on a page (#section) goes to that
     spot, and the browser's Back and Forward buttons are left to restore
     where you were. */
  const fromHistory = useRef(false);
  useEffect(() => {
    const onPop = () => {
      fromHistory.current = true;
    };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  useEffect(() => {
    if (fromHistory.current) {
      fromHistory.current = false;
      return;
    }
    if (window.location.hash) return;
    const reset = () => {
      window.__lenis?.scrollTo(0, { immediate: true, force: true });
      window.scrollTo(0, 0);
    };
    reset();
    let second = 0;
    const first = requestAnimationFrame(() => {
      reset();
      second = requestAnimationFrame(reset);
    });
    const late = window.setTimeout(reset, 160);
    return () => {
      cancelAnimationFrame(first);
      cancelAnimationFrame(second);
      window.clearTimeout(late);
    };
  }, [pathname]);

  useEffect(() => {
    if (!isFull()) return;
    /* Smooth scrolling is desktop-only, so its code is fetched only here. */
    let cancelled = false;
    let undo: (() => void) | undefined;
    void Promise.all([loadMotion(), import("lenis")]).then(([{ gsap, ScrollTrigger }, { default: LenisClass }]) => {
    if (cancelled) return;
    const lenis = new LenisClass({ lerp: 0.09, wheelMultiplier: 1 });
    window.__lenis = lenis;
    lenis.on("scroll", ScrollTrigger.update);

    /* Pinned sections stretch the page after Lenis has measured it. Lenis has
       its own resize watcher but it runs on a debounced timer, which leaves a
       window where scrolling hits a stale, too-short limit. */
    const remeasure = () => lenis.resize();
    ScrollTrigger.addEventListener("refresh", remeasure);

    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    /* In-page links glide rather than jump. */
    const onClick = (event: MouseEvent) => {
      const link = (event.target as HTMLElement).closest(
        'a[href^="#"]',
      ) as HTMLAnchorElement | null;
      if (!link) return;
      const href = link.getAttribute("href");
      if (!href || href === "#") return;
      const target = document.querySelector(href);
      if (!target) return;
      event.preventDefault();
      lenis.scrollTo(target as HTMLElement, { duration: 1.4 });
    };
    document.addEventListener("click", onClick);

    undo = () => {
      document.removeEventListener("click", onClick);
      ScrollTrigger.removeEventListener("refresh", remeasure);
      gsap.ticker.remove(tick);
      lenis.destroy();
      delete window.__lenis;
    };
    });
    return () => {
      cancelled = true;
      undo?.();
    };
  }, []);

  return null;
}
