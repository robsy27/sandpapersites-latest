"use client";

import { useEffect, useRef } from "react";
import { currentTier } from "@/lib/mode";

/**
 * A divider between sections drawn from the logo: its long sweep, stretched
 * across the page, with the logo's dot riding along it as you scroll past.
 *
 * The curve is the same shape as the mark's first sweep (a low start rising
 * to a high finish), so the divider reads as the logo, not as a decoration.
 * Without motion the dot rests at the end of the curve.
 */
export function CurveDivider({ flip = false }: { flip?: boolean }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const trailRef = useRef<SVGPathElement>(null);
  const dotRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const path = pathRef.current;
    const dot = dotRef.current;
    const trail = trailRef.current;
    const wrap = wrapRef.current;
    if (!path || !dot || !trail || !wrap) return;
    const length = path.getTotalLength();

    const place = (t: number) => {
      const p = path.getPointAtLength(length * t);
      /* The curve is stretched to the page width, so the dot is placed in
         percentages and stays round rather than being stretched with it. */
      dot.style.left = `${(p.x / 1440) * 100}%`;
      dot.style.top = `${(p.y / 80) * 100}%`;
      trail.style.strokeDashoffset = String(1 - t);
    };

    if (currentTier() === "minimal") {
      place(1);
      return;
    }

    let frame = 0;
    const update = () => {
      const r = wrap.getBoundingClientRect();
      const vh = window.innerHeight;
      /* 0 when the divider enters at the bottom, 1 when it reaches the top third. */
      const t = Math.min(1, Math.max(0, (vh - r.top) / (vh * 0.75)));
      place(t);
    };
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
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

  const d = "M0 70 C 240 70, 380 66, 520 48 S 860 8, 1040 10 S 1300 12, 1440 12";

  return (
    <div ref={wrapRef} aria-hidden="true" className={flip ? "relative overflow-x-clip -scale-x-100" : "relative overflow-x-clip"}>
      <svg viewBox="0 0 1440 80" preserveAspectRatio="none" className="block h-16 w-full overflow-visible sm:h-20">
        <path ref={pathRef} d={d} stroke="rgb(236 230 218 / 0.12)" strokeWidth="1" fill="none" vectorEffect="non-scaling-stroke" />
        <path ref={trailRef} d={d} pathLength={1} strokeDasharray="1" strokeDashoffset="1" stroke="rgb(45 212 191 / 0.55)" strokeWidth="1.2" fill="none" />
      </svg>
      <span
        ref={dotRef}
        className="absolute top-[87.5%] left-0 size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent shadow-[0_0_0_8px_rgba(45,212,191,0.12),0_0_24px_rgba(45,212,191,0.6)]"
      />
    </div>
  );
}
