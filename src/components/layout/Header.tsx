"use client";

import { Fragment, useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/cn";
import { site } from "@/content/site";
import { Logo } from "./Logo";
import { MenuOverlay, menuItems } from "./MenuOverlay";
import { resourceItems } from "@/content/site";
import { SoundToggle } from "@/components/premium/SoundToggle";
import { play } from "@/lib/sound";

/**
 * The bar across the top, and the button that opens the full-screen menu.
 *
 * Transparent over the top of the page so the hero reads edge to edge, then
 * backed and hairlined once you scroll. On wide screens the four main links
 * sit in the bar with a small label above each saying what is behind it;
 * below that, everything lives in the menu.
 */
export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const toggleRef = useRef<HTMLButtonElement>(null);

  const headerRef = useRef<HTMLElement>(null);

  /* Condense the bar once you leave the top, and fill the logo's outline as
     a reading-progress ring (see Logo's `progress`). */
  useEffect(() => {
    let frame = 0;
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        const p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
        headerRef.current?.style.setProperty("--p", p.toFixed(4));
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  /* Close on navigation, adjusted during render rather than in an effect. */
  const [renderedPath, setRenderedPath] = useState(pathname);
  if (renderedPath !== pathname) {
    setRenderedPath(pathname);
    setOpen(false);
  }

  const close = useCallback(() => {
    play("close");
    setOpen(false);
    toggleRef.current?.focus();
  }, []);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

  const barLinks = menuItems.filter((item) => item.href !== "/");

  return (
    <>
      <header
        ref={headerRef}
        className={cn(
          "fixed inset-x-0 top-0 z-[70] transition-[background-color,border-color,backdrop-filter] duration-500",
          scrolled && !open
            ? "border-b border-line bg-ink/75 backdrop-blur-xl"
            : "border-b border-transparent bg-gradient-to-b from-ink/80 to-transparent",
        )}
      >
        <div className="mx-auto flex h-header max-w-[96rem] items-center justify-between gap-6 px-5 sm:px-8 lg:px-12">
          <Link
            href="/"
            className="group flex min-h-11 items-center gap-3 text-bone"
            aria-label={`${site.name}, home`}
          >
            <Logo
              id="site-logo-mark"
              progress
              className="size-8 text-accent transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:rotate-[-8deg]"
            />
            <span className="flex flex-col">
              <span className="font-poster text-[1.3rem] leading-none tracking-[0.03em] uppercase">
                {site.name}
              </span>
              <span className="mt-1 font-mono text-[9px] leading-none tracking-[0.28em] text-bone-dim uppercase">
                Websites · Whitchurch
              </span>
            </span>
          </Link>

          {/* From 1440px: at 1280 and 1366 (common laptop widths) the links,
              the sound switch and the button did not fit, and "Get in
              touch" broke onto two lines. Below this, the Menu button
              carries every link. */}
          <nav aria-label="Main" className="hidden items-stretch min-[1440px]:flex">
            {barLinks.map((item) => (
              <Fragment key={item.href}>
              {item.href === "/contact" && <ResourcesMenu isActive={isActive} />}
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive(item.href) ? "page" : undefined}
                className="group relative flex min-h-11 flex-col justify-center px-5"
              >
                <span className="font-mono text-[9px] tracking-[0.22em] text-bone-dim/70 uppercase">
                  {item.note}
                </span>
                <span
                  className={cn(
                    "mt-1 flex items-center gap-1.5 font-display text-[15px] font-medium transition-colors duration-300",
                    isActive(item.href) ? "text-accent" : "text-bone group-hover:text-accent",
                  )}
                >
                  {item.label}
                </span>
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute right-5 bottom-0 left-5 h-px origin-left bg-accent transition-transform duration-500 ease-[var(--ease-out-expo)]",
                    isActive(item.href) ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100",
                  )}
                />
              </Link>
              </Fragment>
            ))}
          </nav>

          <div className="flex items-center gap-1 sm:gap-3">
            <SoundToggle />
            <Link
              href="/contact"
              data-magnetic
              className="group hidden min-h-11 items-center gap-3 border border-line-strong py-2 pr-2 pl-4 font-mono text-[11px] tracking-[0.18em] text-bone uppercase transition-colors duration-300 hover:border-accent sm:inline-flex"
            >
              Get in touch
              <span className="inline-flex size-7 items-center justify-center bg-accent text-ink transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:-rotate-45">
                <svg viewBox="0 0 16 16" className="size-3.5" fill="none" aria-hidden="true">
                  <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.6" />
                </svg>
              </span>
            </Link>

            <button
              ref={toggleRef}
              type="button"
              data-sound-silent
              onClick={() => {
                play(open ? "close" : "open");
                setOpen((v) => !v);
              }}
              aria-expanded={open}
              aria-controls="site-menu"
              className="group inline-flex min-h-11 items-center gap-3 px-2 font-mono text-[11px] tracking-[0.2em] text-bone uppercase"
            >
              <span className="hidden sm:inline">{open ? "Close" : "Menu"}</span>
              <span className="relative block h-3 w-7" aria-hidden="true">
                <span
                  className={cn(
                    "absolute right-0 h-px bg-bone transition-all duration-500 ease-[var(--ease-out-expo)]",
                    open ? "top-1.5 w-7 rotate-45" : "top-0 w-7 group-hover:w-5",
                  )}
                />
                <span
                  className={cn(
                    "absolute right-0 h-px bg-bone transition-all duration-500 ease-[var(--ease-out-expo)]",
                    open ? "top-1.5 w-7 -rotate-45" : "top-3 w-5 group-hover:w-7",
                  )}
                />
              </span>
              <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
            </button>
          </div>
        </div>
      </header>

      <MenuOverlay open={open} onClose={close} isActive={isActive} />
    </>
  );
}

/**
 * "Resources" in the header bar: a small panel of the free tools and
 * guides that drops down on hover, or on click or Enter for keyboards and
 * touch. Escape or moving away closes it.
 */
function ResourcesMenu({ isActive }: { isActive: (href: string) => boolean }) {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);
  const active = resourceItems.some((item) => isActive(item.href));
  const pathname = usePathname();

  /* Close on navigation, adjusted during render. */
  const [renderedPath, setRenderedPath] = useState(pathname);
  if (renderedPath !== pathname) {
    setRenderedPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onDown = (e: PointerEvent) => {
      if (!wrapRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
    };
  }, [open]);

  return (
    <div
      ref={wrapRef}
      className="relative flex"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button
        type="button"
        aria-expanded={open}
        aria-controls="resources-panel"
        onClick={() => setOpen((v) => !v)}
        className="group relative flex min-h-11 cursor-pointer flex-col justify-center px-5 text-left"
      >
        <span className="font-mono text-[9px] tracking-[0.22em] text-bone-dim/70 uppercase">Free tools</span>
        <span
          className={cn(
            "mt-1 flex items-center gap-1.5 font-display text-[15px] font-medium transition-colors duration-300",
            active || open ? "text-accent" : "text-bone group-hover:text-accent",
          )}
        >
          Resources
          <svg
            viewBox="0 0 12 12"
            aria-hidden="true"
            className={cn("size-2.5 transition-transform duration-500", open && "rotate-180")}
            fill="none"
          >
            <path d="M2 4l4 4 4-4" stroke="currentColor" strokeWidth="1.4" />
          </svg>
        </span>
        <span
          aria-hidden="true"
          className={cn(
            "absolute right-5 bottom-0 left-5 h-px origin-left bg-accent transition-transform duration-500 ease-[var(--ease-out-expo)]",
            active || open ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100",
          )}
        />
      </button>

      <div
        id="resources-panel"
        className={cn(
          "absolute top-full left-0 w-[22rem] pt-3 transition-[opacity,transform] duration-500 ease-[var(--ease-out-expo)]",
          open ? "pointer-events-auto translate-y-0 opacity-100" : "pointer-events-none -translate-y-2 opacity-0",
        )}
        inert={!open}
      >
        <ul className="border border-line-strong bg-ink/95 p-2 shadow-[0_30px_60px_-20px_rgba(0,0,0,0.9)] backdrop-blur-xl">
          {resourceItems.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={isActive(item.href) ? "page" : undefined}
                className="group flex items-center justify-between gap-4 px-4 py-3.5 transition-colors hover:bg-ink-2"
              >
                <span>
                  <span
                    className={cn(
                      "block font-display text-base transition-colors",
                      isActive(item.href) ? "text-accent" : "text-bone group-hover:text-accent",
                    )}
                  >
                    {item.label}
                  </span>
                  <span className="mt-0.5 block font-mono text-[9px] tracking-[0.2em] text-bone-dim uppercase">{item.note}</span>
                </span>
                <span aria-hidden="true" className="text-bone-dim transition-all duration-500 group-hover:rotate-45 group-hover:text-accent">
                  ↗
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
