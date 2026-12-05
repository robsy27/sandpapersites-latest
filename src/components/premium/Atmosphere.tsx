"use client";

import { useEffect, useRef } from "react";
import { currentTier } from "@/lib/mode";
import { FlowSurface } from "./FlowSurface";

/**
 * The air the page sits in: two soft light sources, slow drifting haze, and
 * fine dust catching the light — sanding dust, which is the business's own
 * name made visible.
 *
 * The light and haze are CSS and show at every tier. The dust is a canvas
 * and only runs at the `full` tier (wide screen, mouse, no reduced motion):
 * it is decoration, and a phone on weak signal should not spend battery on
 * it. It also stops drawing whenever the tab is hidden.
 */
export function Atmosphere() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (currentTier() !== "full") return;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let width = 0;
    let height = 0;

    type Mote = { x: number; y: number; r: number; vx: number; vy: number; a: number; tw: number; teal: boolean };
    let motes: Mote[] = [];

    const seed = () => {
      const count = Math.round((width * height) / 14000);
      motes = Array.from({ length: Math.min(count, 140) }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 1.1 + 0.3,
        vx: (Math.random() - 0.5) * 0.08,
        vy: -(Math.random() * 0.12 + 0.03),
        a: Math.random() * 0.5 + 0.15,
        tw: Math.random() * Math.PI * 2,
        teal: Math.random() < 0.18,
      }));
    };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      seed();
    };
    resize();

    let pointerX = width * 0.7;
    let pointerY = height * 0.3;
    const onMove = (e: PointerEvent) => {
      pointerX = e.clientX;
      pointerY = e.clientY;
    };

    let frame = 0;
    let last = performance.now();
    const draw = (now: number) => {
      const dt = Math.min(48, now - last) / 16.67;
      last = now;
      ctx.clearRect(0, 0, width, height);

      for (const m of motes) {
        /* Dust near the pointer is stirred gently away from it. */
        const dx = m.x - pointerX;
        const dy = m.y - pointerY;
        const d2 = dx * dx + dy * dy;
        if (d2 < 22000) {
          const push = (1 - d2 / 22000) * 0.35;
          m.x += (dx / Math.sqrt(d2 + 1)) * push * dt;
          m.y += (dy / Math.sqrt(d2 + 1)) * push * dt;
        }

        m.x += m.vx * dt;
        m.y += m.vy * dt;
        m.tw += 0.02 * dt;
        if (m.y < -4) {
          m.y = height + 4;
          m.x = Math.random() * width;
        }
        if (m.x < -4) m.x = width + 4;
        if (m.x > width + 4) m.x = -4;

        const alpha = m.a * (0.6 + 0.4 * Math.sin(m.tw));
        ctx.beginPath();
        ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
        ctx.fillStyle = m.teal
          ? `rgba(45, 212, 191, ${alpha * 0.8})`
          : `rgba(236, 230, 218, ${alpha * 0.55})`;
        ctx.fill();
      }
      frame = requestAnimationFrame(draw);
    };

    const start = () => {
      cancelAnimationFrame(frame);
      last = performance.now();
      frame = requestAnimationFrame(draw);
    };
    const onVisibility = () => {
      if (document.hidden) cancelAnimationFrame(frame);
      else start();
    };

    start();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-ink">
      {/* Two light sources: cool navy from the top left, a faint teal from
          the right. Fixed, so the page scrolls through the light. */}
      <div className="absolute -top-1/4 -left-1/4 size-[80vmax] rounded-full bg-[radial-gradient(closest-side,rgba(30,58,102,0.55),transparent)]" />
      <div className="absolute top-1/3 -right-1/3 size-[70vmax] rounded-full bg-[radial-gradient(closest-side,rgba(45,212,191,0.07),transparent)]" />

      {/* Haze: large, very soft shapes drifting on long loops. On desktop the
          live flowing surface below replaces it. */}
      <div className="absolute top-[10%] left-[15%] size-[45vmax] rounded-full bg-[radial-gradient(closest-side,rgba(236,230,218,0.035),transparent)] motion:animate-drift-a full:hidden" />
      <div className="absolute top-[45%] left-[50%] size-[55vmax] rounded-full bg-[radial-gradient(closest-side,rgba(120,150,190,0.05),transparent)] motion:animate-drift-b full:hidden" />

      <FlowSurface />

      <canvas ref={canvasRef} className="absolute inset-0 size-full" />
    </div>
  );
}
