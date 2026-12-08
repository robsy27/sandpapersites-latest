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
  };
  /** The address as people would type it, for the browser bar in the hero. */
  domain?: string;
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
    slug: "bathroomfurniture-uk",
    name: "bathroomfurniture.uk",
    sector: "Bathroom furniture, UK-wide",
    scene: "trades",
    image: "/images/work-bathroomfurniture.jpg",
    /* The range name and price sit on the left of this capture. */
    imageFocus: "object-left",
    homeScreenshot: "/images/hero-screen-bathroomfurniture.jpg",
    imageAlt:
      "The Salgar Biba range page on bathroomfurniture.uk: a fluted walnut vanity unit, 'From £504 RRP inc VAT', with Build your Biba and Enquire now buttons",
    domain: "bathroomfurniture.uk",
    showcase: {
      title: ["bathroom", "furniture.uk"],
      facts: [
        ["Sector", "Bathroom furniture"],
        ["Reach", "UK-wide"],
        ["Built", "Design & build"],
        ["Looked after", "Hosting & edits"],
      ],
      middle: {
        src: "/images/work-bathroomfurniture-mapcrop.jpg",
        alt: "The showroom map on bathroomfurniture.uk, with authorised Salgar showrooms pinned from Preston to Cardiff",
        label: "The showroom map",
        credit: "Map © OpenStreetMap",
      },
      phone: "/images/work-bathroomfurniture-phone.jpg",
      phoneAlt: "The bathroomfurniture.uk website on a phone",
    },
    summary:
      "An independent UK guide to Salgar bathroom furniture: every range with its UK price and stock, and every enquiry passed to an authorised showroom near the customer.",
    concept: false,
    liveUrl: "https://bathroomfurniture.uk/",
    gallery: [
      {
        src: "/images/work-bathroomfurniture-builder.jpg",
        alt: "The Build your Biba section: three Biba vanity units, each with width and finish choices, the RRP, the stock status and the product code",
        caption:
          "Pick a width and a finish and the exact product code, the RRP and the stock status change with it.",
      },
      {
        src: "/images/work-bathroomfurniture-compare.jpg",
        alt: "The compare finishes section: one bathroom photo split down the middle by a handle, Terracota on the left and Montana Oak on the right",
        caption:
          "Two finishes in the same room, split by a handle you drag. Much easier than picturing it from a swatch.",
      },
      {
        src: "/images/work-bathroomfurniture-map.jpg",
        alt: "The Salgar showrooms page: a postcode search, filters for each range, a list of showrooms and a map of England and Wales with their pins",
        caption:
          "The showroom finder. Search by postcode, filter by the ranges each showroom has on display, and enquire from the result.",
      },
      {
        src: "/images/work-bathroomfurniture-login.jpg",
        alt: "The showroom login, shown on a phone: a new enquiry for a Biba 800 mm in Walnut Maya, with Accept, Contacted, Quoted and Sold steps",
        caption:
          "What the showrooms get: every enquiry in a login on their phone, accepted and tracked through to a sale.",
      },
    ],
    tags: ["Product configurator", "Showroom finder", "Showroom login", "Paid listings"],
    accent: "text-amber-300",
    brief:
      "Bob is an independent sales agent who represents bathroom brands to retailers, in the UK and abroad. One of them is Salgar, a family firm that has made bathroom furniture in Zaragoza since 1947 and sells only through authorised showrooms, never online. Finding clear, UK-specific information about a Spanish brand was hard: prices sat in different books, stock varied, and there was nowhere to see the whole range in one place. The showrooms that stock Salgar wanted customers who had come looking for it, rather than clicks that might never turn into a call. Bob needed one site that shows the range properly, sends every serious enquiry to a genuine showroom near the customer, and gives those showrooms a reason to sign up to it.",
    decisions: [
      {
        title: "A guide, not a shop",
        body: "Salgar can't be bought online, so the site doesn't pretend otherwise. Every range is there with its sizes, its finishes, its RRP including VAT and how quickly it arrives: a few days from UK stock, four to five weeks from Spain. Every route through the site ends in the same place, an enquiry to an authorised showroom. It also says plainly that it is an independent guide, not Salgar's own website.",
      },
      {
        title: "Pick the exact piece",
        body: "Each range page works like a configurator. Choose a width and a finish and you see the product code, the price and whether it is in UK stock. Tap the room photos to change the finish, or drag a handle to put two finishes side by side in the same room. Anything you like goes on a saved list, and the whole list goes off in one enquiry.",
      },
      {
        title: "Every enquiry goes to a real showroom",
        body: "Type a postcode and the site finds the nearest authorised Salgar showrooms, on a map you can filter by the ranges each one has on display. The customer chooses a showroom on the enquiry form, or the site sends it to the nearest one. Customers deal with a genuine Salgar dealer, and the dealer gets someone who already knows what they want.",
      },
      {
        title: "A login for every showroom",
        body: "Showrooms apply to be listed, are checked as approved Salgar dealers, and pay a monthly subscription through Stripe. Each one gets its own page, a pin on the map and a login with no password to remember: a sign-in link arrives by email. From there they accept an enquiry, ring the customer, and mark it contacted, quoted or sold. Places are spread by area, so each showroom has its own patch.",
      },
      {
        title: "Answers before anyone has to ask",
        body: "Guides comparing the ranges, FAQs, brochures, technical information, delivery times, and a Retailer of the Month feature that keeps the showrooms involved. Each page answers a question people actually search for, which is how a site like this gets found by someone halfway through planning a bathroom.",
      },
    ],
  },
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}
