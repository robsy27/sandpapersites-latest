/**
 * Location pages — the two counties served, plus the home town.
 *
 * These exist to rank for place-level searches ("websites Shropshire"),
 * which the rest of the site cannot do — a page that mentions a place once
 * loses to a page that is genuinely about it.
 *
 * The important constraint: this is NOT a template with the place name
 * swapped. Google classifies near-duplicate location pages as doorway pages
 * and they can earn a penalty rather than a ranking, so every field below is
 * written separately and says something true about that place's economy and
 * the businesses in it. If another is ever added, write it — do not copy
 * one of these.
 *
 * Only add a place the work would genuinely be taken on.
 */

import type { MosaicPhoto } from "@/components/ui/PhotoMosaic";

export type Area = {
  slug: string;
  /**
   * County or town. `kind` decides how it is described on the page and
   * which schema.org type it is published as — a town announced as an
   * AdministrativeArea is simply wrong, and search engines read it.
   */
  kind: "county" | "town";
  place: string;
  /**
   * Named on the page and in the structured data's areaServed. For a
   * county these are its towns; for a town, the places around it.
   */
  towns: string[];
  title: string;
  description: string;
  eyebrow: string;
  heading: string;
  lead: string;
  /** Two or three paragraphs on the place itself. Distinct per area. */
  context: string[];
  /** What businesses here tend to need, and why. Distinct per area. */
  needs: { title: string; body: string }[];
  /** Closing paragraph before the pricing block. */
  close: string;
  /** Looping aerial clip behind the page header, full tier only. */
  video?: string;
  /**
   * A still photograph behind the page header, shown at every tier. For a
   * place with no footage of its own: passing one stops the page falling
   * back to the Shrewsbury clip. `video` wins if both are given.
   */
  image?: string;
  /** Three photographs of the place, shown under the opening section. */
  gallery?: [MosaicPhoto, MosaicPhoto, MosaicPhoto];
  /**
   * One wide photograph with a line of copy, shown before the list of
   * places covered. Photographs only — nothing here should be a claim the
   * rest of the page does not already make.
   */
  band?: {
    src: string;
    alt: string;
    eyebrow: string;
    title: string;
    body: string;
  };
};

export const areas: Area[] = [
  {
    slug: "websites-shropshire",
    kind: "county",
    place: "Shropshire",
    video: "/video/shrewsbury.mp4",
    towns: [
      "Shrewsbury",
      "Telford",
      "Oswestry",
      "Bridgnorth",
      "Ludlow",
      "Market Drayton",
      "Whitchurch",
      "Wem",
    ],
    title: "Websites for Small Businesses in Shropshire",
    description:
      "Affordable custom websites for small businesses across Shropshire — Shrewsbury, Telford, Oswestry, Bridgnorth, Ludlow and the market towns between. Built, hosted and maintained by one person.",
    eyebrow: "Shropshire",
    heading: "Websites for Shropshire businesses that need to be found.",
    lead: "From Shrewsbury to Ludlow, and every market town in between. A proper website, built once and looked after properly — for a price a small Shropshire business can actually justify.",
    context: [
      "Shropshire is a big, thinly spread county. That shapes how customers find you: someone in Bridgnorth searching for a tradesperson is not going to scroll past the first few results, and they are almost certainly doing it on a phone, outdoors, deciding between you and whoever else showed up. Being findable and looking credible in that moment is most of the job.",
      "It also means the catchment for a lot of Shropshire businesses is genuinely local. A salon in Oswestry is not competing with Birmingham — it is competing with three other salons within ten miles. That is a fight a good website can win outright, and it is why a site aimed squarely at your actual town tends to beat a bigger, vaguer one.",
      "Rural connectivity is still uneven across the county. Sites that are heavy and slow lose people before the page finishes loading, which is why every build here is kept light and made to work on a weak signal rather than only on office broadband.",
    ],
    needs: [
      {
        title: "Trades and agricultural services",
        body: "Plumbers, electricians, builders, groundworkers, agricultural contractors. Usually the same requirement: show the work, cover the area served, and make the phone number impossible to miss.",
      },
      {
        title: "Food, drink and tourism",
        body: "Ludlow and Shrewsbury pull genuine visitor traffic, and visitors research before they arrive. Menus, opening hours and directions that are actually current matter more than anything clever.",
      },
      {
        title: "Independent retail and studios",
        body: "Shops competing with out-of-town retail and online. A site that says clearly what you stock, where you are and why coming in is worth it.",
      },
      {
        title: "Telford's business parks",
        body: "Small B2B firms who need to look established next to much larger competitors. Credibility is the whole brief.",
      },
    ],
    close:
      "The same fees apply wherever you are in Shropshire — a one-off build fee, a small monthly cost for hosting, and edits quoted before any work starts. No travel surcharge for being at the far end of the county.",
  },
  {
    slug: "websites-cheshire",
    kind: "county",
    place: "Cheshire",
    video: "/video/chester.mp4",
    towns: [
      "Chester",
      "Crewe",
      "Nantwich",
      "Northwich",
      "Macclesfield",
      "Congleton",
      "Winsford",
      "Sandbach",
    ],
    title: "Websites for Small Businesses in Cheshire",
    description:
      "Affordable custom websites for small businesses across Cheshire — Chester, Crewe, Nantwich, Northwich, Macclesfield and Congleton. Built, hosted and maintained by one person.",
    eyebrow: "Cheshire",
    heading: "Websites for Cheshire businesses, without Cheshire agency prices.",
    lead: "Chester to Macclesfield, Crewe to Nantwich. A professional site that stands up next to far bigger competitors — built and looked after by the person you actually speak to.",
    context: [
      "Cheshire is a more crowded market than its neighbours, and a more demanding one. Customers here compare before they commit, and a website that looks dated or hurried costs you the enquiry before a conversation ever happens. The bar is simply higher, and it is set by businesses with bigger budgets than yours.",
      "There is also no shortage of agencies within reach — Chester, Manchester and Liverpool are all on the doorstep. Plenty of them do good work at prices a small independent cannot justify, and the usual alternative is a template that never quite fits. The gap in the middle is what this exists to fill: a custom site, built properly, at a figure that makes sense for a business of your size.",
      "Much of Cheshire is commuter territory, which changes when people look. Enquiries land in the evening and at weekends, from a phone, often from someone who will decide that night. The site has to do the convincing on its own, because you will not be there to.",
    ],
    needs: [
      {
        title: "Professional and financial services",
        body: "Accountants, consultants, surveyors, solicitors. Credibility carries the entire decision here — the site needs to look like the firm you already are.",
      },
      {
        title: "Health, beauty and wellbeing",
        body: "Salons, clinics, therapists and trainers in a competitive and image-conscious market. Booking has to be effortless, and the site has to look the part.",
      },
      {
        title: "Hospitality around Chester and Nantwich",
        body: "Strong visitor economies where people research first. Current information, quick loading, and something that photographs well.",
      },
      {
        title: "Trades serving higher-value work",
        body: "Kitchens, bathrooms, landscaping, renovation. Bigger jobs mean longer consideration, and a portfolio that earns the callback.",
      },
    ],
    close:
      "Same fees across Cheshire — a one-off build fee, a small monthly cost for hosting, and edits quoted before any work starts. Agency standard of work, without the agency overhead paying for it.",
  },
  {
    slug: "websites-whitchurch",
    kind: "town",
    place: "Whitchurch",
    /* Photographs taken in the town. See docs/photography.md for what each
       is, and scripts/whitchurch-images.py for how they were cut. */
    image: "/images/whitchurch/clock-header.jpg",
    gallery: [
      {
        src: "/images/whitchurch/clock-portrait.jpg",
        alt: "The town clock in Whitchurch, dressed in a Christmas garland, with a map board for walkers beside it and shops behind",
        caption: "The town clock",
      },
      {
        src: "/images/whitchurch/tudor-frontage.jpg",
        alt: "A black-and-white timber-framed building in Whitchurch with a traditional gold-lettered shopfront",
        caption: "Timber and gilt lettering",
      },
      {
        src: "/images/whitchurch/church-street.jpg",
        alt: "Looking along a Whitchurch street towards the church tower, with shopfronts on one side and red-brick buildings ahead",
        caption: "Towards the church tower",
      },
    ],
    band: {
      src: "/images/whitchurch/farmland-band.jpg",
      alt: "Frost on farmland near Whitchurch at sunrise, with round bales wrapped in white scattered across the field",
      eyebrow: "Around the town",
      title: "Town on one side, farmland on the other.",
      body: "Whitchurch sits where Shropshire meets Cheshire and Wales. Plenty of the businesses around it are land-based, and their sites get opened on a weak signal, so every build is kept light.",
    },
    towns: [
      "Wem",
      "Prees",
      "Whixall",
      "Malpas",
      "Ellesmere",
      "Market Drayton",
      "Audlem",
      "Wrenbury",
    ],
    title: "Website Design in Whitchurch, Shropshire",
    description:
      "Website design in Whitchurch, Shropshire, by someone based in the town. Custom-built, hosted and maintained — a one-off build fee from \u00a3495 and hosting from \u00a325 a month.",
    eyebrow: "Whitchurch",
    heading: "Website design in Whitchurch, by someone who lives here.",
    lead: "The town is small enough that I can come and sit in your shop to talk about it. No agency account manager, no travel charge, and no explaining where Whitchurch is.",
    context: [
      "Whitchurch is compact, and almost all of its trade sits on a few streets \u2014 High Street, Green End, Bridgewater Street, and the merchants out at Waymills. That concentration is an advantage for a small business, because word still travels here. It is also a limit: only so many people walk past, which is why the ones finding you on a phone matter disproportionately.",
      "The competition for those searches is not local. Agencies in Shrewsbury, Chester and Crewe advertise into Whitchurch, and the paid results sitting above the map are usually theirs. They are not wrong to \u2014 it is a reasonable town to sell into \u2014 but their prices are set by their overheads, not by what a business on Green End can justify spending.",
      "Being in the town changes the work. I can look at your actual premises, photograph them properly rather than working from whatever is already on your phone, and sit down with you when something needs changing. That is harder to arrange with someone in Manchester, and it tends to be the difference between a site that gets finished and one that stalls waiting on content.",
    ],
    needs: [
      {
        title: "Caf\u00e9s, bakeries and independent retail",
        body: "Green End and the High Street run on footfall and regulars, but people check opening hours and menus on a phone before setting off. Current information, photographed well, loading quickly.",
      },
      {
        title: "Trades working out of Whitchurch",
        body: "Builders, electricians, plumbers, joiners \u2014 often covering a wide rural patch from a town base. The job is usually proving you are real, nearby and available before someone rings the next name on the list.",
      },
      {
        title: "Salons, therapists and instructors",
        body: "Appointment-led businesses where booking has to be effortless on a phone, and where how the site looks is read as how the service will feel.",
      },
      {
        title: "Farms and rural businesses on the border",
        body: "Whitchurch sits where Shropshire meets Cheshire and Wales, and plenty of the businesses around it are agricultural, equestrian or otherwise land-based. Sites that work on a weak signal, because that is where they get opened.",
      },
    ],
    close:
      "Same fees as anywhere else \u2014 a one-off build fee from \u00a3495, hosting from \u00a325 a month, and edits quoted before any work starts. Being in the town does not cost you extra; it just means I can meet you in person.",
  },
];

export function getArea(slug: string): Area | undefined {
  return areas.find((area) => area.slug === slug);
}
