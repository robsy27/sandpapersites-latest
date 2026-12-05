"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { sand as sandSound } from "@/lib/sound";
import { currentTier } from "@/lib/mode";

/**
 * Drag to sand a wireframe into the finished site.
 *
 * The finished Dan's Cafe home page (a real screenshot) sits underneath; a
 * wireframe of the same layout sits on top. Dragging the handle left
 * sands the wireframe away, and the cut between them is a band of grain,
 * as if the edge were still being worked. The wireframe is drawn here in
 * code and labelled as an illustration of the plan, not presented as a
 * real "before" screenshot.
 *
 * It is a proper slider for keyboards and screen readers (arrow keys,
 * Home and End). When it first scrolls into view it sweeps once on its own
 * to show that it moves.
 */
export function SandSlider({ src, alt }: { src: string; alt: string }) {
  const [pos, setPos] = useState(62);
  const wrapRef = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);
  const lastX = useRef(0);

  const setFromClientX = useCallback((clientX: number) => {
    const r = wrapRef.current?.getBoundingClientRect();
    if (!r) return;
    const next = Math.min(100, Math.max(0, ((clientX - r.left) / r.width) * 100));
    sandSound(Math.abs(clientX - lastX.current));
    lastX.current = clientX;
    setPos(next);
  }, []);

  /* One sweep on first view, so it is obvious the handle moves. */
  useEffect(() => {
    const node = wrapRef.current;
    if (!node || currentTier() === "minimal") return;
    let frame = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        const start = performance.now();
        const run = (now: number) => {
          if (dragging.current) return;
          const t = Math.min(1, (now - start) / 1800);
          const e = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
          setPos(62 + Math.sin(e * Math.PI) * 26 - e * 12);
          if (t < 1) frame = requestAnimationFrame(run);
        };
        frame = requestAnimationFrame(run);
      },
      { threshold: 0.6 },
    );
    observer.observe(node);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <figure className="relative">
      <div
        ref={wrapRef}
        className="relative aspect-[2560/1682] touch-pan-y overflow-hidden border border-line-strong bg-ink select-none"
        onPointerDown={(e) => {
          dragging.current = true;
          lastX.current = e.clientX;
          (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
          setFromClientX(e.clientX);
        }}
        onPointerMove={(e) => dragging.current && setFromClientX(e.clientX)}
        onPointerUp={() => (dragging.current = false)}
        onPointerCancel={() => (dragging.current = false)}
        data-cursor="Drag"
      >
        {/* The finished site. */}
        <Image src={src} alt={alt} fill sizes="(min-width: 1024px) 70vw, 100vw" quality={90} className="object-cover object-top" />

        {/* The wireframe, clipped to the right of the handle. */}
        <div className="absolute inset-0" style={{ clipPath: `inset(0 0 0 ${pos}%)` }} aria-hidden="true">
          <Wireframe />
        </div>

        {/* The sanding edge: a band of grain riding the cut. */}
        <div
          aria-hidden="true"
          className="bg-grain pointer-events-none absolute inset-y-0 w-10 -translate-x-1/2 opacity-80 mix-blend-screen"
          style={{
            left: `${pos}%`,
            maskImage: "linear-gradient(90deg, transparent, #000 45%, #000 55%, transparent)",
            WebkitMaskImage: "linear-gradient(90deg, transparent, #000 45%, #000 55%, transparent)",
          }}
        />

        {/* The handle. */}
        <div
          role="slider"
          tabIndex={0}
          aria-label="Sand the wireframe into the finished site"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(pos)}
          aria-valuetext={`${Math.round(100 - pos)}% wireframe`}
          onKeyDown={(e) => {
            const step = e.shiftKey ? 10 : 4;
            if (e.key === "ArrowLeft") setPos((p) => Math.max(0, p - step));
            else if (e.key === "ArrowRight") setPos((p) => Math.min(100, p + step));
            else if (e.key === "Home") setPos(0);
            else if (e.key === "End") setPos(100);
            else return;
            e.preventDefault();
          }}
          className="absolute inset-y-0 z-10 flex w-11 -translate-x-1/2 cursor-ew-resize items-center justify-center focus-visible:outline-none"
          style={{ left: `${pos}%` }}
        >
          <span className="absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-accent" />
          <span className="relative flex size-11 items-center justify-center rounded-full border border-accent bg-ink/90 text-accent shadow-[0_0_30px_rgba(45,212,191,0.45)] backdrop-blur [div:focus-visible>&]:ring-2 [div:focus-visible>&]:ring-accent">
            <svg viewBox="0 0 24 24" className="size-5" fill="none" aria-hidden="true">
              <path d="M9 6l-6 6 6 6M15 6l6 6-6 6" stroke="currentColor" strokeWidth="1.5" />
            </svg>
          </span>
        </div>

        <span className="pointer-events-none absolute top-3 left-3 bg-ink/80 px-2 py-1 font-mono text-[9px] tracking-[0.2em] text-accent uppercase">
          Finished
        </span>
        <span className="pointer-events-none absolute top-3 right-3 bg-ink/80 px-2 py-1 font-mono text-[9px] tracking-[0.2em] text-bone-dim uppercase">
          Wireframe
        </span>
      </div>
      <figcaption className="mt-4 flex flex-wrap justify-between gap-3 font-mono text-[10px] tracking-[0.2em] text-bone-dim uppercase">
        <span>Drag to sand the plan into the finished site</span>
        <span>Wireframe drawn as an illustration of the layout</span>
      </figcaption>
    </figure>
  );
}

/** The plan, drawn to the same proportions as the finished page. */
function Wireframe() {
  const line = "rgb(236 230 218 / 0.42)";
  const faint = "rgb(236 230 218 / 0.16)";
  return (
    <svg viewBox="0 0 2560 1682" className="absolute inset-0 size-full bg-[#0b1626]" preserveAspectRatio="none">
      <defs>
        <pattern id="wf-grid" width="80" height="80" patternUnits="userSpaceOnUse">
          <path d="M80 0H0V80" fill="none" stroke={faint} strokeWidth="2" />
        </pattern>
      </defs>
      <rect width="2560" height="1682" fill="url(#wf-grid)" />
      {/* Navigation bar */}
      <rect x="120" y="60" width="2320" height="110" fill="none" stroke={line} strokeWidth="3" strokeDasharray="14 10" />
      <rect x="160" y="90" width="220" height="50" fill={faint} />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <rect key={i} x={1120 + i * 150} y="104" width="110" height="22" fill={faint} />
      ))}
      <rect x="2120" y="88" width="280" height="54" rx="27" fill="none" stroke={line} strokeWidth="3" />
      {/* Left column: eyebrow, headline, copy, buttons */}
      <rect x="180" y="300" width="420" height="30" fill={faint} />
      {[0, 1, 2].map((i) => (
        <rect key={i} x="180" y={380 + i * 130} width={i === 2 ? 760 : 1000} height="100" fill="none" stroke={line} strokeWidth="3" />
      ))}
      {[0, 1, 2, 3].map((i) => (
        <rect key={i} x="180" y={800 + i * 46} width={i === 3 ? 520 : 960} height="20" fill={faint} />
      ))}
      <rect x="180" y="1030" width="300" height="80" rx="40" fill="none" stroke={line} strokeWidth="3" />
      <rect x="510" y="1030" width="340" height="80" rx="40" fill="none" stroke={line} strokeWidth="3" strokeDasharray="10 8" />
      {/* Right column: card and photo placeholder */}
      <rect x="1360" y="260" width="1020" height="1040" rx="30" fill="none" stroke={line} strokeWidth="3" />
      <rect x="1420" y="320" width="900" height="170" rx="20" fill={faint} />
      <rect x="1420" y="540" width="900" height="700" rx="20" fill="none" stroke={line} strokeWidth="3" />
      <path d="M1420 540L2320 1240M2320 540L1420 1240" stroke={faint} strokeWidth="3" />
      {/* Menu strip */}
      <rect x="0" y="1520" width="2560" height="110" fill="none" stroke={line} strokeWidth="3" strokeDasharray="14 10" />
      {[0, 1, 2, 3, 4].map((i) => (
        <rect key={i} x={140 + i * 480} y="1560" width="300" height="28" fill={faint} />
      ))}
      <text x="180" y="1440" fill={line} fontFamily="monospace" fontSize="34" letterSpacing="6">
        WIREFRAME · DAN&apos;S CAFE · HOME
      </text>
    </svg>
  );
}
