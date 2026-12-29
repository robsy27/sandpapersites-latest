/**
 * Guides: plain-English articles for small business owners.
 *
 * They exist to answer the questions people type into Google before they
 * are ready to talk to anyone, which is how a small site earns search
 * traffic over time. Same rules as the rest of the site: first person, UK
 * spelling, no invented statistics, no figures for other people's prices
 * (they change, and a wrong one is worse than none). Our own prices come
 * from content/pricing.ts.
 *
 * `updated` is shown on the page and published in the structured data, so
 * change it whenever a guide is edited.
 */
import { plans } from "./pricing";

export type GuideSection = {
  heading: string;
  body: string[];
  list?: string[];
};

export type Guide = {
  slug: string;
  title: string;
  /**
   * A shorter title for the browser tab and Google, which shows about 60
   * characters including " | Sandpaper Sites". The full `title` stays as
   * the page heading.
   */
  metaTitle?: string;
  /** How the guide is named when linked in the middle of a sentence. */
  linkLabel: string;
  /** Meta description and the line under the title. */
  description: string;
  /** Short label for cards. */
  kicker: string;
  published: string;
  updated: string;
  sections: GuideSection[];
};

const starter = plans[0];
const pro = plans[1];

export const guides: Guide[] = [
  {
    slug: "small-business-website-cost-uk",
    title: "What should a small business website cost in the UK?",
    metaTitle: "Small Business Website Costs in the UK",
    linkLabel: "what a small business website should cost",
    kicker: "Pricing",
    description:
      "The three ways a small business gets a website, what each really costs once your time is counted, and the hidden charges to ask about before you pay.",
    published: "2026-12-05",
    updated: "2026-12-05",
    sections: [
      {
        heading: "The short answer",
        body: [
          "It depends less on the website than on who builds it and what happens after. The build is a one-off. Hosting, edits and fixes go on for as long as the site does, so the honest question is what it costs over three years, not on day one.",
          "There are three routes, and each one is the right answer for somebody.",
        ],
      },
      {
        heading: "Route one: build it yourself",
        body: [
          "Website builders such as Wix and Squarespace charge a monthly subscription, and the cheapest plans look very cheap. What they do not charge for is your time, and that is the real cost: choosing a template, writing every word, sizing every photo, working out why it looks wrong on a phone, and coming back to fix it whenever something changes.",
          "It is a good route if you enjoy that sort of thing and have the evenings for it. It is a poor one if you would rather be running your business, because the site you end up with is only as good as the hours you can give it.",
        ],
      },
      {
        heading: "Route two: an agency",
        body: [
          "An agency gives you a team: a designer, a developer, a project manager, sometimes a copywriter. You pay for all of them. Quotes for a small business site commonly run into the thousands, and ongoing support is often a monthly retainer whether you need anything changed or not.",
          "For a business that needs a large or complicated site, that team is worth it. For a café, a salon or a tradesperson who needs five good pages, much of what you are paying for is overhead.",
        ],
      },
      {
        heading: "Route three: one person who does all of it",
        body: [
          "A freelancer or a one-person studio sits between the two. You get a custom site without paying for a team, and you deal with the same person from the first call to every edit after launch.",
          `As an example, here is how I price it, all on the site in plain view: ${starter.name} is ${starter.initialFee} to build and ${starter.monthlyFee} a month; ${pro.name} is ${pro.initialFee} to build and ${pro.monthlyFee} a month; edits are quoted before any work starts. No contract.`,
          "Whoever you choose, the useful thing is that you can see all three fees before you start.",
        ],
      },
      {
        heading: "What the price should include",
        body: ["Whichever route you take, check what you are actually getting for the money. A fair price for a small business site should cover:"],
        list: [
          "A design that works properly on a phone, since that is where most local searches happen",
          "Hosting that is fast and secure, with the SSL certificate (the padlock) included",
          "Your domain set up, and registered in your name",
          "Page titles, descriptions and basic structure that let Google read the site",
          "Backups, so a mistake or a failure is a five-minute fix and not a disaster",
          "A clear answer to who changes things after launch, and what that costs",
        ],
      },
      {
        heading: "The hidden costs to ask about",
        body: ["Most of the expensive surprises arrive after the site is live. Before you pay anyone, ask:"],
        list: [
          "Who owns the domain? If it is registered in the builder's name, leaving can mean losing your address.",
          "How are edits charged? Hourly with no estimate is how a small change becomes a large invoice.",
          "Is there a contract, and how long is it?",
          "What happens if I want to leave? Can I take my words and photos with me?",
          "Is hosting included, or is it a separate bill from someone else?",
        ],
      },
      {
        heading: "My honest advice",
        body: [
          "Decide what the site is for before you decide what to spend. If people find you by searching your trade and your town, the site needs to load fast, read well on a phone and make it obvious how to get in touch. Anything beyond that is optional.",
          "If you are not sure whether your current site is doing its job, run it through the free website check on this site. It takes about thirty seconds and tells you how it does on a phone.",
        ],
      },
    ],
  },
  {
    slug: "google-business-profile-checklist",
    title: "A Google Business Profile checklist for Shropshire traders",
    metaTitle: "Google Business Profile Checklist",
    linkLabel: "the Google Business Profile checklist",
    kicker: "Local search",
    description:
      "The free Google listing that puts you on the map. What to fill in, what to leave alone, how to ask for reviews properly, and the myths to ignore.",
    published: "2026-12-05",
    updated: "2026-12-05",
    sections: [
      {
        heading: "Why it matters more than your website, at first",
        body: [
          "When someone searches a trade and a town, the map with three businesses on it usually appears above the ordinary results. Those three come from Google Business Profiles. Your website helps decide who gets there, but the profile is what people see first.",
          "It is free, and most of it is filling in boxes properly. This is the checklist I work through when I set one up.",
        ],
      },
      {
        heading: "The basics, filled in completely",
        body: ["Google rewards complete profiles. Every empty field is a missed chance to match a search."],
        list: [
          "Your business name exactly as it appears on your signs, with no extra keywords stuffed in",
          "The right primary category, which matters more than anything else you choose",
          "Secondary categories only if they are genuinely true",
          "Opening hours, including bank holidays when they change",
          "Your phone number and website address",
          "A description of up to 750 characters that says what you do, who for and where",
        ],
      },
      {
        heading: "Services, each with a sentence",
        body: [
          "Add every service you offer, and give each one a short description. Write it for a customer, not for Google: what it is and why someone would want it. These descriptions are read by people deciding between you and the next listing.",
        ],
      },
      {
        heading: "Photos: real ones, and plenty",
        body: ["Google says businesses with photos get more requests for directions and more clicks through to their websites. It accepts JPG and PNG files up to 5MB each."],
        list: [
          "Your logo and a cover image",
          "Your work: finished jobs, your food, your shop, your premises",
          "You. A photo of the person behind the business is the one that builds trust fastest",
          "Ignore advice about geotagging photos for ranking. Google strips that information when you upload.",
        ],
      },
      {
        heading: "Reviews: ask, never pay",
        body: [
          "Google counts the number and quality of your reviews towards how prominently it shows you. The way to get them is simply to ask, at the moment the customer is happiest.",
        ],
        list: [
          "Use the short review link from the 'Ask for reviews' option in your profile. It opens the review box directly.",
          "Never offer anything in return: a discount, a free month, a prize draw. Google removes incentivised reviews and can suspend the profile.",
          "Never write reviews yourself or have friends post them. Google spots it, and it removes them.",
          "If someone asks what to say, suggest they mention what you actually did for them. A review that says what the work was is worth more than 'great service', but it must be in their own words.",
          "Reply to every review, good and bad, briefly and politely.",
        ],
      },
      {
        heading: "Posts: little and often",
        body: [
          "Profile posts are short updates: a finished job, a seasonal offer, a change to your hours. One every two to four weeks is plenty. Older posts drop out of view after six months, so this is light, regular upkeep rather than a campaign.",
        ],
      },
      {
        heading: "Keep your details identical everywhere",
        body: [
          "Google cross-checks your name, address and phone number against other directories, such as Bing Places, Apple's listings and Yell. They need to match character for character. A different phone number on an old directory listing is a reason for Google to trust the profile a little less.",
        ],
      },
      {
        heading: "Address or service area?",
        body: [
          "If customers come to you, show your address. If you go to them and work from home, you can hide it and set a service area instead. Hiding it is better for your privacy; showing it can help with how close to the searcher Google thinks you are. It is a genuine trade-off, so decide it once and then leave it, since changing your address can trigger Google re-verifying the business.",
        ],
      },
      {
        heading: "The profile and the website work together",
        body: [
          "The profile gets you seen; the website is where people go to decide. Link the two, make sure your website says the same town and services as the profile, and make the phone number easy to tap on both.",
          "If you would like me to set your profile up or check it over, that is part of every site I build.",
        ],
      },
    ],
  },
  {
    slug: "do-i-need-a-website-if-i-have-facebook",
    title: "Do I need a website if I already have a Facebook page?",
    metaTitle: "Do I Need a Website If I Have Facebook?",
    linkLabel: "whether you need a website if you have a Facebook page",
    kicker: "Getting started",
    description:
      "Plenty of small businesses run on a Facebook page alone. Where that works, where it quietly costs you customers, and why the answer is usually both.",
    published: "2026-12-05",
    updated: "2026-12-05",
    sections: [
      {
        heading: "Facebook is good at some things",
        body: [
          "A Facebook page is free, quick to set up, and good for keeping people who already know you up to date: a new special, a change of hours, photos of this week's work. If your customers are regulars, it does a real job.",
        ],
      },
      {
        heading: "Where it falls short",
        body: ["The trouble starts with people who do not know you yet."],
        list: [
          "People searching Google for your trade and your town find websites and map listings first. A Facebook page rarely ranks for that kind of search.",
          "Not everyone has Facebook, and some will not tap a link that asks them to log in.",
          "Your menu, prices and hours get buried under posts. A customer has to scroll to find the one thing they came for.",
          "You do not own the page. Facebook decides who sees your posts, and it changes the rules whenever it likes.",
          "It looks the same as everyone else's. A site of your own is the one place that looks like your business and nobody else's.",
        ],
      },
      {
        heading: "What a website does that a page cannot",
        body: [
          "A website is the thing that answers the questions a new customer has, in the order they have them: what do you do, where are you, when are you open, what does it cost, and how do I get hold of you. It does that in seconds, on a phone, without asking anyone to log in.",
          "It is also yours. The address, the words and the photos belong to you, and they stay put whatever any social network decides next year.",
        ],
      },
      {
        heading: "The answer is usually both",
        body: [
          "Keep the Facebook page for your regulars and your news. Have a website for everyone who has not met you yet, and link the two together. Dan's Cafe in Whitchurch is a good example: the website carries the menu, the hours and ordering for collection, and pulls in the cafe's own social photos as proof.",
          "If you are not sure where you stand, the free website check on this site will tell you how your current site (if you have one) does on a phone, or just get in touch and ask.",
        ],
      },
    ],
  },
];

export function getGuide(slug: string) {
  return guides.find((g) => g.slug === slug);
}

/** Rough reading time, at 220 words a minute. */
export function readingMinutes(guide: Guide) {
  const words = guide.sections
    .flatMap((s) => [s.heading, ...s.body, ...(s.list ?? [])])
    .join(" ")
    .split(/\s+/).length;
  return Math.max(1, Math.round(words / 220));
}
