/**
 * Pricing — two tiers, three separate fees.
 *
 * All figures live here. Change a number and it updates on the home page
 * teaser and the Services page together.
 *
 *   initialFee — one-off, covers design and build
 *   monthlyFee — hosting, domain, SSL, backups, monitoring
 *   editFee    — quoted per request, always agreed before any work starts
 *
 * How the build fee is paid (Section 3 of the terms, /terms) depends on
 * how the client buys:
 *   - buying a package directly on the website (the Stripe checkoutUrl):
 *     the full build fee plus the first month's hosting, upfront;
 *   - a project agreed directly with Tom (after a call or a quote): a
 *     deposit of DEPOSIT_PERCENT on confirming, the balance at go-live. The deposit and balance figures shown anywhere on the
 * site are worked out from initialFee by depositFor() and balanceFor(), so
 * a price change carries through to them automatically.
 */

/** Share of the build fee paid up front, as a whole-number percentage. */
export const DEPOSIT_PERCENT = 25;

const toPounds = (fee: string) => Number(fee.replace(/[^0-9.]/g, ""));
const formatPounds = (amount: number) =>
  `£${Number.isInteger(amount) ? amount : amount.toFixed(2)}`;

/** The deposit due on going ahead, e.g. "£123.75". */
export function depositFor(plan: { initialFee: string }) {
  return formatPounds(Math.round(toPounds(plan.initialFee) * DEPOSIT_PERCENT) / 100);
}

/** The balance due when the site goes live, e.g. "£371.25". */
export function balanceFor(plan: { initialFee: string }) {
  const total = toPounds(plan.initialFee);
  const deposit = Math.round(total * DEPOSIT_PERCENT) / 100;
  return formatPounds(Math.round((total - deposit) * 100) / 100);
}

/** What a package costs at checkout: the build fee plus the first month's hosting, e.g. "£520". */
export function checkoutTotalFor(plan: { initialFee: string; monthlyFee: string }) {
  const total = toPounds(plan.initialFee) + toPounds(plan.monthlyFee);
  return `£${total.toLocaleString("en-GB", { maximumFractionDigits: 2 })}`;
}

export type Plan = {
  id: string;
  name: string;
  blurb: string;
  bestFor: string;
  initialFee: string;
  monthlyFee: string;
  editFee: string;
  editNote: string;
  featured: boolean;
  features: string[];
  cta: string;
  /**
   * Stripe payment link for buying a package directly from the website.
   * Opens in a new tab, so the site stays put behind the checkout. Bought
   * this way, the build fee is paid in full upfront, with the first month's
   * hosting as a one-off line (Section 3 of /terms). The link has no monthly
   * subscription: later months are charged on the last working day of each
   * month, separately.
   * Projects agreed directly with Tom instead start with a deposit; see
   * DEPOSIT_PERCENT above.
   */
  checkoutUrl: string;
};

export const plans: Plan[] = [
  {
    id: "starter",
    name: "Starter",
    blurb:
      "A proper presence for sole traders and small teams who need to be found, look credible and get the phone ringing.",
    bestFor: "Sole traders and one-location businesses",
    initialFee: "£495",
    monthlyFee: "£25",
    editFee: "From £25",
    editNote: "Quoted per request before any work begins",
    featured: false,
    cta: "Pay and get started",
    checkoutUrl: "https://buy.stripe.com/28E28t2wKbRXar2gC15wI05",
    features: [
      "Up to 4 pages",
      "Mobile-first custom design",
      "Contact form and click-to-call",
      "Words written for you, checked by you",
      "Hosting, SSL and domain renewal",
      "Daily backups and uptime monitoring",
      "Google Business Profile setup",
      "Edits quoted and turned around in 2 working days",
    ],
  },
  {
    id: "professional",
    name: "Professional",
    blurb:
      "For established local businesses that need to win the search result, show their work and convert visitors into enquiries.",
    bestFor: "Established businesses competing on local search",
    initialFee: "£995",
    monthlyFee: "£39",
    editFee: "From £25",
    editNote: "Priority turnaround, quoted before any work begins",
    featured: true,
    cta: "Pay and get started",
    checkoutUrl: "https://buy.stripe.com/28E14pefs1dj9mYfxX5wI04",
    features: [
      "Up to 10 pages",
      "Everything in Starter",
      "Photo gallery or portfolio section",
      "Local SEO setup and structured data",
      "Reviews and testimonials section",
      "Booking or enquiry integration",
      "Priority same-working-day edits",
    ],
  },
];

/** The three fees, explained once and reused. */
export const feeExplainer = [
  {
    icon: "layers" as const,
    label: "Initial fee",
    summary: "One-off, covers the build",
    body: "Design, build, the words and launch. Fixed before work starts, and it does not move.",
  },
  {
    icon: "server" as const,
    label: "Monthly fee",
    summary: "Keeps the site running",
    body: "Hosting, your domain's renewal, SSL, daily backups, uptime monitoring, security updates and general fixes. Charged on the last working day of each month. No contract; 30 days' notice.",
  },
  {
    icon: "refresh" as const,
    label: "Edit fee",
    summary: "Quoted per request",
    body: "Changes are priced on exactly what's needed and quoted upfront. You approve the figure before I touch anything, so there is never a surprise invoice.",
  },
];

/**
 * Three balanced one-liners under the fee breakdown.
 *
 * Keep them to roughly a sentence each. These render as a three-up grid,
 * and the third used to carry the whole leaving-and-hosting explanation —
 * three times the length of its neighbours, which left one card towering
 * over the other two and broke the row. That detail is answered properly
 * by "What happens if I want to leave?" in the FAQs, which is where
 * someone asking it will actually look, so it lives there and not here.
 */
export const pricingNotes = [
  "Three separate fees, so you only ever pay for what you actually use — no padded retainer covering edits you never ask for.",
  "Every edit is quoted and approved before work begins. Nothing gets billed that you have not agreed to first.",
  "No contract. The monthly rolls on 30 days' notice, and the domain stays registered in your name throughout.",
];
