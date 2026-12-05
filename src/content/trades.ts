/**
 * Pages for particular kinds of business: /websites-for/<slug>.
 *
 * Same rule as the town pages: every one is written separately and says
 * something true about how that kind of business wins customers. Google
 * treats near-identical pages with a word swapped as doorway pages, which
 * can cost rankings rather than earn them. Proof is real only: Dan's Cafe
 * is the one case study, so only the café page shows it.
 */
import type { IconName } from "@/components/ui/Icon";

export type Trade = {
  slug: string;
  /** "cafés", used in sentences. */
  plural: string;
  title: string;
  description: string;
  heading: string;
  lead: string;
  image: string;
  imageAlt: string;
  /** How customers find and choose this kind of business. */
  context: string[];
  /** What the site has to do, specifically for this trade. */
  needs: { icon: IconName; title: string; body: string }[];
  /** Built-in features, phrased for this trade. */
  features: string[];
  /** Slug of a real case study in content/portfolio.ts, if one fits. */
  caseStudy?: string;
};

export const trades: Trade[] = [
  {
    slug: "cafes",
    plural: "cafés and restaurants",
    title: "Websites for Cafés and Restaurants",
    description:
      "Websites for cafés, coffee shops and restaurants: the menu on the page, opening hours that are right, and ordering for collection. Built and looked after by one person in Whitchurch.",
    heading: "Websites for cafés that put the menu first.",
    lead: "People deciding where to eat want three things: the menu, the hours, and how to get there. A café site that answers those in one screen on a phone wins the visit.",
    image: "/images/work-dans-cafe.jpg",
    imageAlt: "Inside Dan's Cafe in Whitchurch: a window bar lined with wooden stools under pendant bulbs",
    context: [
      "Most people choose a café on a phone, often standing in the street or sitting in the car, with two or three options open at once. They are not reading an About page. They are checking whether you are open, whether there is something on the menu they fancy, and whether it is worth the walk.",
      "A Facebook page or a menu photographed on a table makes them work for that. A proper site puts the full menu on the page as real text (so Google can read it too), shows today's hours, and lets them order ahead for collection without ringing.",
    ],
    needs: [
      { icon: "layers", title: "The menu as real text", body: "Not a photo or a PDF. Text loads instantly on a weak signal, reads on any screen, and lets Google show your dishes in search." },
      { icon: "clock", title: "Hours you can trust", body: "Opening times that match your Google listing, with bank holidays and seasonal changes updated the same day you tell me." },
      { icon: "device", title: "Order for collection", body: "Order ahead online, so the lunchtime rush does not mean a ringing phone you cannot answer." },
      { icon: "search", title: "Found for 'café near me'", body: "Set up for the searches people actually make: your town, 'breakfast', 'brunch', 'coffee', and linked to your Google Business Profile." },
    ],
    features: [
      "Menu sections that are quick to update when prices or dishes change",
      "Your own food photography, not stock pictures of someone else's breakfast",
      "Directions, parking and accessibility notes",
      "Allergen information where you want it shown",
      "Links to your social pages, and your best photos pulled in as proof",
    ],
    caseStudy: "dans-cafe",
  },
  {
    slug: "trades",
    plural: "trades and home services",
    title: "Websites for Tradespeople",
    description:
      "Websites for plumbers, electricians, builders, roofers and other trades in Shropshire and Cheshire: your areas covered, your work shown, and a phone number that is one tap away.",
    heading: "Websites for trades that make the phone ring.",
    lead: "When a boiler fails or a roof leaks, people search the trade and the town, ring the first credible name, and stop. The job of a trade site is to be that name.",
    image: "/images/graded/farm-gate.jpg",
    imageAlt: "A farm gate on a country lane near Whitchurch at first light",
    context: [
      "Trade work is won in a short window. Someone has a problem, they search on their phone, and they call whoever looks reliable and covers their area. They do not compare ten websites; they compare two or three for about a minute each.",
      "So a trade site needs to answer three questions immediately: do you do this job, do you cover my village, and how do I reach you right now. After that, proof does the rest: photos of real work, reviews, and any qualifications or accreditations you genuinely hold.",
    ],
    needs: [
      { icon: "phone", title: "One tap to call", body: "Your number at the top of every page and a call button that follows the visitor on a phone. A number they have to hunt for is a call that goes to someone else." },
      { icon: "search", title: "Your area, by name", body: "The towns and villages you actually cover, written out, so you appear when someone searches the trade and their village." },
      { icon: "layers", title: "Your work, shown properly", body: "A gallery of real jobs, before and after where you have them. It does more than any sentence about quality." },
      { icon: "shield", title: "Credentials that check out", body: "Qualifications, registrations and insurance shown clearly, with links where the scheme allows customers to verify them." },
    ],
    features: [
      "A services list written the way customers describe the problem",
      "Quote request form that asks the questions you need answered",
      "Reviews from Google shown on the site",
      "Emergency or out-of-hours details if you offer them",
      "Light enough to load on a phone in a back garden with one bar of signal",
    ],
  },
  {
    slug: "salons",
    plural: "salons, barbers and beauty",
    title: "Websites for Salons, Barbers and Beauty",
    description:
      "Websites for hair salons, barbers, nail and beauty businesses: your treatments and prices, your work, and online booking. Built and looked after by one person.",
    heading: "Websites for salons that fill the diary.",
    lead: "Clients choose a salon on what they can see: the work, the prices and how easy it is to book. A site that shows all three turns a look into an appointment.",
    image: "/images/graded/tudor-frontage.jpg",
    imageAlt: "A timber-framed shopfront in Whitchurch town centre",
    context: [
      "Beauty and hair are visual and personal. A new client wants to see your work and get a feel for the place before they trust you with their hair, nails or skin. Instagram helps, but it is a feed, not a shop window: prices and treatments get lost under posts.",
      "A salon site brings it together. Treatments and prices laid out clearly, your best work, who does what, and a way to book that does not depend on you answering the phone with your hands full.",
    ],
    needs: [
      { icon: "wallet", title: "Treatments and prices", body: "A clear price list people can browse before they ask, which saves you the 'how much is…' messages." },
      { icon: "calendar", title: "Booking that works", body: "Linked to the booking system you already use, or a simple request form if you do not have one yet." },
      { icon: "layers", title: "Your work, beautifully", body: "A gallery that shows your real results at their best, quick to load and easy to keep fresh." },
      { icon: "user", title: "The people", body: "Who works there and what they specialise in. Clients book a person as much as a salon." },
    ],
    features: [
      "Prices that are quick to update when they change",
      "Your Instagram or Facebook photos linked in",
      "Gift vouchers or a contact route for them",
      "Opening hours, parking and how to find you",
      "Reviews from Google shown on the site",
    ],
  },
];

export function getTrade(slug: string) {
  return trades.find((t) => t.slug === slug);
}
