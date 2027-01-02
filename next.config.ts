import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* Not telling visitors (or scanners) what the site is built with. */
  poweredByHeader: false,

  images: {
    /**
     * Photographs are resized ahead of time by scripts/optimise-images.mjs
     * into public/_img (WebP, several widths each) and served as static
     * files through this loader. Resizing them on demand on the server
     * was taking over a second per image on Hostinger, uncached by its
     * CDN and lost on every deploy.
     *
     * These widths must match WIDTHS in that script.
     */
    loader: "custom",
    loaderFile: "./src/lib/image-loader.ts",
    deviceSizes: [640, 828, 1200, 1920],
    imageSizes: [256, 384],
  },

  /* The terms used to be a standalone HTML file. It is now a page in the
     site's own design; old links (including the privacy policy's) are sent
     on permanently. */
  async redirects() {
    return [
      { source: "/terms.html", destination: "/terms", permanent: true },
      /* www.sandpapersites.co.uk used to serve the whole site as a second
         copy, and Google had indexed pages at both addresses, splitting
         them between two URLs. Every www request now goes to the same page
         on the main address, with a 301 so search engines move it over. */
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.sandpapersites.co.uk" }],
        destination: "https://sandpapersites.co.uk/:path*",
        statusCode: 301,
      },
    ];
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
      /* Pre-sized photographs: the file name carries a hash of the image,
         so a changed photo gets a new name and these can be cached for a
         year without ever serving an old picture. */
      {
        source: "/_img/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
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
        source: "/((?!_next/static|_next/image|_img).*)",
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
