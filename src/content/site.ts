/**
 * Global site details. Edit these values to update the header, footer,
 * contact page and SEO metadata everywhere at once.
 */

export const site = {
  name: "Sandpaper Sites",
  tagline: "Custom websites for local business",
  description:
    "Sandpaper Sites builds, hosts and maintains affordable custom websites for small businesses across Shropshire and Cheshire. A professional site at a fair price — no agency overhead, no DIY builders.",
  /** Used for canonical URLs, sitemap and Open Graph. Update before launch. */
  url: "https://sandpapersites.co.uk",
  email: "contact@sandpapersites.co.uk",
  /** E.164 for tel: links and structured data — no spaces, so dialling works everywhere. */
  phone: "+447706261786",
  /** How it reads on the page. */
  phoneDisplay: "07706 261 786",
  location: "Shropshire, Cheshire and across the UK",
  /**
   * Booking link for the "Arrange a call" buttons.
   *
   * To use Google Calendar: open Google Calendar, Create > Appointment
   * schedule, set your availability and a 30-minute slot length, then use
   * "Share" > "Copy link". It looks like:
   *
   *   https://calendar.app.google/XXXXXXXXXXXX
   *
   * Paste it below. Bookings then appear straight in that Google account's
   * calendar and inbox — no extra service in between.
   *
   * While this is null, every "Arrange a call" button routes to /contact
   * rather than pointing at a URL that 404s. Setting it also switches the
   * buttons to open in a new tab and relabels them "Book a 30-min call".
   */
  bookingUrl: "https://calendar.app.google/MAJrVk7QHEqhukmcA" as string | null,
  /**
   * Real profile URLs only. These are published in the LocalBusiness
   * structured data, so pointing at pages that don't exist tells search
   * engines about profiles they then fail to find. Add them once the
   * accounts are live.
   */
  social: {
    linkedin: "https://www.linkedin.com/in/tom-robinson-477023431/" as string | null,
    facebook: null as string | null,
    instagram: null as string | null,
    /**
     * Google Business Profile, in canonical CID form rather than the
     * maps.app.goo.gl short link or a share URL — those are redirects with
     * tracking parameters and no guarantee of staying put. The CID is the
     * profile's permanent identifier.
     *
     * This is what explicitly ties the site to the profile, which is what
     * the map pack and the "sandpaper sites" brand query rely on.
     */
    google: "https://maps.google.com/?cid=4613831360892109151" as string | null,
  },
} as const;

/**
 * The Google rating, as shown on the Google Business Profile.
 *
 * Read by hand from the profile and dated, because it is shown on the site
 * as a fact. Update `score`, `count` and `checked` together whenever it
 * changes; never round up or drop the count.
 */
export const googleRating = {
  score: "5.0",
  count: 2,
  checked: "5 December 2026",
} as const;

/**
 * The free tools and reading, grouped as "Resources" in the header, the
 * full-screen menu and the footer. Kept here rather than in a component so
 * every one of those can read it.
 */
export const resourceItems = [
  { href: "/website-check", label: "Free website check", note: "Score your site in 30 seconds" },
  { href: "/guides", label: "Guides", note: "Straight answers, no jargon" },
  { href: "/compare", label: "Builder vs agency vs me", note: "An honest comparison" },
  { href: "/getting-started", label: "What I'll need from you", note: "The checklist, start to launch" },
] as const;

export const navLinks = [
  { href: "/services", label: "Services" },
  { href: "/work", label: "Work" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;

/**
 * Where "Book a call" should point.
 *
 * With a real booking URL set it opens that in a new tab; without one it
 * sends people to the contact page, so the call to action is always live.
 */
export const booking = {
  href: site.bookingUrl ?? "/contact",
  external: site.bookingUrl !== null,
  label: site.bookingUrl ? "Book a 30-min call" : "Arrange a call",
} as const;
