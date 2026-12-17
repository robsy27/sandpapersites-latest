import Link from "next/link";
import { booking, navLinks, resourceItems, site } from "@/content/site";
import { areas } from "@/content/areas";
import { trades } from "@/content/trades";
import { Icon } from "@/components/ui/Icon";
import { Frame } from "@/components/premium/Frame";
import { FooterMark } from "@/components/premium/FooterMark";

const linkClass =
  "inline-flex min-h-11 items-center gap-2.5 text-[0.9375rem] text-mist-300 transition-colors hover:text-accent";

/**
 * The footer: a statement, the pages as large tiles, the same lists as
 * before (pages, areas served, contact — the area links matter for local
 * search, so they stay sitewide), and the business name set across the
 * full width as the last thing on the page.
 */
export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-line bg-ink pb-20 md:pb-0">
      <Frame>
        <div className="grid gap-10 py-16 lg:grid-cols-12 lg:py-24">
          <div className="lg:col-span-6">
            <p className="font-display text-4xl leading-[1.02] tracking-[-0.035em] sm:text-5xl lg:text-6xl">
              <span className="block font-bold text-bone">Built in Whitchurch.</span>
              <span className="block font-light text-bone-dim">Looked after for good.</span>
            </p>
            <p className="mt-6 max-w-sm text-[0.9375rem] leading-relaxed text-mist-400">
              Custom-built, properly hosted websites for small local businesses.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-px self-end border border-line bg-line sm:grid-cols-4 lg:col-span-6">
            {navLinks.map((link) => (
              <Link prefetch={false}
                key={link.href}
                href={link.href}
                className="group flex min-h-24 flex-col justify-between bg-ink p-4 transition-colors hover:bg-ink-2"
              >
                <span aria-hidden="true" className="self-end text-bone-dim transition-all duration-500 group-hover:rotate-45 group-hover:text-accent">
                  ↗
                </span>
                <span className="font-display text-lg text-bone transition-colors group-hover:text-accent">{link.label}</span>
              </Link>
            ))}

            {/* Resources is a group rather than a page, so it gets the full
                width under the four page tiles, with each tool linked. */}
            <div className="col-span-2 bg-ink p-4 sm:col-span-4">
              <p className="flex items-baseline justify-between gap-4">
                <span className="font-display text-lg text-bone">Resources</span>
                <span className="font-mono text-[10px] tracking-[0.22em] text-bone-dim uppercase">Free tools</span>
              </p>
              <ul className="mt-3 grid gap-x-6 sm:grid-cols-2">
                {resourceItems.map((item) => (
                  <li key={item.href}>
                    <Link
                      prefetch={false}
                      href={item.href}
                      className="group flex min-h-11 items-center justify-between gap-3 border-t border-line text-[0.9375rem] text-mist-300 transition-colors hover:text-accent"
                    >
                      {item.label}
                      <span aria-hidden="true" className="text-bone-dim transition-all duration-500 group-hover:rotate-45 group-hover:text-accent">
                        ↗
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="grid gap-10 border-t border-line py-12 sm:grid-cols-2 lg:grid-cols-[1.1fr_1fr_1fr_minmax(15.5rem,1.2fr)]">
          <div>
            <h2 className="font-mono text-[10px] tracking-[0.24em] text-bone-dim uppercase">Pages</h2>
            <ul className="mt-4 grid grid-cols-2 gap-x-6">
              <li>
                <Link prefetch={false} href="/" className={linkClass}>Home</Link>
              </li>
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link prefetch={false} href={link.href} className={linkClass}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-mono text-[10px] tracking-[0.24em] text-bone-dim uppercase">Resources</h2>
            <ul className="mt-4">
              {[
                ...resourceItems.map((r) => [r.href, r.label] as [string, string]),
                ...trades.map((t) => [`/websites-for/${t.slug}`, `Websites for ${t.plural}`] as [string, string]),
              ].map(([href, label]) => (
                <li key={href}>
                  <Link prefetch={false} href={href} className={linkClass}>{label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-mono text-[10px] tracking-[0.24em] text-bone-dim uppercase">Areas served</h2>
            <ul className="mt-4">
              {areas.map((area) => (
                <li key={area.slug}>
                  <Link prefetch={false} href={`/${area.slug}`} className={linkClass}>Websites in {area.place}</Link>
                </li>
              ))}
              <li>
                <span className="inline-flex min-h-11 items-center text-[0.9375rem] text-mist-400">&amp; anywhere in the UK</span>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="font-mono text-[10px] tracking-[0.24em] text-bone-dim uppercase">Get in touch</h2>
            <ul className="mt-4">
              <li>
                <a href={`mailto:${site.email}`} className={`${linkClass} break-words`}>
                  <Icon name="mail" className="size-4 shrink-0 text-accent" />
                  {site.email}
                </a>
              </li>
              <li>
                <a href={`tel:${site.phone}`} className={linkClass}>
                  <Icon name="phone" className="size-4 shrink-0 text-accent" />
                  {site.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={booking.href}
                  {...(booking.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className={linkClass}
                >
                  <Icon name="calendar" className="size-4 shrink-0 text-accent" />
                  {booking.label}
                </a>
              </li>
              {site.social.linkedin && (
                <li>
                  <a href={site.social.linkedin} target="_blank" rel="noopener noreferrer" className={linkClass}>
                    <Icon name="linkedin" className="size-4 shrink-0 text-accent" />
                    LinkedIn
                  </a>
                </li>
              )}
              {/* Ties this domain to the Google Business Profile in words a
                  crawler can see, not only in the structured data. */}
              {site.social.google && (
                <li>
                  <a href={site.social.google} target="_blank" rel="noopener noreferrer" className={linkClass}>
                    <Icon name="star" className="size-4 shrink-0 text-accent" />
                    Sandpaper Sites on Google
                  </a>
                </li>
              )}
            </ul>
          </div>
        </div>

        <div className="relative z-10 flex flex-col gap-4 border-t border-line py-6 font-mono text-[10px] tracking-[0.18em] text-bone-dim uppercase lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-6">
            <p>&copy; {new Date().getFullYear()} {site.name}</p>
            <p className="flex gap-6">
              <Link prefetch={false} href="/terms" className="inline-flex min-h-11 items-center transition-colors hover:text-accent">Terms</Link>
              <a href="/privacy.html" className="inline-flex min-h-11 items-center transition-colors hover:text-accent">Privacy</a>
            </p>
          </div>
          <p>Built and looked after in-house — like yours would be.</p>
          <a href="#main" className="inline-flex min-h-11 items-center gap-2 transition-colors hover:text-accent">
            Back to top <span aria-hidden="true">↑</span>
          </a>
        </div>
      </Frame>

      {/* The name, full width, as the last thing on the page. Decoration
          only, so it ignores the pointer: the letters are so tall that their
          box reaches up over the Terms, Privacy and Back to top links above,
          and without this it swallowed their clicks. */}
      <div aria-hidden="true" className="pointer-events-none relative -mb-[0.18em] flex items-center justify-center gap-[2vw] px-4 select-none">
        <FooterMark className="size-[9vw] shrink-0 text-accent/40" />
        <span className="font-poster text-[13.5vw] leading-[0.8] tracking-[0.01em] whitespace-nowrap text-bone/[0.06] uppercase">
          {site.name}
        </span>
      </div>
    </footer>
  );
}
