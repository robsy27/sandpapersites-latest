"use client";

import { useEffect, useRef } from "react";
import { currentTier } from "@/lib/mode";
import { play } from "@/lib/sound";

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
export function Odometer({
  value,
  className,
  waitForCue = false,
}: {
  value: string;
  className?: string;
  /** On a desktop, roll when told to (an "odometer:go" event on the node)
      rather than on arrival. Used where the page holds still and brings the
      figures in one at a time. */
  waitForCue?: boolean;
}) {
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

    let rolled = false;
    const roll = () => {
      if (rolled) return;
      rolled = true;
      strips.forEach((strip, i) => {
        const delay = (strips.length - i) * 120;
        const digit = Number(strip.dataset.digit);
        strip.style.transition = "";
        strip.style.transitionDelay = `${delay}ms`;
        strip.style.transform = `translateY(-${digit * 10}%)`;
        /* A tiny click for each number rolling past, bunched at the start
           and spreading out as the column slows, like the easing. */
        for (let n = 1; n <= digit; n++) {
          const t = 1 - Math.cbrt(1 - n / (digit + 0.5));
          window.setTimeout(() => play("digit"), delay + t * 1500);
        }
      });
    };

    if (waitForCue && currentTier() === "full") {
      const onGo = () => roll();
      node.addEventListener("odometer:go", onGo, { once: true });
      /* A safety net: if the figure has been on screen for a few seconds
         and no cue has come (the animation failed to load, say), roll
         anyway, so a price never sits at zero. */
      let timer = 0;
      const watch = new IntersectionObserver(
        ([entry]) => {
          window.clearTimeout(timer);
          if (!entry.isIntersecting) return;
          /* Only once the figure can actually be seen (the pause fades
             each phrase in); otherwise check again shortly. */
          const check = () => {
            const shown = Number(getComputedStyle(node.closest("[data-piece]") ?? node).opacity) > 0.5;
            if (shown) roll();
            else timer = window.setTimeout(check, 1000);
          };
          timer = window.setTimeout(check, 3000);
        },
        { threshold: 0.6 },
      );
      watch.observe(node);
      return () => {
        node.removeEventListener("odometer:go", onGo);
        watch.disconnect();
        window.clearTimeout(timer);
      };
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        roll();
        observer.disconnect();
      },
      { threshold: 0.6 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [waitForCue]);

  return (
    <span ref={ref} data-odometer className={className}>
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
