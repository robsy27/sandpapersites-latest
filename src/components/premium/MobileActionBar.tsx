"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/cn";
import { site } from "@/content/site";
import { Icon } from "@/components/ui/Icon";

/**
 * On phones, a bar fixed to the bottom of the screen: call, WhatsApp, or
 * get a quote, one thumb-tap away wherever you are on the page.
 *
 * It slides up once you have scrolled past the first screen (the hero
 * already has its own buttons) and stays out of the way on tablets and
 * desktops, which have the header. It sits above the iPhone home bar.
 *
 * WhatsApp opens a chat with the business number, the same one the
 * marketing video's QR code points to.
 */
export function MobileActionBar() {
  const [shown, setShown] = useState(false);
  const pathname = usePathname();
  const whatsapp = `https://wa.me/${site.phone.replace(/\D/g, "")}`;

  useEffect(() => {
    const onScroll = () => setShown(window.scrollY > window.innerHeight * 0.6);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  const item =
    "flex min-h-14 flex-1 flex-col items-center justify-center gap-1 font-mono text-[9px] tracking-[0.18em] uppercase transition-colors";

  return (
    <nav
      aria-label="Quick contact"
      className={cn(
        "fixed inset-x-0 bottom-0 z-[60] border-t border-line bg-ink/90 pb-[env(safe-area-inset-bottom)] backdrop-blur-xl transition-transform duration-500 ease-[var(--ease-out-expo)] md:hidden",
        shown ? "translate-y-0" : "translate-y-full",
      )}
    >
      <div className="flex divide-x divide-line">
        <a href={`tel:${site.phone}`} className={cn(item, "text-bone active:text-accent")}>
          <Icon name="phone" className="size-4 text-accent" />
          Call
        </a>
        <a href={whatsapp} target="_blank" rel="noopener noreferrer" className={cn(item, "text-bone active:text-accent")}>
          <svg viewBox="0 0 24 24" className="size-4 text-accent" fill="currentColor" aria-hidden="true">
            <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.3a.5.5 0 0 0 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.1 5.1 0 0 0 1.1 2.7 11.7 11.7 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.8-1.3 2.2 2.2 0 0 0 .2-1.3c-.1-.1-.3-.2-.6-.3Z" />
          </svg>
          WhatsApp
        </a>
        <Link href="/contact" className={cn(item, "bg-accent text-ink")}>
          <Icon name="mail" className="size-4" />
          Get a quote
        </Link>
      </div>
    </nav>
  );
}
