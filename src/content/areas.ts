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
import { plans } from "@/content/pricing";

/* Prices in titles and descriptions come from pricing.ts, never typed in. */
const fromBuild = plans[0].initialFee;
const fromMonthly = plans[0].monthlyFee;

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
  /**
   * The full browser-tab and Google title, used instead of
   * "{title} | Sandpaper Sites" when set. For a page already shown in
   * Google for a particular search, so the title can lead with the words
   * people actually typed. Keep it under 60 characters.
   */
  metaTitle?: string;
  /** Under 155 characters, or Google cuts it off. */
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
  /**
   * Slugs of the neighbouring town and county pages, linked in a sentence
   * near the end of the page so each place page links to the ones around
   * it. Only pages that exist.
   */
  nearby: string[];
  /** Slug of the guide most useful to a business here, linked the same way. */
  guide: string;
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
    title: "Small Business Websites in Shropshire",
    description:
      "Affordable custom websites for small businesses across Shropshire, from Shrewsbury and Telford to Ludlow and Oswestry. Built by one person.",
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
    nearby: ["websites-whitchurch", "websites-market-drayton", "websites-wem", "websites-oswestry", "websites-cheshire"],
    guide: "small-business-website-cost-uk",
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
      "Affordable custom websites for small businesses across Cheshire: Chester, Crewe, Nantwich, Northwich, Macclesfield and Congleton. Built by one person.",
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
    nearby: ["websites-nantwich", "websites-whitchurch", "websites-shropshire"],
    guide: "small-business-website-cost-uk",
  },
  {
    slug: "websites-whitchurch",
    kind: "town",
    place: "Whitchurch",
    /* Photographs taken in the town. See docs/photography.md for what each
       is, and scripts/whitchurch-images.py for how they were cut. */
    image: "/images/graded/menu-about.jpg",
    gallery: [
      {
        src: "/images/graded/clock-portrait.jpg",
        alt: "The town clock in Whitchurch, dressed in a Christmas garland, with a map board for walkers beside it and shops behind",
        caption: "The town clock",
      },
      {
        src: "/images/graded/tudor-frontage.jpg",
        alt: "A black-and-white timber-framed building in Whitchurch with a traditional gold-lettered shopfront",
        caption: "Timber and gilt lettering",
      },
      {
        src: "/images/graded/church-street.jpg",
        alt: "Looking along a Whitchurch street towards the church tower, with shopfronts on one side and red-brick buildings ahead",
        caption: "Towards the church tower",
      },
    ],
    band: {
      src: "/images/graded/farmland-band.jpg",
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
    metaTitle: `Web Design Whitchurch, Shropshire | Websites from ${fromBuild}`,
    description: `Website design in Whitchurch, Shropshire, by someone based in the town. Custom-built and looked after, from ${fromBuild} plus ${fromMonthly} a month hosting.`,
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
    nearby: ["websites-market-drayton", "websites-wem", "websites-nantwich", "websites-shropshire"],
    guide: "google-business-profile-checklist",
  },
  {
    slug: "websites-market-drayton",
    kind: "town",
    place: "Market Drayton",
    video: "/video/shrewsbury.mp4",
    towns: ["Market Drayton", "Hodnet", "Cheswardine", "Woore", "Child's Ercall", "Loggerheads"],
    title: "Website Design in Market Drayton",
    metaTitle: `Web Design Market Drayton | Local Websites from ${fromBuild}`,
    description: `Websites for Market Drayton businesses from ${fromBuild}, built and looked after by one person just up the road in Whitchurch. No agency prices, no contract.`,
    eyebrow: "Market Drayton",
    heading: "Websites for Market Drayton businesses, from just up the road.",
    lead: "A proper website for a market-town business, built and looked after by someone local enough to come and see you, at a price that makes sense for a small business.",
    context: [
      "Market Drayton is a working market town on the edge of Shropshire, close to the Staffordshire border, and best known as the home of gingerbread. Its trade comes from the town itself and from a wide spread of villages and farms around it, which means a lot of customers are searching from a distance before they decide whether a trip in is worth it.",
      "That makes the basics matter more than anything clever. Are you open, what do you do, where are you, and can I park? A site that answers those quickly on a phone wins the visitor who would otherwise have stayed at home or driven to a bigger town.",
      "The Shropshire Union Canal runs right past the town, and boaters and walkers passing through search on their phones for somewhere to eat, stay or stock up. A business that shows up properly in that moment picks up trade its competitors never knew was there.",
    ],
    needs: [
      {
        title: "Shops and food on the high street",
        body: "Independents competing with supermarkets and online. A clear site that says what you stock, when you are open and why it is worth coming in.",
      },
      {
        title: "Trades covering the villages",
        body: "Builders, plumbers and electricians working across a wide rural patch. The villages you cover, written out, so you appear when someone searches the trade and their village.",
      },
      {
        title: "Canal and visitor trade",
        body: "Pubs, cafés and places to stay that visitors find on a phone. Menus, hours and directions that are always current.",
      },
      {
        title: "Farm and rural businesses",
        body: "Farm shops, contractors and rural services that need to look established online without paying agency prices.",
      },
    ],
    close:
      "The same fees as everywhere: a one-off build fee, a small monthly cost for hosting, and edits quoted before any work starts. And since Market Drayton is close to Whitchurch, I can come and see you in person.",
    nearby: ["websites-whitchurch", "websites-nantwich", "websites-wem", "websites-shropshire"],
    guide: "google-business-profile-checklist",
  },
  {
    slug: "websites-wem",
    kind: "town",
    place: "Wem",
    video: "/video/shrewsbury.mp4",
    towns: ["Wem", "Prees", "Clive", "Loppington", "Lee Brockhurst", "Whixall"],
    title: "Website Design in Wem",
    description:
      "Affordable custom websites for small businesses in Wem and north Shropshire. Built, hosted and looked after by one person a few miles away in Whitchurch.",
    eyebrow: "Wem",
    heading: "Websites for Wem businesses, by someone a few miles away.",
    lead: "Wem is close enough to Whitchurch that I can sit down with you and talk it through. A proper site, a fair price, and the same person looking after it afterwards.",
    context: [
      "Wem is a small north Shropshire market town, known for its connection to the sweet pea, which was developed here by the Victorian grower Henry Eckford. It is the kind of town where most businesses are run by their owners, and where a lot of custom comes from people who already know you.",
      "The customers who do not know you yet are searching on their phones, and in a town this size there are usually only a handful of businesses in any one trade. That is good news: a clear, quick site that names Wem and the villages around it can win that search outright.",
      "Plenty of businesses here run on a Facebook page or word of mouth, and that works until a new customer looks you up and finds nothing they can use. A simple site with your services, your hours and your number fixes that without becoming another job for you.",
    ],
    needs: [
      {
        title: "Owner-run shops and services",
        body: "Small independents that need to be easy to find and easy to contact, without paying for more than they need.",
      },
      {
        title: "Trades across north Shropshire",
        body: "Tradespeople covering Wem, Prees, Whixall and the villages between, who need their area and their work shown clearly.",
      },
      {
        title: "Health, beauty and fitness",
        body: "Salons, therapists and instructors whose clients want to see prices and book without ringing.",
      },
      {
        title: "Clubs, venues and local events",
        body: "Places that need dates, details and directions in one place people can actually find.",
      },
    ],
    close:
      "One-off build fee, a small monthly cost for hosting, and edits quoted before any work starts. No travel charge for coming out to Wem.",
    nearby: ["websites-whitchurch", "websites-oswestry", "websites-market-drayton", "websites-shropshire"],
    guide: "google-business-profile-checklist",
  },
  {
    slug: "websites-nantwich",
    kind: "town",
    place: "Nantwich",
    video: "/video/chester.mp4",
    towns: ["Nantwich", "Crewe", "Audlem", "Wybunbury", "Wrenbury", "Acton"],
    title: "Website Design in Nantwich",
    description:
      "Affordable custom websites for small businesses in Nantwich and south Cheshire. Built and looked after by one person, without Cheshire agency prices.",
    eyebrow: "Nantwich",
    heading: "Websites for Nantwich businesses that hold their own.",
    lead: "Nantwich has a busy, high-standard independent scene. A site that looks the part, built by someone just over the border, at a price a small business can justify.",
    context: [
      "Nantwich is an old Cheshire salt town, famous for the black-and-white timber-framed buildings put up after a great fire in the sixteenth century, and these days for its independent shops, cafés and its food festival. Visitors come for exactly that, and they research before they arrive.",
      "That raises the bar. In a town where the shopfronts are this good, a dated or hurried website is noticed, and it costs you the visit before anyone walks through the door. Plenty of local businesses have strong reviews on Google, so the site has to look at least as good as the competition.",
      "With Crewe next door and agencies within easy reach in Chester and Manchester, there is no shortage of people to build a site. The gap is the middle: a custom site, built properly and looked after afterwards, at a figure that suits an independent.",
    ],
    needs: [
      {
        title: "Independent shops and boutiques",
        body: "Retailers who need a site as considered as their shopfront, showing what makes them worth the trip.",
      },
      {
        title: "Food, drink and hospitality",
        body: "Cafés, restaurants and bars where menus, hours and booking have to be right every time.",
      },
      {
        title: "Health, beauty and wellbeing",
        body: "Salons, clinics and studios competing on quality, where clients want to see the work and book online.",
      },
      {
        title: "Trades and services across south Cheshire",
        body: "Tradespeople covering Nantwich, Crewe and the villages, who need their area and reviews shown clearly.",
      },
    ],
    close:
      "The same fees as everywhere: a one-off build fee, a small monthly cost for hosting, and edits quoted before any work starts. Nantwich is a short drive from Whitchurch, so meeting in person is easy.",
    nearby: ["websites-whitchurch", "websites-market-drayton", "websites-cheshire"],
    guide: "small-business-website-cost-uk",
  },
  {
    slug: "websites-oswestry",
    kind: "town",
    place: "Oswestry",
    video: "/video/shrewsbury.mp4",
    towns: ["Oswestry", "Gobowen", "St Martins", "Ellesmere", "Llanymynech", "Whittington"],
    title: "Website Design in Oswestry",
    description:
      "Affordable custom websites for small businesses in Oswestry and the Welsh border. Built, hosted and looked after by one person in north Shropshire.",
    eyebrow: "Oswestry",
    heading: "Websites for Oswestry businesses on both sides of the border.",
    lead: "A border town draws customers from England and Wales. A clear, fast site that names the places you serve, built and looked after by one person in north Shropshire.",
    context: [
      "Oswestry sits right on the Welsh border, an old market town with one of the best-known Iron Age hillforts in the country on its doorstep. Its catchment runs well into Wales as well as across north Shropshire, so many businesses here serve customers from a wider area than the town itself.",
      "That shapes how people find you. Someone in a Welsh village searching for a tradesperson or a salon may search by the nearest town, or by their own village. A site that names the places you actually cover, on both sides of the border, catches both.",
      "It also means plenty of customers are travelling in, which puts the practical questions first: when are you open, where do I park, and is it worth the drive. Answer those quickly on a phone and you win the visit.",
    ],
    needs: [
      {
        title: "Trades covering a wide area",
        body: "Tradespeople working across north Shropshire and into Wales, who need every town and village they cover written out.",
      },
      {
        title: "Town-centre shops and cafés",
        body: "Independents that need to give people a reason to come into town rather than shop online.",
      },
      {
        title: "Rural and agricultural services",
        body: "Contractors, farm shops and rural businesses that need to look established without agency prices.",
      },
      {
        title: "Health, fitness and beauty",
        body: "Clinics, gyms and salons where clients want to check prices and book before they travel in.",
      },
    ],
    close:
      "One-off build fee, a small monthly cost for hosting, and edits quoted before any work starts, wherever you are on the border.",
    nearby: ["websites-wem", "websites-whitchurch", "websites-shropshire"],
    guide: "do-i-need-a-website-if-i-have-facebook",
  },
];

export function getArea(slug: string): Area | undefined {
  return areas.find((area) => area.slug === slug);
}
