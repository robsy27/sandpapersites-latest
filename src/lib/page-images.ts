/**
 * The photograph at the top of each main page, and the `sizes` it is shown
 * at. The header components read the sizes from here, and the background
 * warm-up (components/chrome/Warmup.tsx) uses both to fetch those photos
 * ahead of time, at exactly the width the page will ask for, so the copy
 * it fetches is the one the page uses.
 *
 * If a page's header photo changes, change it here too, or the warm-up
 * fetches the old one (harmless, just wasted).
 */

/* Home: on a phone the photo sits under grain and a dark gradient, so
   two-thirds of the screen-width density is plenty. */
export const HERO_SIZES = "(min-width: 1024px) 50vw, 66vw";

/* Inner pages: the same reasoning. On a phone the photo is a band under
   grain, and 100vw at a phone's 3x density fetched the 1200px copy, half
   as big again as it needed to be. */
export const HEADER_SIZES = "(min-width: 1024px) 46vw, 66vw";

export const pageImages: Record<string, { src: string; sizes: string }> = {
  "/": { src: "/images/graded/hero-clock.jpg", sizes: HERO_SIZES },
  "/services": { src: "/images/graded/menu-services.jpg", sizes: HEADER_SIZES },
  "/work": { src: "/images/graded/menu-work.jpg", sizes: HEADER_SIZES },
  "/about": { src: "/images/graded/about-park.jpg", sizes: HEADER_SIZES },
  "/contact": { src: "/images/graded/menu-contact.jpg", sizes: HEADER_SIZES },
  "/guides": { src: "/images/graded/park-path.jpg", sizes: HEADER_SIZES },
  "/compare": { src: "/images/graded/church-street.jpg", sizes: HEADER_SIZES },
  "/website-check": { src: "/images/graded/menu-services.jpg", sizes: HEADER_SIZES },
  "/getting-started": { src: "/images/graded/menu-contact.jpg", sizes: HEADER_SIZES },
};

/** Pages warmed in the background after the current page has loaded. */
export const warmPaths = ["/", "/services", "/work", "/about", "/contact"];
