"use client";

import { useEffect, useRef } from "react";
import { loadMotion } from "@/lib/motion";
import { currentTier } from "@/lib/mode";

/**
 * Turns each panel of the work showcase into a short scroll story on
 * desktop.
 *
 * The section holds in place while you scroll, and its pieces arrive one
 * after another out of depth: the desktop site tips up from below, the
 * middle picture swings in from its side, the phone rises in front of
 * both, then the client's review (if shown) and the facts settle in. Then
 * the page moves on to the next panel, which does the same.
 *
 * It reads its pieces from data-layer attributes in WorkShowcase, so the
 * markup stays in one place. On a phone or tablet, or with reduced motion,
 * nothing is pinned and the section simply reveals as you reach it.
 */
export function ShowcaseStory() {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (currentTier() !== "full") return;
    const section = ref.current?.closest<HTMLElement>("[data-story]");
    const stages = [...(section?.querySelectorAll<HTMLElement>("[data-story-stage]") ?? [])];
    if (!section || stages.length === 0) return;
    let cancelled = false;
    let undo: (() => void) | undefined;
    void loadMotion().then(({ gsap, ScrollTrigger }) => {
    if (cancelled) return;

    const ctx = gsap.context(() => {
      /* One pinned story per panel, in page order. A mirrored panel has
         its photograph on the right, so it swings in from that side. */
      for (const stage of stages) {
        const layer = (name: string) => stage.querySelector<HTMLElement>(`[data-layer="${name}"]`);
        const flip = stage.dataset.flip === "true";
        const tl = gsap.timeline({
          defaults: { ease: "power3.out", duration: 1 },
          scrollTrigger: {
            trigger: stage,
            start: "top top",
            end: "+=140%",
            pin: stage,
            scrub: 0.8,
            anticipatePin: 1,
          },
        });

        tl.from(layer("screen"), { yPercent: 40, rotateX: 28, scale: 0.78, opacity: 0, transformOrigin: "50% 100%" })
          .from(layer("photo"), { xPercent: flip ? 45 : -45, rotateY: flip ? -26 : 26, opacity: 0, transformOrigin: flip ? "100% 50%" : "0% 50%" }, "-=0.55")
          .from(layer("phone"), { yPercent: 70, scale: 0.7, rotate: flip ? 10 : -10, opacity: 0 }, "-=0.55");
        /* Not every client has a review beside their site. */
        const quote = layer("quote");
        if (quote) tl.from(quote, { y: 40, opacity: 0 }, "-=0.4");
        tl.from(layer("facts"), { y: 30, opacity: 0 }, quote ? "-=0.6" : "-=0.4")
          /* A beat of stillness before the pin lets go. */
          .to({}, { duration: 0.6 });
      }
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
