"use client";

import { useEffect, useRef } from "react";
import { loadMotion } from "@/lib/motion";
import { currentTier } from "@/lib/mode";

/**
 * The price, said slowly.
 *
 * On a desktop the price section holds still for a short stretch of scroll
 * and the sentence is set down a phrase at a time: "From", then the build
 * fee rolls up, "to build,", "then", the monthly fee rolls up, "a month."
 * Then the small print and the button, a beat of stillness, and the page
 * moves on. It is the one place the page stops talking and lets a number
 * land.
 *
 * Reads its pieces from data-piece attributes in PriceLine; the figures
 * are Odometers waiting for their cue. On a phone or tablet, or with
 * reduced motion, nothing holds and the section reveals as before.
 */
export function PricePause() {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (currentTier() !== "full") return;
    /* The stage inside the section, not the section: see PriceLine. */
    const section = ref.current?.closest<HTMLElement>("[data-price-stage]");
    if (!section) return;
    let cancelled = false;
    let undo: (() => void) | undefined;

    void loadMotion().then(({ gsap, ScrollTrigger }) => {
      if (cancelled) return;
      const pieces = gsap.utils.toArray<HTMLElement>("[data-piece]", section);
      const after = section.querySelector<HTMLElement>("[data-piece-after]");

      const ctx = gsap.context(() => {
        /* Each phrase arrives in turn. A figure lands a touch larger and
           settles, and its digits roll as it does. */
        const add = (tl: gsap.core.Timeline, piece: HTMLElement, at: string | number) => {
          const figure = piece.querySelector<HTMLElement>("[data-odometer]");
          tl.from(
            piece,
            figure ? { opacity: 0, scale: 1.18, y: 24, transformOrigin: "0% 80%" } : { opacity: 0, y: 28 },
            at,
          );
          if (figure) {
            /* Fired once: scrolling back up does not wind the digits back. */
            let rolled = false;
            tl.call(() => {
              if (rolled) return;
              rolled = true;
              figure.dispatchEvent(new Event("odometer:go"));
            }, undefined, "<0.2");
          }
        };

        /* The first phrase ("From £495") comes in while the section is
           still rising into place, so the hold never opens on an empty
           screen. */
        const lead = gsap.timeline({
          defaults: { ease: "power3.out", duration: 1 },
          scrollTrigger: { trigger: section, start: "top 80%", end: "top 20%", scrub: 0.6 },
        });
        pieces.slice(0, 2).forEach((piece, i) => add(lead, piece, i === 0 ? 0 : "-=0.4"));

        /* Then the section holds while the rest is set down. */
        const hold = gsap.timeline({
          defaults: { ease: "power3.out", duration: 1 },
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "+=90%",
            pin: true,
            scrub: 0.6,
            anticipatePin: 1,
          },
        });
        pieces.slice(2).forEach((piece, i) => add(hold, piece, i === 0 ? 0 : "-=0.45"));
        if (after) hold.from(after, { opacity: 0, y: 24 }, "-=0.2");
        /* Hold the finished sentence for a moment before letting go. */
        hold.to({}, { duration: 0.8 });
      }, section);

      ScrollTrigger.refresh();
      undo = () => ctx.revert();
    });

    return () => {
      cancelled = true;
      undo?.();
    };
  }, []);

  return <span ref={ref} hidden />;
}
