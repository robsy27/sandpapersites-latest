/**
 * FAQs shown on the contact page.
 *
 * Ordered by what blocks an enquiry: what's required of the customer first,
 * then timescales, then money, then admin.
 *
 * NOTE: the edit price examples below are drafts — confirm they match what
 * you actually offer before this goes in front of anyone, since they are a
 * commitment. The build fee is paid in full when a package is bought on
 * the website, or as a deposit then a balance at launch for a project
 * agreed directly, matching Section 3 of the terms (/terms).
 */

import { DEPOSIT_PERCENT } from "./pricing";

export type Faq = {
  question: string;
  answer: string;
};

export const faqs: Faq[] = [
  {
    question: "What do you actually need from me?",
    answer:
      "Less than you would think. Your logo if you have one, a handful of photos, and a rough idea of your services and prices. I write the words from what you tell me and send them to you to check; you tell me anything that is wrong or needs changing. Most people find that far easier than starting from a blank page. No logo or no photos is not a problem; just say so on the call and we will work around it.",
  },
  {
    question: "Can you update my existing site instead of building a new one?",
    answer:
      "Sometimes, and I will tell you straight which way it falls. If the bones are sound and it is only looking tired, updating it is usually the cheaper answer. If it is slow, awkward on a phone, or fights you every time you want something changed, you will spend more patching it than replacing it. Send me the address before you decide anything — I will look at it and tell you honestly, at no cost and with no obligation.",
  },
  {
    question: "How long does a site take?",
    answer:
      "Two to three weeks for most builds, counted from when I have your photos and details. That part is in your hands, so it is usually what sets the pace.",
  },
  {
    question: "How much do edits usually cost?",
    answer:
      "Most are £25 — changing prices, updating opening hours, swapping a photo, adding a staff member. Something larger, like a new page or a new section, is usually £60 to £120 depending on what is involved. Either way you get the exact figure before I start, and you are free to say no.",
  },
  {
    question: "Can I update the site myself?",
    answer:
      "Not directly, and that is deliberate. There is no login to forget, no editor to fight and nothing you can accidentally break at 11pm. You email me what needs changing, I quote it, and it is live once you approve. If you would rather have the keys and do it yourself, I will tell you honestly that a builder like Squarespace suits you better than I do.",
  },
  {
    question: "When do I pay the build fee?",
    answer:
      `That depends on how you go ahead. If you buy a package straight from the website, you pay the build fee in full at checkout, along with your first month's hosting. If we agree it together after a call or a quote, it is ${DEPOSIT_PERCENT}% when you confirm you want to go ahead and the remaining ${100 - DEPOSIT_PERCENT}% when your site goes live. Either way the figure is fixed before I start. Your first month's hosting covers the month your site goes live in (paid at checkout, or with the balance if you paid a deposit), and after that hosting is charged on the last working day of each month, for the month ahead.`,
  },
  {
    question: "Do you only work with businesses in Shropshire and Cheshire?",
    answer:
      "No. Those are the two counties I know best and can get to in person, so they are the ones I talk about most — but the work happens over email and video calls, and plenty of it would never need a site visit at all. If you are elsewhere in the UK and the fit is right, get in touch. I will tell you honestly if I think being local matters for your particular job.",
  },
  {
    question: "What if I already have a domain?",
    answer:
      "Bring it with you. I will point it at the new site with no downtime, and it stays registered in your name throughout.",
  },
  {
    question: "Am I tied into a contract?",
    answer:
      "No. The monthly hosting rolls on 30 days' notice. There is nothing to get out of and no fee for leaving.",
  },
  {
    question: "What happens if I want to leave?",
    answer:
      "The domain is registered in your name, so it transfers to you — no fee, no argument — and the words and photos you supplied are yours. Being straight with you about the rest: the site is built to run on my hosting, so taking it with you means having your own hosting set up and someone able to upload and manage the files. Most small businesses would rather not deal with that, which is exactly why hosting is part of the service. But you are never held here by paperwork.",
  },
];
