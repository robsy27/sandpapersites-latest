"use client";

import { useEffect, useRef } from "react";
import { currentTier } from "@/lib/mode";

/**
 * The sun comes up as you reach the end of the page.
 *
 * Sits inside the closing section and writes one number, --sun, onto it:
 * 0 when the section's top edge is just entering the bottom of the screen,
 * 1 once it has risen most of the way up. The section's light layers read
 * that number (see FinalCta), so the real photograph of the fields starts
 * in the blue before dawn and warms to sunrise as you arrive. Once it is
 * up, it stays up: the last thing on every page is morning.
 *
 * Only opacity and transform change, so it costs the browser almost
 * nothing. Without scripts, and with reduced motion, --sun stays at its
 * default of 1 and the picture is simply at sunrise.
 */
export function Sunrise() {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (currentTier() === "minimal") return;
    const section = ref.current?.closest<HTMLElement>("section");
    if (!section) return;

    let frame = 0;
    let shown = -1;
    const update = () => {
      frame = 0;
      const top = section.getBoundingClientRect().top;
      const vh = window.innerHeight;
      /* Starts as the section enters, done by the time its top is a fifth
         of the way down the screen. Eased, so the light arrives slowly and
         then settles rather than stopping dead. */
      const t = Math.min(1, Math.max(0, (vh - top) / (vh * 0.8)));
      const sun = t * t * (3 - 2 * t);
      if (Math.abs(sun - shown) < 0.002) return;
      shown = sun;
      section.style.setProperty("--sun", sun.toFixed(3));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return <span ref={ref} hidden />;
}
