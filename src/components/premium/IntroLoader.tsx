"use client";

import { useEffect, useRef } from "react";

/**
 * The one-second intro: the logo mark draws itself, a counter runs to 100
 * along a hairline, and the whole panel lifts away.
 *
 * Its timing lives in CSS (globals.css, "Intro"), so it leaves on schedule
 * even if this script is late or never runs. The script only adds the
 * counter and records that the intro has been seen this visit; the inline
 * head script reads that record and hides the intro on every page after
 * the first.
 */
export function IntroLoader() {
  const countRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    try {
      sessionStorage.setItem("sps-intro", "1");
    } catch {
      /* Private mode or blocked storage: the intro simply plays again. */
    }

    const node = countRef.current;
    if (!node) return;
    const root = document.documentElement;
    if (root.classList.contains("intro-seen")) return;

    const duration = 560;
    const start = performance.now();
    let frame = 0;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      node.textContent = String(Math.round(eased * 100)).padStart(2, "0");
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <div
      aria-hidden="true"
      className="intro pointer-events-none fixed inset-0 z-[200] flex flex-col items-center justify-center bg-ink"
    >
      <svg
        viewBox="0 0 32 32"
        fill="none"
        className="intro-mark size-14 text-accent"
      >
        <path
          d="M7 20.5c3.4 0 4.6-3 6.6-6.2C15.2 11.7 17 9.5 20 9.5"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M12 22.5c3.6 0 5.2-2.4 7.2-4.6"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          opacity="0.55"
        />
        <circle cx="22.5" cy="10.5" r="2.25" fill="currentColor" />
      </svg>

      <div className="mt-8 w-48">
        <div className="h-px w-full bg-line">
          <div className="intro-bar h-px w-full bg-bone" />
        </div>
        <div className="mt-3 flex justify-between font-mono text-[10px] tracking-[0.2em] text-bone-dim uppercase">
          <span>Sandpaper Sites</span>
          <span>
            <span ref={countRef}>00</span>%
          </span>
        </div>
      </div>
    </div>
  );
}
