import type { SceneName } from "@/components/ui/Scene";

/**
 * Portfolio entries, newest real work last. Every entry here is a real,
 * paying client with a live site.
 *
 * The six concept builds that used to live here are gone. They were honest —
 * labelled as concepts throughout — but a real client beats six imagined ones
 * for anyone deciding whether to hire you, and keeping them alongside a real
 * build would only have diluted it.
 *
 * `concept: true` and the labelling around it are kept in the type, so a
 * speculative piece could be added again without pretending it was paid work.
 */

export type Project = {
  slug: string;
  name: string;
  sector: string;
  scene: SceneName;
  /** Key used to look up the mini-site preview, if one exists. */
  preview?: "cafe" | "trades" | "salon";
  /** Photograph under /public. Falls back to the illustrated Scene if absent. */
  image?: string;
  /**
   * Real, measured results, shown on the case study only when present, and
   * only with the client's agreement. Each needs its source and period, e.g.
   * { value: "1,240", label: "Google searches showing the cafe", source:
   * "Google Business Profile, Oct 2026" }. Never estimate or round up.
   */
  results?: { value: string; label: string; source: string }[];
  /**
   * What the client has now, in plain words, where there are no figures to
   * show. Statements of what the site does, never claims about numbers.
   */
  outcomes?: string[];
  /** A real desktop screenshot of the live home page, for the sand slider. */
  homeScreenshot?: string;
  /** Which part of `image` to keep when a frame crops it, as a Tailwind
   *  object-position class, e.g. "object-left". Centre if not set. */
  imageFocus?: string;
  /** Describes the photograph for screen readers and when it fails to load. */
  imageAlt?: string;
  /**
   * Screenshots of the finished site, shown on the detail page. These are
   * captures of the live site rather than mock-ups — the whole argument of
   * this page is that the work is real and you can go and look at it, so
   * illustrating it with anything invented would undercut it.
   */
  gallery?: { src: string; alt: string; caption: string }[];
  summary: string;
  concept: boolean;
  liveUrl?: string;
  tags: string[];
  /**
   * How the project appears in the home page's "Selected work" showcase:
   * the two-part title, the four facts under it, and the three layered
   * pictures (desktop behind, a second picture in the middle, the phone in
   * front). `desktop` is also what floats over the photograph in the hero.
   * `quote` puts the client's review beside the site there, and takes it out
   * of the reviews section further down so it is not shown twice.
   */
  showcase?: {
    title: [string, string];
    facts: [string, string][];
    middle: { src: string; alt: string; label: string; credit?: string };
    phone: string;
    phoneAlt: string;
    quote?: boolean;
    /** A silent recording of the live site scrolling, played over the
     *  desktop screenshot: the base name of the files in public/video
     *  (see LiveScreen). */
    video?: string;
  };
  /** The address as people would type it, for the browser bar in the hero. */
  domain?: string;
  /** For search results: the page title (kept under 60 characters with
   *  the site name added) and description (under 155). Falls back to the
   *  name, sector and summary. */
  seoTitle?: string;
  seoDescription?: string;
  /** Shown on the detail page. */
  brief: string;
  decisions: { title: string; body: string }[];
  accent: string;
};

export const projects: Project[] = [
  {
    slug: "dans-cafe",
    name: "Dan's Cafe",
    sector: "Café — Whitchurch, Shropshire",
    scene: "cafe",
    image: "/images/work-dans-cafe.jpg",
    homeScreenshot: "/images/hero-screen-danscafe.jpg",
    imageAlt:
      "Inside Dan's Cafe: a window bar lined with wooden stools under pendant bulbs, plants along the sill and the coffee board behind",
    preview: "cafe",
    domain: "danscafe.co.uk",
    showcase: {
      title: ["Dan's Cafe,", "Whitchurch."],
      facts: [
        ["Sector", "Café"],
        ["Place", "Whitchurch"],
        ["Built", "Design & build"],
        ["Looked after", "Hosting & edits"],
      ],
      middle: {
        src: "/images/work-dans-cafe.jpg",
        alt: "Inside Dan's Cafe: a window bar lined with wooden stools under pendant bulbs, plants along the sill and the coffee board behind",
        label: "Inside the cafe",
      },
      phone: "/images/work-dans-cafe-phone.jpg",
      phoneAlt: "The Dan's Cafe website on a phone",
      quote: true,
      video: "danscafe-scroll",
    },
    summary:
      "A Whitchurch breakfast and brunch cafe that people could find, read the menu for, and order from — without ringing to ask.",
    concept: false,
    liveUrl: "https://danscafe.co.uk/",
    gallery: [
      {
        src: "/images/work-dans-cafe-menu.jpg",
        alt: "The menu section of the Dan's Cafe website, showing four menu cards for all-day breakfast, mains, drinks and the kids' menu",
        caption:
          "The full menu on the page itself, split four ways so nobody scrolls past the thing they came for.",
      },
      {
        src: "/images/work-dans-cafe-socials.jpg",
        alt: "The socials section of the Dan's Cafe website, showing a grid of food photographs from the cafe",
        caption:
          "Their own food photography, pulled in as proof rather than stock pictures of somebody else's breakfast.",
      },
    ],
    tags: ["Single page", "Menu", "Collection orders", "Local SEO"],
    accent: "text-amber-300",
    brief:
      "Dan runs a breakfast, brunch and diner cafe on Bridgewater Street in Whitchurch. The food and the regulars were already there; the problem was everyone else. With no website, anyone searching for breakfast in Whitchurch found competitors first, and the questions that should answer themselves — what's on, when are you open, can I order ahead — were arriving by phone during service.",
    decisions: [
      {
        title: "One page, because that is the whole decision",
        body: "Someone deciding where to eat wants the menu, the hours and the address. Splitting those across five pages adds clicks between a hungry person and your door. Everything sits on one page in the order people ask for it, so the answer is always a scroll away rather than a navigation choice.",
      },
      {
        title: "The menu is the main event",
        body: "Not a PDF that downloads sideways on a phone. The full menu is real text on the page — readable one-handed, searchable by Google, and updatable in minutes when a price moves. Allergen information sits with it rather than on a separate sheet nobody finds.",
      },
      {
        title: "Order ahead for collection",
        body: "The single change that takes work off the counter. Collection orders come through the site instead of interrupting service, and people who were never going to ring now order anyway.",
      },
      {
        title: "Built to be found in Whitchurch",
        body: "Structured data tells Google this is a cafe, where it is, and when it is open, so the opening hours show in search results rather than making people click through. Address, phone and hours are consistent everywhere, which is what local search actually rewards.",
      },
      {
        title: "Fast on a phone, in a market town",
        body: "Most visits are someone standing outside deciding, often on patchy signal. The site is static HTML with compressed images and no page builder — it loads before they change their mind.",
      },
    ],
  },
  {
    slug: "flushplates",
    name: "FlushPlates.com",
    sector: "Hand-finished flush plates, UK-wide",
    scene: "trades",
    image: "/images/work-flushplates.jpg",
    homeScreenshot: "/images/hero-screen-flushplates.jpg",
    imageAlt:
      "The before-and-after slider on FlushPlates.com: a Geberit flush plate split down the middle, matt chrome on the left and brushed brass on the right",
    domain: "flushplates.com",
    showcase: {
      title: ["FlushPlates", ".com"],
      facts: [
        ["Sector", "Bathroom fittings"],
        ["Reach", "UK-wide"],
        ["Built", "Design & build"],
        ["Looked after", "Security & updates"],
      ],
      middle: {
        src: "/images/work-flushplates-split.jpg",
        alt: "A close-up from the before-and-after slider on FlushPlates.com: the same Geberit plate in matt chrome on the left and brushed brass on the right",
        label: "Before and after",
      },
      phone: "/images/work-flushplates-phone.jpg",
      phoneAlt: "The FlushPlates.com website on a phone",
      video: "flushplates-scroll",
    },
    summary:
      "A rebuilt website and enquiry system for a UK business that hand-finishes flush plates and bathroom fittings: one fast site, every enquiry tracked, and payment taken before any work starts.",
    concept: false,
    liveUrl: "https://flushplates.com/",
    gallery: [
      {
        src: "/images/work-flushplates-colours.jpg",
        alt: "The colours page: 'Start with your taps', with buttons for tap makers such as Axor, Gessi and Graff, and swatches of bronze, gold and red gold finishes",
        caption:
          "Start with your taps. Pick the brand and finish of the taps you've got, and see the plate finishes that blend with them.",
      },
      {
        src: "/images/work-flushplates-product.jpg",
        alt: "The Geberit Sigma page: a photo of the plate, the price from, the models finished, the popular finishes and how the service works",
        caption:
          "A clear page for every plate: the models finished, the popular finishes, and the price, with the exact figure confirmed before anyone pays.",
      },
      {
        src: "/images/work-flushplates-process.jpg",
        alt: "The 'How a plate gets its finish' section: three workshop photos above four steps, from posting the plate in to posting it back",
        caption:
          "How the service works, in four plain steps, so customers know what happens to their plate before they send it.",
      },
      {
        src: "/images/work-flushplates-guide.jpg",
        alt: "A FlushPlates.com guide to fixing common Geberit flush plate problems, with a quick answer box at the top and links to related fixes",
        caption:
          "Plain-English guides to common flush plate problems, each with a quick answer at the top.",
      },
    ],
    tags: ["E-commerce", "Enquiry portal", "Online payments", "Site migration"],
    seoTitle: "FlushPlates.com website and enquiry portal",
    seoDescription:
      "How I rebuilt FlushPlates.com: one fast website, a private enquiry portal, simple quoting, and payment taken before any work starts.",
    accent: "text-amber-300",
    brief:
      "A UK business offering a made-to-order finishing service for bathroom fittings, selling online to homeowners and trade customers. Their online presence was spread across two older websites on different platforms. They were slow, hard to update and inconsistent in their branding. Enquiries came in by email and were tracked by hand, so leads were easily missed and follow-ups relied on memory. There was no clear record of what had been agreed with each customer, and no simple way to take payment before work started.",
    decisions: [
      {
        title: "One fast new website",
        body: "A new, fast website built from scratch, with clear product pages, guides, real customer photos and an interactive before-and-after slider. It's designed to work well on phones.",
      },
      {
        title: "A private enquiry portal",
        body: "Every customer request lands in one place, with colour-coded status, reminders when replies are overdue, and \"last seen\" indicators so everyone knows when a message has been read.",
      },
      {
        title: "Simple quoting",
        body: "The team enters one price and the system works out tax and fees automatically. Customers confirm the terms before paying, and that agreement is recorded.",
      },
      {
        title: "Payment before the work",
        body: "Secure online payments, taken before any work begins.",
      },
      {
        title: "Search rankings kept",
        body: "The old site's pages were redirected page by page to the new site, and analytics and search tools were updated.",
      },
      {
        title: "Security and upkeep",
        body: "The site runs behind a content-protection and security network, with automatic security alerts for its software and a tested update process.",
      },
    ],
    outcomes: [
      "One fast, professional website instead of two dated ones.",
      "Every enquiry tracked from first message to payment, with nothing lost in email.",
      "A clear, timestamped record of every quote and agreement.",
      "Lower risk of unpaid work, because payment is taken upfront.",
      "A site that's easy to maintain and secure going forward.",
    ],
  },
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}
