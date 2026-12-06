"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { cn } from "@/lib/cn";
import { currentTier } from "@/lib/mode";
import { play } from "@/lib/sound";

/**
 * The real Sandpaper Sites business card, in 3D.
 *
 * It turns over as you scroll past it: front facing you as it arrives,
 * back facing you by the time it leaves. You can also drag it round with a
 * finger or the mouse (it settles on whichever face is nearer when you let
 * go), or press "Turn over". On desktop it leans a little towards the
 * pointer, with a sheen that moves as it turns.
 *
 * The artwork is the print file's own preview, trimmed to the 85 x 55mm
 * card. With reduced motion it does not turn on scroll; the button still
 * flips it.
 */
export function BusinessCard({ className, hint = true }: { className?: string; hint?: boolean }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const sheenRef = useRef<HTMLDivElement>(null);
  const flipRef = useRef<() => void>(() => {});

  useEffect(() => {
    const wrap = wrapRef.current;
    const card = cardRef.current;
    const sheen = sheenRef.current;
    if (!wrap || !card || !sheen) return;
    const tier = currentTier();
    const scrollLinked = tier !== "minimal";
    const leans = tier === "full";

    let scrollAngle = 0;
    let manual = 0; /* multiples of 180 from the button, or a drag in progress */
    let target = 0;
    let angle = 0;
    let tiltX = 0;
    let tiltY = 0;
    let lastFace = 0;
    let frame = 0;
    let dragging = false;
    let dragStartX = 0;
    let dragStartManual = 0;

    const measure = () => {
      if (!scrollLinked) return;
      const r = wrap.getBoundingClientRect();
      const vh = window.innerHeight;
      /* 0 as the card's top enters at the bottom of the screen, 1 as its
         bottom leaves at the top. The front is upright until the whole card is
         on screen; it turns as it rises past the middle, so the back (which
         says the most) is what you read as it carries on up. */
      const p = Math.min(1, Math.max(0, (vh - r.top) / (vh + r.height)));
      const t = Math.min(1, Math.max(0, (p - 0.36) / 0.2));
      scrollAngle = t * t * (3 - 2 * t) * 180;
    };

    const loop = () => {
      target = scrollAngle + manual;
      angle += (target - angle) * (dragging ? 0.35 : scrollLinked ? 0.12 : 1);
      const face = Math.round(((((angle % 360) + 360) % 360) / 180)) % 2;
      if (face !== lastFace) {
        play("frame");
        lastFace = face;
      }
      card.style.transform = `rotateX(${tiltX.toFixed(2)}deg) rotateY(${angle.toFixed(2)}deg)`;
      /* The sheen slides across as the card turns. */
      const s = (((angle % 180) + 180) % 180) / 180;
      sheen.style.backgroundPosition = `${(s * 200 - 50).toFixed(1)}% 0`;
      sheen.style.opacity = String(0.35 + Math.sin(s * Math.PI) * 0.45);
      tiltX += (tiltY - tiltX) * 0.1;
      frame = requestAnimationFrame(loop);
    };

    let running = false;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !running) {
        running = true;
        measure();
        frame = requestAnimationFrame(loop);
      } else if (!entry.isIntersecting && running) {
        running = false;
        cancelAnimationFrame(frame);
      }
    }, { rootMargin: "100px" });
    observer.observe(wrap);

    const onScroll = () => measure();
    const onMove = (e: PointerEvent) => {
      if (!leans || dragging) return;
      const r = wrap.getBoundingClientRect();
      const ny = (e.clientY - (r.top + r.height / 2)) / r.height;
      tiltY = Math.max(-1, Math.min(1, ny)) * -10;
    };
    const onLeave = () => (tiltY = 0);
    const onDown = (e: PointerEvent) => {
      dragging = true;
      dragStartX = e.clientX;
      dragStartManual = manual;
      wrap.setPointerCapture(e.pointerId);
    };
    const onDrag = (e: PointerEvent) => {
      if (!dragging) return;
      manual = dragStartManual + ((e.clientX - dragStartX) / wrap.clientWidth) * 200;
    };
    const onUp = () => {
      if (!dragging) return;
      dragging = false;
      /* Settle on whichever face is nearer. */
      const total = scrollAngle + manual;
      manual = Math.round(total / 180) * 180 - scrollAngle;
    };
    flipRef.current = () => {
      const total = scrollAngle + manual;
      manual = Math.round(total / 180) * 180 + 180 - scrollAngle;
      if (!running) {
        angle = target = scrollAngle + manual;
        card.style.transform = `rotateY(${angle}deg)`;
      }
    };

    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    wrap.addEventListener("pointermove", onMove);
    wrap.addEventListener("pointerleave", onLeave);
    wrap.addEventListener("pointerdown", onDown);
    wrap.addEventListener("pointermove", onDrag);
    wrap.addEventListener("pointerup", onUp);
    wrap.addEventListener("pointercancel", onUp);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      wrap.removeEventListener("pointermove", onMove);
      wrap.removeEventListener("pointerleave", onLeave);
      wrap.removeEventListener("pointerdown", onDown);
      wrap.removeEventListener("pointermove", onDrag);
      wrap.removeEventListener("pointerup", onUp);
      wrap.removeEventListener("pointercancel", onUp);
    };
  }, []);

  const face = "absolute inset-0 overflow-hidden rounded-[3px] [backface-visibility:hidden] [-webkit-backface-visibility:hidden]";

  return (
    <figure className={cn("relative", className)} aria-label="Tom Robinson's business card">
      <div
        ref={wrapRef}
        data-cursor="Drag"
        className="relative cursor-grab touch-pan-y select-none [perspective:1600px] active:cursor-grabbing"
      >
        {/* The card's shadow on the surface below it. */}
        <div aria-hidden="true" className="absolute inset-x-[8%] -bottom-6 h-10 rounded-[50%] bg-black/60 blur-2xl" />
        <div ref={cardRef} className="relative aspect-[85/55] [transform-style:preserve-3d] will-change-transform">
          {/* The front is navy on a navy page, so a fine light edge and a
              deeper shadow are what make it read as a card. */}
          <div className={cn(face, "shadow-[0_40px_80px_-24px_rgba(0,0,0,0.95)] after:absolute after:inset-0 after:rounded-[3px] after:ring-1 after:ring-white/15 after:ring-inset")}>
            <Image
              src="/images/business-card-front.png"
              alt="Front of the card: Sandpaper Sites, Build · Host · Edit. Tom Robinson, Founder and Web Designer. Tel 07706 261 786, contact@sandpapersites.co.uk, sandpapersites.co.uk"
              fill
              sizes="(min-width: 1024px) 40vw, 90vw"
              className="object-cover"
              draggable={false}
            />
          </div>
          <div className={cn(face, "[transform:rotateY(180deg)] shadow-[0_30px_60px_-20px_rgba(0,0,0,0.8)]")}>
            <Image
              src="/images/business-card-back.png"
              alt="Back of the card: a photo of Tom. Websites for local businesses. Custom-built, properly hosted, and changed whenever you ask. No contract, your domain is in your name, every edit quoted before I start. A QR code to the website. Shropshire, Cheshire and across the UK."
              fill
              sizes="(min-width: 1024px) 40vw, 90vw"
              className="object-cover"
              draggable={false}
            />
          </div>
          {/* A sheen that moves across the card as it turns. */}
          <div
            ref={sheenRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-[3px] [backface-visibility:hidden] bg-[linear-gradient(105deg,transparent_35%,rgba(255,255,255,0.22)_50%,transparent_65%)] bg-[length:250%_100%] mix-blend-soft-light"
          />
        </div>
      </div>

      {hint && (
        <figcaption className="mt-10 flex flex-wrap items-center justify-between gap-4">
          <span className="font-mono text-[10px] tracking-[0.22em] text-bone-dim uppercase">Scroll or drag to turn it over</span>
          <button
            type="button"
            onClick={() => flipRef.current()}
            className="inline-flex min-h-11 cursor-pointer items-center gap-2 border border-line-strong px-4 font-mono text-[10px] tracking-[0.2em] text-bone uppercase transition-colors hover:border-accent hover:text-accent"
          >
            <svg viewBox="0 0 16 16" className="size-3.5" fill="none" aria-hidden="true">
              <path d="M2 8a6 6 0 0 1 10.2-4.2M14 8a6 6 0 0 1-10.2 4.2M12.5 1.5v2.8H9.7M3.5 14.5v-2.8h2.8" stroke="currentColor" strokeWidth="1.3" />
            </svg>
            Turn over
          </button>
        </figcaption>
      )}
    </figure>
  );
}
