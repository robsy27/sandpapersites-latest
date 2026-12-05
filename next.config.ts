import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    /**
     * AVIF first, WebP second, original last. Next negotiates per request
     * from the browser's Accept header, so anything that cannot read AVIF
     * simply gets the WebP it was already getting.
     *
     * AVIF typically lands 20-30% smaller than WebP at the same quality,
     * and every image on this site is a photograph or a screenshot, which
     * is exactly where that gap is widest. It costs a little more CPU on
     * first encode; the result is cached afterwards.
     */
    formats: ["image/avif", "image/webp"],

    /**
     * Next 16 only serves the qualities it is told about, and the default
     * is [75] alone. Every photograph on the site was therefore being
     * re-encoded at 75 whatever its `quality` prop said, which is what
     * left the finer detail — brickwork, lettering, foliage — looking
     * blocky once a photograph was shown large.
     *
     * 90 is for photographs shown at a meaningful size (framed photos, the
     * mosaic, full-width bands). Backdrops that sit under a heavy scrim
     * stay on the default 75, where the extra bytes would buy nothing.
     */
    qualities: [75, 90],
  },

  async headers() {
    /**
     * The immutable rule below is only safe once filenames are
     * content-hashed, which happens in a production build. The dev server
     * reuses a single filename for the whole session, so caching it for a
     * year told the browser to keep serving stale CSS — and `immutable`
     * means even a normal reload will not revalidate it. That is what made
     * the layout appear to break repeatedly in development.
     */
    const isDev = process.env.NODE_ENV === "development";

    return [
      /* Security headers on every response. Hostinger's own CDN adds only
         upgrade-insecure-requests, so these are the site's:

           HSTS          browsers only ever use HTTPS for this domain
           nosniff       files are never run as a type they were not sent as
           frame rules   the site cannot be framed by another site, which is
                         what clickjacking needs
           Referrer      other sites see only the domain a visitor came from
           Permissions   camera, microphone, location and payment APIs are
                         switched off, since the site uses none of them
           CSP           no plugins, no <base> hijacking, forms only post
                         back to this site. Scripts are not restricted here:
                         the site's small inline scripts (the motion-tier
                         stamp, structured data) would need per-request
                         nonces, which a fully static site cannot give. */
      {
        source: "/:path*",
        headers: [
          { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()",
          },
          {
            key: "Content-Security-Policy",
            value: "frame-ancestors 'self'; base-uri 'self'; form-action 'self'; object-src 'none'",
          },
        ],
      },
      {
        source: "/_next/static/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: isDev
              ? "no-store, must-revalidate"
              : "public, max-age=31536000, immutable",
          },
        ],
      },
      {
        /**
         * Everything else — HTML in particular.
         *
         * HTML must never outlive the assets it references. A deploy deletes
         * the previous build's hashed files, so any cached page still asking
         * for them gets a 404 and renders unstyled.
         *
         * The earlier `s-maxage=60, stale-while-revalidate=300` allowed the
         * CDN to serve stale HTML for up to six minutes after a deploy,
         * which is exactly that failure: an old page pointing at a stylesheet
         * that no longer exists.
         *
         * `max-age=0, must-revalidate` means every request revalidates before
         * the page is used. With an ETag that is a cheap 304 rather than a
         * full fetch, and the origin answers in around 20ms, so the cost is
         * negligible against never serving a broken page.
         *
         * The negative lookahead leaves the immutable rule above intact.
         */
        source: "/((?!_next/static|_next/image).*)",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=0, must-revalidate",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
