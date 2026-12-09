"use client";

import { useEffect, useRef } from "react";
import { currentTier } from "@/lib/mode";

/**
 * A client's site, moving: a short silent recording of the real site being
 * scrolled, played over its still screenshot.
 *
 * The screenshot (passed as children) is what loads first and what stays
 * for anyone with reduced motion, data saver on, or no scripts. The
 * recording is only fetched once the page has finished loading, only plays
 * while it is on screen, and fades in over the screenshot once it is
 * actually playing, so there is never a blank frame. Phones get a smaller
 * copy.
 *
 * Recordings live in public/video/<name>.webm and .mp4, with -sm copies
 * for phones. The recording starts and ends at the top of the page, so the
 * loop has no jump.
 */
export function LiveScreen({ name, children }: { name: string; children: React.ReactNode }) {
  const boxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const box = boxRef.current;
    if (!box || currentTier() === "minimal") return;
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    if (connection?.saveData) return;

    let video: HTMLVideoElement | null = null;
    let observer: IntersectionObserver | null = null;
    let started = false;
    let cancelled = false;

    const start = () => {
      if (started || cancelled) return;
      started = true;
      const small = window.innerWidth < 768 ? "-sm" : "";
      video = document.createElement("video");
      video.muted = true;
      video.loop = true;
      video.playsInline = true;
      video.preload = "auto";
      video.setAttribute("aria-hidden", "true");
      video.className =
        "pointer-events-none absolute inset-0 h-full w-full object-cover object-top opacity-0 transition-opacity duration-700";
      for (const [ext, type] of [
        ["webm", "video/webm"],
        ["mp4", "video/mp4"],
      ]) {
        const source = document.createElement("source");
        source.src = `/video/${name}${small}.${ext}`;
        source.type = type;
        video.appendChild(source);
      }
      video.addEventListener("playing", () => video?.classList.replace("opacity-0", "opacity-100"), { once: true });
      box.appendChild(video);

      observer = new IntersectionObserver(([entry]) => {
        if (!video) return;
        if (entry.isIntersecting) void video.play().catch(() => {});
        else video.pause();
      });
      observer.observe(box);
    };

    /* After the page has loaded, and once the browser is idle, so the
       recording never competes with the first screen's photographs. */
    const later = () => {
      if ("requestIdleCallback" in window) window.requestIdleCallback(start);
      else setTimeout(start, 1200);
    };
    if (document.readyState === "complete") later();
    else window.addEventListener("load", later, { once: true });

    return () => {
      cancelled = true;
      window.removeEventListener("load", later);
      observer?.disconnect();
      if (video) {
        video.pause();
        video.remove();
      }
    };
  }, [name]);

  return (
    <div ref={boxRef} className="absolute inset-0">
      {children}
    </div>
  );
}
