"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { currentTier } from "@/lib/mode";

/**
 * Everything the pointer does, on desktop only (the `full` tier: wide
 * screen, a mouse, no request for reduced motion).
 *
 *   Cursor   A teal dot that follows exactly, and a ring that trails it.
 *            Over anything clickable the ring opens up; an element with
 *            data-cursor="View" (any word) shows that word inside it; over
 *            a photograph marked data-cursor="sand" the ring becomes a
 *            small sanding block.
 *   Magnetic Elements marked data-magnetic lean towards the pointer as it
 *            approaches and spring back when it leaves.
 *   Tilt     Elements marked data-tilt turn slightly towards the pointer in
 *            3D, with a soft highlight under it (styles in globals.css).
 *
 * Touch screens and reduced motion get none of it, and keep the normal
 * system cursor.
 */
export function PointerEffects() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const pathname = usePathname();

  /* Close any label left showing from the page we just left. */
  useEffect(() => {
    ringRef.current?.removeAttribute("data-state");
  }, [pathname]);

  useEffect(() => {
    if (currentTier() !== "full") return;
    const dot = dotRef.current;
    const ring = ringRef.current;
    const label = labelRef.current;
    if (!dot || !ring || !label) return;

    const root = document.documentElement;
    root.classList.add("has-cursor");

    let x = -100;
    let y = -100;
    let rx = -100;
    let ry = -100;
    let visible = false;
    let frame = 0;

    let magnet: HTMLElement | null = null;
    let tilt: HTMLElement | null = null;

    const setState = (target: Element | null) => {
      const custom = target?.closest<HTMLElement>("[data-cursor]");
      const clickable = target?.closest("a, button, summary, label, [role='button']");
      if (custom) {
        const word = custom.dataset.cursor ?? "";
        ring.dataset.state = word === "sand" ? "sand" : "label";
        label.textContent = word === "sand" ? "Sand" : word;
      } else if (clickable) {
        ring.dataset.state = "link";
        label.textContent = "";
      } else {
        ring.removeAttribute("data-state");
        label.textContent = "";
      }
    };

    const release = (el: HTMLElement | null, kind: "magnet" | "tilt") => {
      if (!el) return;
      if (kind === "magnet") el.style.transform = "";
      else {
        el.style.setProperty("--rx", "0deg");
        el.style.setProperty("--ry", "0deg");
        el.style.setProperty("--go", "0");
      }
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      x = e.clientX;
      y = e.clientY;
      if (!visible) {
        visible = true;
        rx = x;
        ry = y;
        dot.style.opacity = "1";
        ring.style.opacity = "1";
      }
      const target = e.target as Element;
      setState(target);

      /* Magnetic pull, strongest at the centre of the element. */
      const m = target.closest<HTMLElement>("[data-magnetic]");
      if (m !== magnet) {
        release(magnet, "magnet");
        magnet = m;
      }
      if (m) {
        const r = m.getBoundingClientRect();
        const dx = x - (r.left + r.width / 2);
        const dy = y - (r.top + r.height / 2);
        m.style.transform = `translate3d(${dx * 0.22}px, ${dy * 0.32}px, 0)`;
      }

      /* Tilt towards the pointer. */
      const t = target.closest<HTMLElement>("[data-tilt]");
      if (t !== tilt) {
        release(tilt, "tilt");
        tilt = t;
      }
      if (t) {
        const r = t.getBoundingClientRect();
        const px = (x - r.left) / r.width;
        const py = (y - r.top) / r.height;
        t.style.setProperty("--ry", `${(px - 0.5) * 9}deg`);
        t.style.setProperty("--rx", `${(0.5 - py) * 7}deg`);
        t.style.setProperty("--gx", `${px * 100}%`);
        t.style.setProperty("--gy", `${py * 100}%`);
        t.style.setProperty("--go", "1");
      }
    };

    const onLeave = () => {
      visible = false;
      dot.style.opacity = "0";
      ring.style.opacity = "0";
      release(magnet, "magnet");
      release(tilt, "tilt");
      magnet = null;
      tilt = null;
    };
    const onDown = () => ring.classList.add("is-down");
    const onUp = () => ring.classList.remove("is-down");

    const loop = () => {
      rx += (x - rx) * 0.18;
      ry += (y - ry) * 0.18;
      dot.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      ring.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
      frame = requestAnimationFrame(loop);
    };
    frame = requestAnimationFrame(loop);

    document.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("pointerup", onUp);
    return () => {
      cancelAnimationFrame(frame);
      root.classList.remove("has-cursor");
      document.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("pointerup", onUp);
    };
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[300] hidden full:block">
      <div
        ref={ringRef}
        className="cursor-ring absolute top-0 left-0 opacity-0 transition-opacity duration-300"
      >
        <span className="cursor-shape" />
        <span ref={labelRef} className="cursor-label" />
      </div>
      <div
        ref={dotRef}
        className="absolute top-0 left-0 -mt-[3px] -ml-[3px] size-1.5 rounded-full bg-accent opacity-0 transition-opacity duration-300"
      />
    </div>
  );
}
