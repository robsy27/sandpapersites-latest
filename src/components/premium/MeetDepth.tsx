"use client";

import { useEffect, useRef } from "react";
import { currentTier } from "@/lib/mode";

/**
 * Moves the three planes of the "You deal with me" section as it passes:
 * the line behind Tom drifts left, the line in front drifts right, and Tom
 * rises slightly between them. The further apart the speeds, the deeper it
 * reads, so they are kept modest: enough to see, not enough to notice as
 * an effect.
 *
 * Runs on phones too (three transforms, only while on screen). With reduced
 * motion everything stays where the layout puts it.
 */
export function MeetDepth() {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (currentTier() === "minimal") return;
    const section = ref.current?.closest<HTMLElement>("section");
    const back = section?.querySelector<HTMLElement>('[data-meet="back"]');
    const front = section?.querySelector<HTMLElement>('[data-meet="front"]');
    const tom = section?.querySelector<HTMLElement>('[data-meet="tom"]');
    if (!section || !back || !front || !tom) return;

    let frame = 0;
    let visible = false;
    const draw = () => {
      frame = 0;
      const r = section.getBoundingClientRect();
      const vh = window.innerHeight;
      /* -1 as the section's top enters at the bottom, +1 as its bottom
         leaves at the top; 0 when it is centred. */
      const p = Math.max(-1, Math.min(1, ((vh - r.top) / (vh + r.height)) * 2 - 1));
      /* The words are centred by their own class; this slides them from there. */
      back.style.transform = `translate3d(${(-p * 7).toFixed(2)}vw, 0, 0)`;
      front.style.transform = `translate3d(${(p * 7).toFixed(2)}vw, 0, 0)`;
      tom.style.transform = `translate3d(0, ${(p * -4).toFixed(2)}%, 0)`;
    };
    const onScroll = () => {
      if (visible && !frame) frame = requestAnimationFrame(draw);
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) onScroll();
    });
    observer.observe(section);
    draw();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return <span ref={ref} hidden />;
}
