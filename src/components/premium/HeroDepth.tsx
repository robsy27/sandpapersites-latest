"use client";

import { useEffect, useRef } from "react";
import { currentTier } from "@/lib/mode";

/**
 * Depth in the home page photograph.
 *
 * The photograph is in two planes (scripts/hero-layers.mjs): the sky at the
 * back and the town in front, cut along the rooflines. At rest they line up
 * exactly and it is simply the photograph. As the page opens, the town
 * settles down into place in front of the sky, which is the moment the
 * picture shows it has depth. As you scroll down, the sky
 * drifts more slowly than the buildings, so the roofs slide up across the
 * clouds; on a desktop the two also lean apart a little with the pointer,
 * the town more than the sky, as if you were moving your head.
 *
 * Writes transforms onto the elements marked data-depth="sky" and
 * data-depth="town" inside the same container. Phones get the scroll drift
 * only; reduced motion gets the still photograph.
 */
export function HeroDepth() {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const tier = currentTier();
    if (tier === "minimal") return;
    const box = ref.current?.parentElement;
    const sky = box?.querySelector<HTMLElement>('[data-depth="sky"]');
    const town = box?.querySelector<HTMLElement>('[data-depth="town"]');
    if (!box || !sky || !town) return;
    const leans = tier === "full";

    let scroll = 0;
    let px = 0;
    let py = 0;
    let tx = 0;
    let ty = 0;
    let frame = 0;
    let running = false;
    /* The settle as the page opens: 1 at the start, 0 once it has landed.
       It waits for the intro to lift (none on later pages of a visit). */
    const wait = document.documentElement.classList.contains("intro-seen") ? 150 : 1150;
    const born = performance.now() + wait;
    const SETTLE = 1900;
    let arrive = 1;

    const draw = () => {
      /* Ease the pointer so the lean follows it rather than snapping. */
      px += (tx - px) * 0.08;
      py += (ty - py) * 0.08;
      const t = Math.min(1, Math.max(0, (performance.now() - born) / SETTLE));
      arrive = 1 - (1 - Math.pow(1 - t, 3));
      const h = box.offsetHeight || 1;
      const p = Math.min(1, Math.max(0, scroll / h));
      sky.style.transform = `translate3d(${(-px * 8).toFixed(2)}px, ${(p * h * 0.2 - py * 5 - arrive * 14).toFixed(2)}px, 0) scale(${(1.02 + arrive * 0.03).toFixed(4)})`;
      town.style.transform = `translate3d(${(px * 12).toFixed(2)}px, ${(p * h * 0.04 + py * 7 + arrive * 36).toFixed(2)}px, 0) scale(${(1 + arrive * 0.035).toFixed(4)})`;
      if (running && (arrive > 0 || Math.abs(tx - px) > 0.002 || Math.abs(ty - py) > 0.002)) {
        frame = requestAnimationFrame(draw);
      } else {
        frame = 0;
      }
    };
    const kick = () => {
      if (!frame && running) frame = requestAnimationFrame(draw);
    };

    const onScroll = () => {
      scroll = window.scrollY;
      kick();
    };
    const onMove = (e: PointerEvent) => {
      const r = box.getBoundingClientRect();
      tx = Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width) * 2 - 1));
      ty = Math.max(-1, Math.min(1, ((e.clientY - r.top) / r.height) * 2 - 1));
      kick();
    };
    const onLeave = () => {
      tx = 0;
      ty = 0;
      kick();
    };

    /* Only work while the photograph is on screen. */
    const observer = new IntersectionObserver(([entry]) => {
      running = entry.isIntersecting;
      if (running) {
        scroll = window.scrollY;
        kick();
      }
    });
    observer.observe(box);

    window.addEventListener("scroll", onScroll, { passive: true });
    if (leans) {
      window.addEventListener("pointermove", onMove, { passive: true });
      document.documentElement.addEventListener("pointerleave", onLeave);
    }
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return <span ref={ref} hidden />;
}
