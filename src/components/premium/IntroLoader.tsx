"use client";

import { useEffect, useRef } from "react";

/* Specks of dust thrown off the sanding edge as it crosses the name. Fixed
   numbers rather than Math.random, so the server and the browser draw the
   same thing. x: where along the name (0 to 1); y: height on the letters;
   dx/dy: how far it flies. */
const dust = Array.from({ length: 30 }, (_, i) => {
  const a = (i * 0.618034) % 1;
  const b = (i * 0.414214 + 0.3) % 1;
  return {
    x: 0.04 + (i / 30) * 0.92,
    y: 0.15 + a * 0.75,
    dx: -(14 + b * 46),
    dy: 18 + a * 54,
    size: i % 3 === 0 ? 4 : 3,
    teal: i % 4 === 0,
  };
});

/**
 * The intro, about a second and a quarter, once per visit.
 *
 * The logo draws itself large in the middle of the screen. Beneath it the
 * name arrives rough, as grain, and a sanding edge sweeps across it
 * throwing off dust, leaving the letters smooth behind it. "Build · Host ·
 * Edit" settles in, a line along the bottom fills with a counter beside it,
 * and then the panel lifts away while the logo glides up into the corner
 * and lands exactly on the header logo.
 *
 * All the timing lives in CSS (globals.css, "Intro"), so the panel leaves
 * on schedule even if this script is late or never runs. The script only
 * runs the counter, and records that the intro has been seen this visit,
 * which the inline head script reads to skip it on every page after the
 * first.
 */
export function IntroLoader() {
  const countRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    try {
      sessionStorage.setItem("sps-intro", "1");
    } catch {
      /* Private mode or blocked storage: the intro simply plays again. */
    }

    const root = document.documentElement;
    if (root.classList.contains("intro-seen") || root.classList.contains("motion-minimal")) return;

    const node = countRef.current;
    const duration = 860;
    const start = performance.now();
    let frame = 0;
    const tick = (now: number) => {
      const t = Math.min(1, Math.max(0, (now - start) / duration));
      /* Eased in and out, so it keeps pace with the sanding edge. */
      const eased = t * t * (3 - 2 * t);
      if (node) node.textContent = String(Math.round(eased * 100)).padStart(3, "0");
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);

    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <>
      <div aria-hidden="true" className="intro pointer-events-none fixed inset-0 z-[200] overflow-hidden bg-ink">
        {/* Grain over the whole panel, and a soft teal light behind the logo. */}
        <div className="intro-glow absolute inset-0" />
        <div className="bg-grain absolute inset-0 opacity-[0.07] mix-blend-overlay" />

        {/* The name, sanded smooth. */}
        <div className="intro-word font-poster uppercase">
          <span className="intro-word-rough">Sandpaper Sites</span>
          <span className="intro-word-smooth">Sandpaper Sites</span>
          <span className="intro-edge" />
          {dust.map((d, i) => (
            <span
              key={i}
              className={d.teal ? "intro-dust bg-accent" : "intro-dust bg-bone"}
              style={
                {
                  "--x": d.x,
                  "--y": `${d.y * 100}%`,
                  "--dx": `${d.dx}px`,
                  "--dy": `${d.dy}px`,
                  width: d.size,
                  height: d.size,
                } as React.CSSProperties
              }
            />
          ))}
        </div>

        <p className="intro-tag font-mono text-accent uppercase">Build · Host · Edit</p>

        {/* Along the bottom: where, a filling line, and the counter. */}
        <div className="intro-foot absolute inset-x-5 bottom-6 sm:inset-x-8 sm:bottom-8 lg:inset-x-12">
          <div className="h-px w-full bg-line">
            <div className="intro-bar h-px w-full bg-accent" />
          </div>
          <div className="mt-4 flex items-end justify-between gap-6">
            <span className="font-mono text-[10px] leading-relaxed tracking-[0.24em] text-bone-dim uppercase">
              Websites for local business
              <span className="hidden sm:inline"> · Whitchurch, Shropshire</span>
            </span>
            <span className="font-poster text-4xl leading-none text-bone sm:text-5xl">
              <span ref={countRef}>000</span>
              <span className="ml-1 font-mono text-xs text-bone-dim">%</span>
            </span>
          </div>
        </div>
      </div>

      {/* The logo, above the panel so it can leave it. Drawn the same as the
          header logo, so that when its glide (pure CSS, "intro-glide") ends
          on top of it, the swap is invisible. */}
      <div aria-hidden="true" className="intro-fly pointer-events-none fixed inset-0 z-[201]">
        <svg viewBox="0 0 32 32" fill="none" className="intro-mark intro-mark-pos text-accent">
          <rect className="intro-mark-box" x="1" y="1" width="30" height="30" rx="9" stroke="currentColor" strokeWidth="1.75" opacity="0.45" pathLength={100} />
          <path d="M7 20.5c3.4 0 4.6-3 6.6-6.2C15.2 11.7 17 9.5 20 9.5" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" />
          <path d="M12 22.5c3.6 0 5.2-2.4 7.2-4.6" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" opacity="0.55" />
          <circle className="intro-mark-dot" cx="22.5" cy="10.5" r="2.25" fill="currentColor" />
        </svg>
      </div>
    </>
  );
}
