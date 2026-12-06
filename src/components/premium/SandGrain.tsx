"use client";

import { useEffect, useRef } from "react";
import { currentTier } from "@/lib/mode";
import { sand as sandSound } from "@/lib/sound";

/**
 * The signature: a layer of coarse grain over a photograph that gets sanded
 * away.
 *
 * On load the grain is swept off left to right, just after the intro lifts,
 * so the first thing the page does is finish itself. On a desktop the
 * pointer then works as a sanding block: grain slowly settles back over the
 * picture (never more than a light dusting) and wherever the pointer passes
 * it is smoothed off again. On a touch screen the sweep plays and a drag
 * sands, but nothing grows back. With reduced motion the layer is never
 * drawn at all.
 *
 * How: roughness is kept as a small grid of numbers. Each frame that grid
 * is written into a tiny canvas as transparency, stretched up to full size
 * (the stretch is what makes the brush soft), and a tile of grain is
 * painted through it.
 */
export function SandGrain({
  /** Delay before the sweep starts, in ms: lines it up with the intro. */
  sweepDelay = 980,
  className,
}: {
  sweepDelay?: number;
  className?: string;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const tier = currentTier();
    if (tier === "minimal") return;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const interactive = tier === "full";
    const seen = document.documentElement.classList.contains("intro-seen");
    const delay = seen ? 120 : sweepDelay;

    /* The grain tile. Light and dark specks plus a few larger grains, so
       it reads as abrasive rather than as television static. */
    const tile = document.createElement("canvas");
    tile.width = tile.height = 192;
    const tctx = tile.getContext("2d")!;
    const img = tctx.createImageData(192, 192);
    for (let i = 0; i < img.data.length; i += 4) {
      const n = Math.random();
      const light = Math.random() < 0.55;
      const v = light ? 236 : 5;
      img.data[i] = v;
      img.data[i + 1] = light ? 230 : 11;
      img.data[i + 2] = light ? 218 : 22;
      img.data[i + 3] = n < 0.42 ? Math.round(60 + Math.random() * 150) : 0;
    }
    tctx.putImageData(img, 0, 0);
    for (let g = 0; g < 70; g++) {
      tctx.fillStyle = Math.random() < 0.5 ? "rgba(236,230,218,0.55)" : "rgba(5,11,22,0.7)";
      tctx.beginPath();
      tctx.arc(Math.random() * 192, Math.random() * 192, Math.random() * 1.4 + 0.5, 0, Math.PI * 2);
      tctx.fill();
    }

    const CELL = 14;
    /* How rough it may grow back to, and how fast. Kept low and slow: a
       light dusting you notice, not static you have to clear. */
    const CAP = 0.16;
    const REGROW = 0.00035;
    let cols = 0;
    let rows = 0;
    let field = new Float32Array(0);
    const mask = document.createElement("canvas");
    const mctx = mask.getContext("2d")!;
    let maskData: ImageData;

    let width = 0;
    let height = 0;
    let pattern: CanvasPattern | null = null;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      pattern = ctx.createPattern(tile, "repeat");

      const nextCols = Math.ceil(width / CELL) + 1;
      const nextRows = Math.ceil(height / CELL) + 1;
      const next = new Float32Array(nextCols * nextRows).fill(field.length ? CAP : 1);
      cols = nextCols;
      rows = nextRows;
      field = next;
      mask.width = cols;
      mask.height = rows;
      maskData = mctx.createImageData(cols, rows);
    };
    resize();

    const render = () => {
      const d = maskData.data;
      for (let i = 0; i < field.length; i++) {
        d[i * 4 + 3] = Math.round(field[i] * 255);
      }
      mctx.putImageData(maskData, 0, 0);
      ctx.globalCompositeOperation = "source-over";
      ctx.clearRect(0, 0, width, height);
      ctx.imageSmoothingEnabled = true;
      ctx.drawImage(mask, 0, 0, cols * CELL, rows * CELL);
      ctx.globalCompositeOperation = "source-in";
      if (pattern) {
        ctx.fillStyle = pattern;
        ctx.fillRect(0, 0, width, height);
      }
      ctx.globalCompositeOperation = "source-over";
    };

    const sand = (x: number, y: number, radius: number, strength: number) => {
      const cx = x / CELL;
      const cy = y / CELL;
      const r = radius / CELL;
      const x0 = Math.max(0, Math.floor(cx - r));
      const x1 = Math.min(cols - 1, Math.ceil(cx + r));
      const y0 = Math.max(0, Math.floor(cy - r));
      const y1 = Math.min(rows - 1, Math.ceil(cy + r));
      for (let j = y0; j <= y1; j++) {
        for (let i = x0; i <= x1; i++) {
          const dist = Math.hypot(i - cx, j - cy) / r;
          if (dist >= 1) continue;
          const k = j * cols + i;
          field[k] = Math.max(0, field[k] - strength * (1 - dist * dist));
        }
      }
    };

    /* The opening sweep: a soft edge travelling left to right. */
    const sweepStart = performance.now() + delay;
    const SWEEP = 1100;
    let sweeping = true;

    let frame = 0;
    let lastX = -1;
    let lastY = -1;
    let active = true;

    const step = (now: number) => {
      if (sweeping && now >= sweepStart) {
        const t = Math.min(1, (now - sweepStart) / SWEEP);
        const eased = 1 - Math.pow(1 - t, 3);
        const edge = eased * (cols + 8) - 4;
        for (let j = 0; j < rows; j++) {
          for (let i = 0; i < cols; i++) {
            const k = j * cols + i;
            /* A slight slant, so the edge reads as a stroke not a wipe. */
            const local = edge - (j / rows) * 3;
            if (i < local) field[k] = Math.min(field[k], Math.max(0, (i - local + 4) / 4) * 0.25);
          }
        }
        if (t >= 1) {
          sweeping = false;
          field.fill(0);
        }
      } else if (!sweeping && interactive) {
        for (let k = 0; k < field.length; k++) {
          if (field[k] < CAP) field[k] = Math.min(CAP, field[k] + REGROW);
        }
      }

      render();
      if (active) frame = requestAnimationFrame(step);
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" && e.buttons === 0) return;
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      if (x < -40 || y < -40 || x > rect.width + 40 || y > rect.height + 40) return;
      /* Fill the gap since the last event so a fast stroke is continuous. */
      if (lastX >= 0) {
        const dist = Math.hypot(x - lastX, y - lastY);
        if (interactive) sandSound(dist);
        const steps = Math.ceil(dist / 10);
        for (let s = 1; s <= steps; s++) {
          sand(lastX + ((x - lastX) * s) / steps, lastY + ((y - lastY) * s) / steps, 70, 0.35);
        }
      } else {
        sand(x, y, 70, 0.35);
      }
      lastX = x;
      lastY = y;
    };
    const onLeave = () => {
      lastX = -1;
      lastY = -1;
    };

    /* Only draw while the photograph is on screen and the tab is visible. */
    const observer = new IntersectionObserver(([entry]) => {
      const visible = entry.isIntersecting && !document.hidden;
      if (visible && !active) {
        active = true;
        frame = requestAnimationFrame(step);
      } else if (!visible && active && !sweeping) {
        active = false;
        cancelAnimationFrame(frame);
      }
    });
    observer.observe(canvas);

    frame = requestAnimationFrame(step);
    const host = canvas.parentElement ?? canvas;
    host.addEventListener("pointermove", onMove, { passive: true });
    host.addEventListener("pointerleave", onLeave);
    window.addEventListener("resize", resize);

    return () => {
      active = false;
      cancelAnimationFrame(frame);
      observer.disconnect();
      host.removeEventListener("pointermove", onMove);
      host.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("resize", resize);
    };
  }, [sweepDelay]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={className ?? "pointer-events-none absolute inset-0 size-full"}
    />
  );
}
