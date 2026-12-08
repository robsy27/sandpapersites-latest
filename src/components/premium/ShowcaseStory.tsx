"use client";

import { useEffect, useRef } from "react";
import { loadMotion } from "@/lib/motion";
import { currentTier } from "@/lib/mode";

/**
 * Turns the Dan's Cafe showcase into a short scroll story on desktop.
 *
 * The section holds in place while you scroll, and its pieces arrive one
 * after another out of depth: the desktop site tips up from below, the
 * photograph from inside the cafe swings in from the left, the phone rises
 * in front of both, then Dan's review and the facts settle in. Then the
 * page moves on.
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
    const stage = section?.querySelector<HTMLElement>("[data-story-stage]");
    if (!section || !stage) return;
    let cancelled = false;
    let undo: (() => void) | undefined;
    void loadMotion().then(({ gsap, ScrollTrigger }) => {
    if (cancelled) return;
    const layer = (name: string) => section.querySelector<HTMLElement>(`[data-layer="${name}"]`);

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: "power3.out", duration: 1 },
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "+=140%",
          pin: stage,
          scrub: 0.8,
          anticipatePin: 1,
        },
      });

      tl.from(layer("screen"), { yPercent: 40, rotateX: 28, scale: 0.78, opacity: 0, transformOrigin: "50% 100%" })
        .from(layer("photo"), { xPercent: -45, rotateY: 26, opacity: 0, transformOrigin: "0% 50%" }, "-=0.55")
        .from(layer("phone"), { yPercent: 70, scale: 0.7, rotate: -10, opacity: 0 }, "-=0.55")
        .from(layer("quote"), { y: 40, opacity: 0 }, "-=0.4")
        .from(layer("facts"), { y: 30, opacity: 0 }, "-=0.6")
        /* A beat of stillness before the pin lets go. */
        .to({}, { duration: 0.6 });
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
