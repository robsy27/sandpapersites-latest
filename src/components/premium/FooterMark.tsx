"use client";

import { useEffect, useRef } from "react";
import { currentTier } from "@/lib/mode";

/**
 * The large logo mark at the foot of every page. On desktop its sweeps lean
 * towards the pointer and the dot follows it within the square, as if the
 * mark were watching you leave. Elsewhere it is still.
 */
export function FooterMark({ className }: { className?: string }) {
  const svgRef = useRef<SVGSVGElement>(null);
  const dotRef = useRef<SVGCircleElement>(null);
  const sweepsRef = useRef<SVGGElement>(null);

  useEffect(() => {
    if (currentTier() !== "full") return;
    const svg = svgRef.current;
    const dot = dotRef.current;
    const sweeps = sweepsRef.current;
    if (!svg || !dot || !sweeps) return;

    let tx = 0;
    let ty = 0;
    let cx = 0;
    let cy = 0;
    let frame = 0;
    let running = false;

    const onMove = (e: PointerEvent) => {
      const r = svg.getBoundingClientRect();
      const nx = (e.clientX - (r.left + r.width / 2)) / (window.innerWidth / 2);
      const ny = (e.clientY - (r.top + r.height / 2)) / (window.innerHeight / 2);
      tx = Math.max(-1, Math.min(1, nx));
      ty = Math.max(-1, Math.min(1, ny));
    };

    const loop = () => {
      cx += (tx - cx) * 0.08;
      cy += (ty - cy) * 0.08;
      dot.setAttribute("transform", `translate(${cx * 4} ${cy * 4})`);
      sweeps.setAttribute("transform", `rotate(${cx * 8} 16 16)`);
      frame = requestAnimationFrame(loop);
    };

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !running) {
        running = true;
        frame = requestAnimationFrame(loop);
      } else if (!entry.isIntersecting && running) {
        running = false;
        cancelAnimationFrame(frame);
      }
    });
    observer.observe(svg);
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return (
    <svg ref={svgRef} viewBox="0 0 32 32" fill="none" aria-hidden="true" className={className}>
      <rect x="1" y="1" width="30" height="30" rx="9" stroke="currentColor" strokeWidth="1.2" opacity="0.6" />
      <g ref={sweepsRef}>
        <path d="M7 20.5c3.4 0 4.6-3 6.6-6.2C15.2 11.7 17 9.5 20 9.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        <path d="M12 22.5c3.6 0 5.2-2.4 7.2-4.6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" opacity="0.55" />
      </g>
      <circle ref={dotRef} cx="22.5" cy="10.5" r="2" fill="currentColor" />
    </svg>
  );
}
