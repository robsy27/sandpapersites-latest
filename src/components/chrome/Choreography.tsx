"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { loadMotion } from "@/lib/motion";
import { currentTier } from "@/lib/mode";

/**
 * Scroll choreography, tiered.
 *
 * Mounted once and applied from here rather than wired into each section,
 * so adding a section needs no animation code and there is one place to
 * tune the whole site's feel.
 *
 * Three treatments:
 *
 *   recede   — a section eases back as it leaves the top of the viewport:
 *              it drifts up, shrinks a little and fades. This is the effect
 *              that makes the page feel like a stack of panes rather than a
 *              scrolling document, and it is the one carried over from the
 *              reference.
 *
 *   rise     — the next section comes up to meet you, so the join between
 *              two sections has a direction.
 *
 *   parallax — anything marked data-parallax drifts against the scroll.
 *              Used on section media so images sit on a different plane to
 *              the text beside them.
 *
 * Tiering. Parallax runs on phones too — it is one transform per element and
 * it is most of the perceived richness. Recede and rise do not: they animate
 * whole sections at once, and on a phone the viewport is short enough that a
 * section would be mid-fade for most of the time it is on screen, which reads
 * as content that will not settle rather than as polish. Reduced motion gets
 * nothing at all.
 *
 * No blur. The reference blurs sections on exit and it looks superb, but a
 * blur filter over a full-width section is composited every frame and it
 * drops frames on ordinary laptops — which is most of the audience here.
 * Opacity, scale and translate are all handled by the compositor and cost
 * effectively nothing.
 */
export function Choreography() {
  const pathname = usePathname();

  useEffect(() => {
    const tier = currentTier();
    /* Parallax is desktop-only; nothing else here needs the library. */
    if (tier !== "full") return;
    let cancelled = false;
    let undo: (() => void) | undefined;
    void loadMotion().then(({ gsap, ScrollTrigger }) => {
    if (cancelled) return;
    const ctx = gsap.context(() => {
      /* The section-by-section shrink and fade that used to run here was
         removed in the redesign: it left every section half transparent
         while you read it. Depth now comes from parallax on individual
         layers, below, and from the reveals each section runs itself. */
      if (tier !== "full") return;

      gsap.utils
        .toArray<HTMLElement>("[data-parallax]")
        .forEach((element) => {
          const depth = Number(element.dataset.parallax) || 12;
          gsap.fromTo(
            element,
            { yPercent: depth },
            {
              yPercent: -depth,
              ease: "none",
              scrollTrigger: {
                trigger: element,
                start: "top bottom",
                end: "bottom top",
                scrub: 0.8,
              },
            },
          );
        });
    });

    ScrollTrigger.refresh();
    undo = () => ctx.revert();
    });
    return () => {
      cancelled = true;
      undo?.();
    };
  }, [pathname]);

  return null;
}
