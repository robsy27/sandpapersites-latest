"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/cn";
import { booking, site } from "@/content/site";
import { areas } from "@/content/areas";
import { note } from "@/lib/sound";

/** Everything the menu lists, with the line under each and its photograph. */
export const menuItems = [
  {
    href: "/",
    label: "Home",
    note: "Start here",
    image: "/images/graded/menu-home.jpg",
    alt: "The town clock in Whitchurch square",
  },
  {
    href: "/services",
    label: "Services",
    note: "Build · Host · Edit",
    image: "/images/graded/menu-services.jpg",
    alt: "A Whitchurch street of shopfronts leading to the church tower",
  },
  {
    href: "/work",
    label: "Work",
    note: "Dan's Cafe",
    image: "/images/graded/menu-work.jpg",
    alt: "A black-and-white timber-framed building in Whitchurch",
  },
  {
    href: "/about",
    label: "About",
    note: "One person",
    image: "/images/graded/menu-about.jpg",
    alt: "The Whitchurch town clock against the sky",
  },
  {
    href: "/contact",
    label: "Contact",
    note: "Get a price",
    image: "/images/graded/menu-contact.jpg",
    alt: "An open field gate on a lane outside Whitchurch",
  },
] as const;

/** The free tools and reading, grouped as "Resources" in both menus. */
export const resourceItems = [
  { href: "/website-check", label: "Free website check", note: "Score your site in 30 seconds" },
  { href: "/guides", label: "Guides", note: "Straight answers, no jargon" },
  { href: "/compare", label: "Builder vs agency vs me", note: "An honest comparison" },
  { href: "/getting-started", label: "What I'll need from you", note: "The checklist, start to launch" },
] as const;

/**
 * The full-screen menu. It drops in from the top, the links rise in one
 * after another, and on wide screens a photograph beside them changes to
 * match whichever link is under the pointer.
 *
 * It is a modal dialog: focus moves into it, Tab stays inside it, Escape
 * closes it, and the page behind does not scroll.
 */
export function MenuOverlay({
  open,
  onClose,
  isActive,
}: {
  open: boolean;
  onClose: () => void;
  isActive: (href: string) => boolean;
}) {
  const panelRef = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(0);

  useEffect(() => {
    if (!open) return;
    const panel = panelRef.current;
    const first = panel?.querySelector<HTMLElement>("a[href]");
    const focusTimer = setTimeout(() => first?.focus({ preventScroll: true }), 80);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
        return;
      }
      if (event.key !== "Tab" || !panel) return;
      const focusable = panel.querySelectorAll<HTMLElement>("a[href], button:not([disabled])");
      if (!focusable.length) return;
      const firstEl = focusable[0];
      const lastEl = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === firstEl) {
        event.preventDefault();
        lastEl.focus();
      } else if (!event.shiftKey && document.activeElement === lastEl) {
        event.preventDefault();
        firstEl.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.__lenis?.stop();

    return () => {
      clearTimeout(focusTimer);
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previous;
      window.__lenis?.start();
    };
  }, [open, onClose]);

  return (
    <div
      id="site-menu"
      ref={panelRef}
      role="dialog"
      aria-modal="true"
      aria-label="Site menu"
      aria-hidden={!open}
      inert={!open}
      className={cn(
        "fixed inset-0 z-[65] flex flex-col bg-ink pt-header transition-[clip-path] duration-[900ms] ease-[var(--ease-out-expo)]",
        open ? "[clip-path:inset(0_0_0_0)]" : "[clip-path:inset(0_0_100%_0)]",
      )}
    >
      <div aria-hidden="true" className="bg-grain pointer-events-none absolute inset-0 opacity-[0.06] mix-blend-soft-light" />

      <div className="relative mx-auto flex w-full max-w-[96rem] flex-1 flex-col overflow-y-auto px-5 pb-6 sm:px-8 lg:px-12">
        <div className="flex items-center justify-between border-b border-line py-4 font-mono text-[10px] tracking-[0.24em] text-bone-dim uppercase">
          <span>Explore</span>
          <span className="hidden sm:inline">{site.location}</span>
        </div>

        <div className="grid flex-1 gap-10 py-5 lg:grid-cols-[1.25fr_1fr] lg:gap-16 lg:py-6">
          <nav aria-label="Menu" className="flex flex-col justify-center">
            <ul>
              {menuItems.map((item, index) => (
                <li key={item.href} className="border-b border-line">
                  <Link prefetch={false}
                    href={item.href}
                    onClick={onClose}
                    onMouseEnter={() => {
                      setHovered(index);
                      /* Each link a step higher, like running a finger
                         down a row of keys. */
                      note(index);
                    }}
                    onFocus={() => setHovered(index)}
                    aria-current={isActive(item.href) ? "page" : undefined}
                    className="group flex items-center justify-between gap-6 py-2.5 sm:py-3"
                  >
                    <span className="overflow-hidden">
                      <span
                        className={cn(
                          "block transition-transform duration-[900ms] ease-[var(--ease-out-expo)]",
                          open ? "translate-y-0" : "translate-y-full",
                        )}
                        style={{ transitionDelay: open ? `${180 + index * 60}ms` : "0ms" }}
                      >
                        <span
                          className={cn(
                            "block font-display text-[2.6rem] leading-[1] font-light tracking-[-0.03em] transition-[color,transform] duration-500 ease-[var(--ease-out-expo)] sm:text-6xl lg:text-[4.2rem] 2xl:text-[5rem]",
                            isActive(item.href) ? "text-accent" : "text-bone group-hover:translate-x-3 group-hover:text-accent",
                          )}
                        >
                          {item.label}
                        </span>
                        <span className="mt-1.5 block font-mono text-[10px] tracking-[0.22em] text-bone-dim uppercase">
                          {item.note}
                        </span>
                      </span>
                    </span>
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      aria-hidden="true"
                      className="size-7 shrink-0 text-bone-dim transition-all duration-500 ease-[var(--ease-out-expo)] group-hover:rotate-45 group-hover:text-accent sm:size-9"
                    >
                      <path d="M6 18L18 6M9 6h9v9" stroke="currentColor" strokeWidth="1.2" />
                    </svg>
                  </Link>
                </li>
              ))}
            </ul>

            {/* Resources: the free tools and reading, a step smaller than
                the main pages but in the same rising sequence. */}
            <div className="mt-8">
              <p
                className={cn(
                  "font-mono text-[10px] tracking-[0.24em] text-accent uppercase transition-opacity duration-700",
                  open ? "opacity-100" : "opacity-0",
                )}
                style={{ transitionDelay: open ? `${180 + menuItems.length * 60}ms` : "0ms" }}
              >
                Resources
              </p>
              <ul className="mt-3 grid gap-x-8 sm:grid-cols-2 xl:grid-cols-4">
                {resourceItems.map((item, index) => (
                  <li key={item.href} className="overflow-hidden border-t border-line">
                    <Link
                      prefetch={false}
                      href={item.href}
                      onClick={onClose}
                      onMouseEnter={() => note(menuItems.length + index)}
                      aria-current={isActive(item.href) ? "page" : undefined}
                      className={cn(
                        "group flex items-start justify-between gap-4 py-3 transition-transform duration-[900ms] ease-[var(--ease-out-expo)]",
                        open ? "translate-y-0" : "translate-y-full",
                      )}
                      style={{ transitionDelay: open ? `${240 + (menuItems.length + index) * 60}ms` : "0ms" }}
                    >
                      <span>
                        <span
                          className={cn(
                            "block font-display text-xl leading-tight font-light transition-colors sm:text-2xl",
                            isActive(item.href) ? "text-accent" : "text-bone group-hover:text-accent",
                          )}
                        >
                          {item.label}
                        </span>
                        <span className="mt-1 block font-mono text-[9px] tracking-[0.2em] text-bone-dim uppercase">{item.note}</span>
                      </span>
                      <span aria-hidden="true" className="mt-1 text-bone-dim transition-all duration-500 group-hover:rotate-45 group-hover:text-accent">
                        ↗
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </nav>

          {/* The photograph panel, wide screens only. All five images are
              stacked and cross-faded, so hovering never waits on a
              download. */}
          <div className="relative hidden min-h-[26rem] lg:block">
            <div className="hud-corners absolute -inset-3" aria-hidden="true" />
            <div data-ripple className="relative h-full overflow-hidden">
              {menuItems.map((item, index) => (
                <Image
                  key={item.href}
                  src={item.image}
                  alt={index === hovered ? item.alt : ""}
                  fill
                  sizes="40vw"
                  quality={90}
                  className={cn(
                    "object-cover transition-[opacity,transform] duration-[1100ms] ease-[var(--ease-out-expo)]",
                    index === hovered ? "scale-100 opacity-100" : "scale-[1.06] opacity-0",
                  )}
                />
              ))}
              <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink/85 via-transparent to-ink/30" />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 font-mono text-[10px] tracking-[0.2em] text-bone uppercase">
                <span>
                  Whitchurch, Shropshire
                  <span className="mt-1 block text-bone-dim">52.97° N · 2.68° W</span>
                </span>
                <span className="tabular-nums">
                  {String(hovered + 1).padStart(2, "0")} / {String(menuItems.length).padStart(2, "0")}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="grid gap-6 border-t border-line pt-5 text-sm sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="font-mono text-[10px] tracking-[0.22em] text-bone-dim uppercase">Email</p>
            <a href={`mailto:${site.email}`} className="mt-1.5 inline-flex min-h-11 items-center text-bone transition-colors hover:text-accent">
              {site.email}
            </a>
          </div>
          <div>
            <p className="font-mono text-[10px] tracking-[0.22em] text-bone-dim uppercase">Phone</p>
            <a href={`tel:${site.phone}`} className="mt-1.5 inline-flex min-h-11 items-center text-bone transition-colors hover:text-accent">
              {site.phoneDisplay}
            </a>
          </div>
          <div>
            <p className="font-mono text-[10px] tracking-[0.22em] text-bone-dim uppercase">Talk it through</p>
            <a
              href={booking.href}
              {...(booking.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className="mt-1.5 inline-flex min-h-11 items-center text-bone transition-colors hover:text-accent"
            >
              {booking.label}
            </a>
          </div>
          <div>
            <p className="font-mono text-[10px] tracking-[0.22em] text-bone-dim uppercase">Areas</p>
            <p className="mt-1.5 flex flex-wrap gap-x-4">
              {areas.map((area) => (
                <Link prefetch={false}
                  key={area.slug}
                  href={`/${area.slug}`}
                  onClick={onClose}
                  className="inline-flex min-h-11 items-center text-bone transition-colors hover:text-accent"
                >
                  {area.place}
                </Link>
              ))}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
