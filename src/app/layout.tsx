import type { Metadata, Viewport } from "next";
import { Anton, Inter, Space_Grotesk, Space_Mono } from "next/font/google";
import "./globals.css";
import { site } from "@/content/site";
import { MODE_SCRIPT } from "@/lib/mode";

/* Display face for headlines, readable sans for body. `swap` avoids FOIT. */
const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  /* No fixed weights: this loads Space Grotesk as a variable font, every
     weight from 300 to 700 in one file. The redesign needs that twice over:
     light and bold halves of the headlines, and headings that thicken from
     light to bold as they arrive ("sanding into shape"), which only works
     if the weights in between exist. */
  variable: "--font-space-grotesk",
  display: "swap",
});

/* Heavy condensed caps for the big statements and the ghost wordmarks — the
   thing that gives the Prabhu reference its punch. One weight, used sparingly
   and large; Space Grotesk still carries section headings and Inter the body,
   so this is a third tier rather than a replacement. */
const anton = Anton({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-anton",
  display: "swap",
});

/* Small technical labels: coordinates, counters, captions. Space Mono is
   Space Grotesk's sibling from the same foundry, so the two read as one
   family rather than a borrowed monospace. */
const spaceMono = Space_Mono({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-space-mono",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — Affordable Custom Websites for Small Businesses`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  /* The `keywords` meta tag was dropped here: Google has ignored it since
     2009 and it only invited the temptation to keyword-stuff. Targeting now
     lives in the copy, titles and structured data, which search engines
     actually read. */
  authors: [{ name: site.name }],
  creator: site.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_GB",
    url: site.url,
    siteName: site.name,
    title: `${site.name} — Affordable Custom Websites for Small Businesses`,
    description: site.description,
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} — Affordable Custom Websites for Small Businesses`,
    description: site.description,
  },
  robots: {
    index: true,
    follow: true,
  },
  /**
   * Search Console ownership, via env var so the token is not committed.
   * Set GOOGLE_SITE_VERIFICATION to the string Google gives you and the
   * meta tag appears; leave it unset and nothing is rendered. DNS
   * verification is the sturdier option and needs none of this — this
   * exists because the meta tag is the quicker of the two to get working.
   */
  verification: process.env.GOOGLE_SITE_VERIFICATION
    ? { google: process.env.GOOGLE_SITE_VERIFICATION }
    : undefined,
};

export const viewport: Viewport = {
  themeColor: "#050b16",
  width: "device-width",
  initialScale: 1,
  /* Zoom is never disabled — users must be able to scale text. */
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    /* suppressHydrationWarning: the inline script in <head> adds the motion tier to
       <html> before hydration, so the class React rendered and the class in
       the DOM differ by design. Without this, React reports a mismatch on
       every load. It suppresses the warning for this element's attributes
       only — it does not hide mismatches anywhere else in the tree. */
    <html
      lang="en-GB"
      className={`${spaceGrotesk.variable} ${inter.variable} ${anton.variable} ${spaceMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        {/* Stamps the motion tier before first paint, so there is never a
            flash of the wrong treatment. Keep in step with lib/mode.ts. */}
        <script dangerouslySetInnerHTML={{ __html: MODE_SCRIPT }} />
      </head>
      <body className="min-h-dvh antialiased">
        {/* Scroll-reveal starts hidden and is undone by JS. With JS off it
            would never fire, so show everything. Unlayered, so it beats the
            @layer utilities rule regardless of order. */}
        <noscript>
          <style>{`.reveal{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        {/* Site chrome — header, footer, aurora, smooth scroll — lives in
            the (site) route group rather than here, so a route can opt out
            of all of it by sitting outside that group. */}
        {children}

        {/* Stale-HTML safety net.
            A CDN or browser can hold a page from an earlier build, and a
            deploy deletes that build's hashed files — so the stylesheet 404s
            and the page renders with no CSS at all. This checks whether the
            stylesheet actually applied and, if not, reloads once against a
            cache-busting URL to pull fresh HTML. Guarded by sessionStorage so
            it can never loop, and it tidies the marker out of the URL on the
            way back. */}
        {/* Analytics.
            Cloudflare Web Analytics: free, sets no cookies and stores no
            personal data, so it needs no consent banner under PECR — which
            is the whole reason for choosing it over Google Analytics. A
            banner on a site this clean would cost more than the numbers are
            worth.

            Gated on the token so the tag is absent entirely until one is
            set, rather than loading a broken beacon on every page. */}
        {process.env.NEXT_PUBLIC_CF_BEACON_TOKEN && (
          <script
            defer
            src="https://static.cloudflareinsights.com/beacon.min.js"
            data-cf-beacon={JSON.stringify({
              token: process.env.NEXT_PUBLIC_CF_BEACON_TOKEN,
            })}
          />
        )}

        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{
  var KEY='sps_css_recover', MARK='__fresh';
  var applied=getComputedStyle(document.documentElement)
    .getPropertyValue('--color-navy-900').trim()!=='';
  var url=new URL(location.href);
  if(applied){
    sessionStorage.removeItem(KEY);
    if(url.searchParams.has(MARK)){
      url.searchParams.delete(MARK);
      history.replaceState(null,'',url.pathname+url.search+url.hash);
    }
    return;
  }
  if(sessionStorage.getItem(KEY))return;
  sessionStorage.setItem(KEY,'1');
  url.searchParams.set(MARK,Date.now());
  location.replace(url.toString());
}catch(e){}})();`,
          }}
        />

      </body>
    </html>
  );
}
