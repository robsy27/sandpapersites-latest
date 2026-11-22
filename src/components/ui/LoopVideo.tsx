"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { currentTier } from "@/lib/mode";

/**
 * A short silent clip that loops, with a still frame underneath it.
 *
 * The still is what most visitors see. The clip only plays at the `full`
 * tier (a wide screen with a mouse, and no request for reduced motion),
 * for the same reason VideoBackdrop does: a 1MB download is not worth
 * spending on a phone on weak rural signal. Because the still is always
 * there, the section looks finished either way and nothing jumps when the
 * clip arrives.
 *
 * It does not fetch until it is near the screen, so a visit that never
 * scrolls this far costs nothing.
 */
export function LoopVideo({
  src,
  poster,
  alt,
  sizes,
}: {
  src: string;
  poster: string;
  /** What the clip shows. Read by screen readers in place of the video. */
  alt: string;
  sizes: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    if (currentTier() !== "full") return;
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setActive(true);
          observer.disconnect();
        }
      },
      { rootMargin: "300px" },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className="absolute inset-0">
      <Image
        src={poster}
        alt={alt}
        fill
        sizes={sizes}
        quality={90}
        className="object-cover"
      />
      {active && (
        <video
          aria-hidden="true"
          className="absolute inset-0 size-full object-cover"
          src={src}
          autoPlay
          muted
          loop
          playsInline
        />
      )}
    </div>
  );
}
