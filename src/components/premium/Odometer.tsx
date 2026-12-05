"use client";

import { useEffect, useRef } from "react";
import { currentTier } from "@/lib/mode";

/**
 * A figure like "£495" whose digits roll up into place, each one a column
 * of 0–9 that slides to its value, the first digit last to settle.
 *
 * The server HTML shows the real figure (the columns start at their final
 * position), so a visitor without scripts, a search engine or a screen
 * reader always reads the right number. Only once the script is running,
 * and only if the figure is still off screen, are the columns wound back
 * to zero to roll up when it arrives.
 */
export function Odometer({ value, className }: { value: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node || currentTier() === "minimal") return;
    if (node.getBoundingClientRect().top < window.innerHeight) return;

    const strips = Array.from(node.querySelectorAll<HTMLElement>(".odo-strip"));
    strips.forEach((strip) => {
      strip.style.transition = "none";
      strip.style.transform = "translateY(0)";
    });

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        strips.forEach((strip, i) => {
          strip.style.transition = "";
          strip.style.transitionDelay = `${(strips.length - i) * 120}ms`;
          strip.style.transform = `translateY(-${Number(strip.dataset.digit) * 10}%)`;
        });
        observer.disconnect();
      },
      { threshold: 0.6 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <span ref={ref} className={className}>
      <span className="sr-only">{value}</span>
      {value.split("").map((char, i) =>
        /\d/.test(char) ? (
          <span key={i} className="odo-col" aria-hidden="true">
            <span
              className="odo-strip"
              data-digit={char}
              style={{ transform: `translateY(-${Number(char) * 10}%)` }}
            >
              {"0123456789".split("").map((d) => (
                <span key={d} className="block h-[1em]">
                  {d}
                </span>
              ))}
            </span>
          </span>
        ) : (
          <span key={i} aria-hidden="true">
            {char}
          </span>
        ),
      )}
    </span>
  );
}
