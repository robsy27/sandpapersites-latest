/**
 * Questions answered on the Services page, published as FAQPage
 * structured data there.
 *
 * Kept separate from content/faqs.ts (shown on Contact) on purpose: Google
 * wants each question marked up on one page only, so the two lists must not
 * repeat each other. Prices are read from content/pricing.ts.
 */
import type { Faq } from "./faqs";
import { plans } from "./pricing";

const [starter, pro] = plans;

export const servicesFaqs: Faq[] = [
  {
    question: "How much does a website cost for a small business?",
    answer: `With me, ${starter.name} is ${starter.initialFee} to build and ${starter.monthlyFee} a month for hosting, and ${pro.name} is ${pro.initialFee} to build and ${pro.monthlyFee} a month. Edits are quoted before any work starts. There is no contract, and the build fee is fixed before I begin, so the price you are quoted is the price you pay.`,
  },
  {
    question: `What is the difference between ${starter.name} and ${pro.name}?`,
    answer: `${starter.name} is up to four pages and covers everything a small business needs to be found and contacted. ${pro.name} is up to ten pages and adds a photo gallery or portfolio, local SEO setup and structured data, a reviews section, booking or enquiry integration, and same-working-day edits. Most sole traders start on ${starter.name}.`,
  },
  {
    question: "What does the monthly fee actually pay for?",
    answer:
      "Fast, secure hosting, the SSL certificate (the padlock in the address bar), your domain and its yearly renewal, daily backups, uptime monitoring, security updates, and putting right anything that stops working. In short, everything that keeps the site online and safe without you ever logging into a control panel. Changes to the content are separate, and quoted first. Email accounts on your domain are not included. It is charged on the last working day of each month, for the month ahead.",
  },
  {
    question: "Will my website show up on Google?",
    answer:
      "Every site is built so Google can read it properly: fast on a phone, with proper page titles, descriptions and structured data, and linked to your Google Business Profile. That is the groundwork that gets you found when someone searches your trade and your town. Nobody can honestly guarantee a position, because that also depends on your competition and your reviews, but a site built this way gives you the best chance.",
  },
  {
    question: "Do you write the words for the site?",
    answer: `Yes, on both ${starter.name} and ${pro.name}. I write the words from what you tell me and send them to you to check, so you get a draft to correct rather than a blank page to fill. You tell me anything that is wrong or needs changing before it goes live.`,
  },
  {
    question: "Can customers book or order online?",
    answer: `Yes. Booking or enquiry integration is part of ${pro.name}: linking to the booking system you already use, or a simple request form if you do not have one. Dan's Cafe in Whitchurch takes orders for collection through its site.`,
  },
];
