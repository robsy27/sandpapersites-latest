"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { loadMotion } from "@/lib/motion";
import { currentTier } from "@/lib/mode";
import { play } from "@/lib/sound";
import { Frame, Eyebrow } from "./Frame";
import { SplitLines } from "./SplitLines";
import { Reveal } from "@/components/ui/Reveal";

export type GalleryPhoto = { src: string; alt: string; caption: string; wide?: boolean };

/**
 * A row of photographs that travels sideways as you scroll down.
 *
 * On desktop the section holds in place and the row slides left under it,
 * each picture easing slightly against the movement, so scrolling feels
 * like walking past them. On a phone or tablet the row is a normal
 * swipeable strip that snaps picture to picture; with reduced motion it is
 * the same strip with no movement added.
 */
export function HorizontalGallery({
  eyebrow,
  title,
  lead,
  photos,
}: {
  eyebrow: string;
  title: [string, string];
  lead: string;
  photos: GalleryPhoto[];
}) {
  const sectionRef = useRef<HTMLElement>(null);
  /* The pinned element must not be the component's own root: pinning wraps
     it in a spacer, and when React later removes the root it finds a
     different parent from the one it put it in and throws. Pinning an
     inner wrapper keeps the root where React expects it. */
  const pinRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (currentTier() !== "full") return;
    const section = sectionRef.current;
    const pinned = pinRef.current;
    const track = trackRef.current;
    if (!section || !pinned || !track) return;
    let cancelled = false;
    let undo: (() => void) | undefined;
    void loadMotion().then(({ gsap, ScrollTrigger }) => {
    if (cancelled) return;

    let lastFrame = -2;
    const ctx = gsap.context(() => {
      const distance = () => track.scrollWidth - window.innerWidth;
      gsap.to(track, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: {
          trigger: pinned,
          start: "top top",
          end: () => `+=${distance()}`,
          pin: pinned,
          scrub: 0.6,
          /* A soft click as each photograph crosses the middle of the
             screen, like a projector advancing a frame. */
          onUpdate: () => {
            const mid = window.innerWidth / 2;
            let nearest = -1;
            track.querySelectorAll("figure").forEach((fig, i) => {
              const r = fig.getBoundingClientRect();
              if (r.left <= mid && r.right >= mid) nearest = i;
            });
            if (nearest !== -1 && nearest !== lastFrame) {
              if (lastFrame !== -2) play("frame");
              lastFrame = nearest;
            }
          },
          invalidateOnRefresh: true,
          anticipatePin: 1,
        },
      });
      gsap.utils.toArray<HTMLElement>("[data-drift]", track).forEach((img) => {
        gsap.fromTo(
          img,
          { xPercent: -8 },
          {
            xPercent: 8,
            ease: "none",
            scrollTrigger: { trigger: pinned, start: "top top", end: () => `+=${distance()}`, scrub: 0.6 },
          },
        );
      });
    }, section);

    ScrollTrigger.refresh();
    undo = () => ctx.revert();
    });
    return () => {
      cancelled = true;
      undo?.();
    };
  }, []);

  return (
    <section ref={sectionRef} className="relative overflow-hidden border-y border-line bg-ink-2/60">
      <div ref={pinRef} className="lg:flex lg:h-[100svh] lg:flex-col lg:justify-center">
      <Frame className="pt-20 lg:pt-16">
        <Reveal className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Eyebrow>{eyebrow}</Eyebrow>
            <SplitLines
              className="mt-6 font-display text-4xl leading-[1.02] tracking-[-0.035em] sm:text-5xl"
              lines={[
                { text: title[0], className: "font-light text-bone" },
                { text: title[1], className: "font-bold text-bone" },
              ]}
            />
          </div>
          <p className="max-w-measure text-base leading-relaxed text-mist-300 lg:col-span-4 lg:col-start-9">{lead}</p>
        </Reveal>
      </Frame>

      <div
        className="mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-20 [scrollbar-width:none] sm:px-8 lg:mt-12 lg:snap-none lg:overflow-visible lg:px-12 lg:pb-16"
        ref={trackRef}
      >
        {photos.map((photo, index) => (
          <figure
            key={photo.src}
            data-ripple
            className={`relative h-[58svh] max-h-[34rem] shrink-0 snap-start overflow-hidden border border-line lg:h-[56svh] lg:max-h-none ${
              photo.wide ? "w-[86vw] sm:w-[60vw] lg:w-[44vw]" : "w-[72vw] sm:w-[40vw] lg:w-[26vw]"
            }`}
          >
            <div data-drift className="absolute -inset-x-[10%] inset-y-0">
              <Image src={photo.src} alt={photo.alt} fill sizes="(min-width: 1024px) 44vw, 86vw" quality={90} className="object-cover" />
            </div>
            <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-ink/85 to-transparent" />
            <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4 font-mono text-[10px] tracking-[0.2em] text-bone uppercase sm:p-5">
              <span>{photo.caption}</span>
              <span className="text-bone-dim tabular-nums">
                {String(index + 1).padStart(2, "0")} / {String(photos.length).padStart(2, "0")}
              </span>
            </figcaption>
          </figure>
        ))}
      </div>
      </div>
    </section>
  );
}
