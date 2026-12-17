/**
 * The terms and conditions, shown at /terms.
 *
 * Written in plain first-person English, like the rest of the site. Money
 * figures are never typed in here: the deposit share comes from
 * content/pricing.ts, so a change there carries through.
 *
 * Change `updated` whenever the wording changes. The two ways of paying
 * the build fee (Section 3) must match the FAQ in content/faqs.ts.
 */
import { DEPOSIT_PERCENT } from "./pricing";
import { site } from "./site";

export type TermsSection = {
  title: string;
  body?: string[];
  list?: string[];
};

const balance = 100 - DEPOSIT_PERCENT;

export const termsUpdated = "17 December 2026";

export const terms: TermsSection[] = [
  {
    title: "Who I am and what these terms cover",
    body: [
      `These terms cover the website design, build, hosting and editing services (the "services") provided by Tom Robinson, trading as ${site.name} ("I", "me"), to you, the client ("you"). By going ahead with a project, buying a package on this website, or using my hosting, you agree to them.`,
      "My services are for businesses. Because you are buying them for your business rather than as a private individual, the consumer cancellation rights that apply to personal purchases do not apply.",
    ],
  },
  {
    title: "The work and the quote",
    body: [
      "Before any work starts we agree what is being built: the package, the pages and anything extra, by email, in a written quote or in the package description on this website. That is the agreed scope.",
      "Anything outside the agreed scope is a change. I will tell you if something counts as a change, quote it, and only do it once you have approved the price.",
    ],
  },
  {
    title: "Paying for the build",
    body: [
      "The build fee is fixed before work starts and does not move. How it is paid depends on how you go ahead:",
    ],
    list: [
      "If you buy a package directly on this website, you pay the build fee in full, plus your first month's hosting, at checkout, through a secure Stripe payment page. Work is booked in once payment has gone through.",
      `If we agree the project together, after a call or a quote, you pay a deposit of ${DEPOSIT_PERCENT}% of the build fee when you confirm you want to go ahead. Your project is booked in and work starts once the deposit has been received.`,
      `For a project paid by deposit, the remaining ${balance}% is due when the website is delivered: that is, when it has been published and is live on the internet at your domain. I will invoice it on the day it goes live, together with your first month's hosting, and it is due within 14 days of the invoice.`,
      `If a finished site is ready to publish and is held back for more than 30 days for reasons on your side (for example waiting for content, approval or access to your domain), the remaining ${balance}% becomes due at that point, and I will publish the site as soon as I am able to.`,
    ],
  },
  {
    title: "Hosting and other fees",
    list: [
      "Hosting is a monthly fee, paid in advance. It starts when your website goes live and continues until either of us ends it as set out below. It covers hosting, the SSL certificate, your domain (including the yearly renewal of a domain I register for you), backups, monitoring, security updates and general fixes.",
      "Your first month's hosting covers the calendar month your website goes live in. If your website goes live in the last 7 days of a month, it also covers the following month. You pay it at checkout if you bought a package on this website, or with the balance invoice if you paid a deposit.",
      "After your first month, hosting is charged on the last working day of each month, for the month ahead. A working day is Monday to Friday, other than a bank holiday in England and Wales.",
      "General fixes means putting right anything on your website that stops working as I built it. They are free while your hosting is active. Anything else, such as changes, new content, new features, or repairs needed after changes made by you or someone else, is priced on application and quoted before I start.",
      "Email accounts on your domain are not included, and I do not provide them.",
      "Edits after launch are quoted before I start and only done once you approve the price. They are invoiced when the edit is complete, and due within 14 days.",
      "You can pay by bank transfer or by card through a secure payment link.",
      "All prices are in pounds sterling. I am not VAT registered, so no VAT is charged.",
    ],
  },
  {
    title: "Late payment",
    list: [
      "If an invoice is more than 14 days overdue, I may pause the work, or take the website offline, until it is paid. I will always contact you before doing either.",
      "If hosting fees are unpaid for more than 30 days, I may remove the website from my hosting.",
      "For overdue invoices I reserve the right to claim interest and compensation under the Late Payment of Commercial Debts (Interest) Act 1998.",
    ],
  },
  {
    title: "Cancelling and refunds",
    list: [
      "If you cancel before any work has started, I will refund what you have paid, less a 10% administration fee.",
      "Once work has started, the deposit (or, for a package bought on this website, the build fee) is not refundable. It covers the time booked for you and the work already done.",
      `If you cancel a deposit-paid project after you have approved the final design, the remaining ${balance}% becomes due, since the work is substantially complete.`,
      "If your website never goes live, I will refund the first month's hosting.",
      "You can end hosting at any time with 30 days' written notice. There is no contract and no exit fee. Hosting is not refunded for part months.",
      "I may decline or end a project at my discretion. If I do, I will refund any fees for work I have not done.",
    ],
  },
  {
    title: "What I need from you",
    body: [
      "To deliver on time I need your photos, your logo and the details of your business (such as your services, prices, opening hours and contact details), and your feedback and approvals when I ask for them. Delays on your side can move the launch date. You are responsible for making sure you have the right to use anything you send me, such as photos and logos.",
      "I write the words for your website from what you tell me, and send them to you to check. You must read them and tell me anything that is wrong or needs changing. Approving the design, or asking me to publish, confirms that you have checked them.",
      "A full list of what helps, and when, is on the getting started page.",
    ],
  },
  {
    title: "Accuracy of your website",
    list: [
      "You are responsible for making sure that the information on your website is accurate, complete, lawful and up to date. This includes prices, opening hours, contact details, services, qualifications, offers, reviews and any claims about your business.",
      "When something changes, tell me. I do not check your information for you after launch.",
      "You are responsible for the legal and regulatory rules that apply to your business and what it says, including licences, advertising rules and any information you must publish.",
      "I am not liable for any loss or claim arising from information on your website that is wrong, out of date, misleading or unlawful, where you supplied it, approved it, or did not tell me it had changed.",
      "If someone else makes a claim against me because of content you supplied or approved, including photos, logos or words you did not have the right to use, you will cover my reasonable costs and losses from that claim.",
    ],
  },
  {
    title: "Revisions",
    body: [
      "The build fee includes two rounds of revisions before launch. Further rounds, or changes after you have approved the final design, are treated as edits: quoted first, and only done once you approve.",
    ],
  },
  {
    title: "Timescales",
    body: [
      "Most sites take two to three weeks from the start of the work, once I have your content. Any date I give is my honest estimate rather than a guarantee, and depends on getting content and approvals in time.",
    ],
  },
  {
    title: "Who owns what",
    list: [
      "Your content (words, photos, logos and trademarks) stays yours throughout.",
      "Your domain is registered in your name, and it is yours.",
      "Once the build fee has been paid in full, you own the design and the website I build for you.",
      "If you want to move your website to other hosting, you can, at any time. I will provide the files and information needed, provided your account is up to date. Making sure the new host can run and look after the site is then your responsibility.",
      "I may show your finished site in my portfolio, unless you ask me in writing not to.",
      "Third-party items such as fonts, stock images or plugins stay under their own licences, which I will tell you about where they matter.",
    ],
  },
  {
    title: "Domain names",
    body: [
      "Where I register a domain for you, it is registered in your name and you own it. I renew it each year, and the renewal is included in your monthly hosting fee for as long as your hosting continues. If you manage a domain yourself, keeping it renewed is your responsibility; a lapsed domain can be lost.",
    ],
  },
  {
    title: "Hosting and uptime",
    body: [
      "I aim to keep your website online at all times, but I cannot guarantee uninterrupted, error-free service. Hosting relies on third-party infrastructure that I do not own or control.",
      "I am not liable for any downtime, however caused, or for loss arising from it, including lost sales, revenue, profit or data, wasted expenditure or harm to reputation. That includes failures of hosting or infrastructure providers, network or DNS problems, maintenance, third-party services and events outside my reasonable control.",
      "That is not a licence to be careless. Where downtime is something I can influence, I will work to restore the site as quickly as I reasonably can, at no cost to you.",
    ],
  },
  {
    title: "Liability",
    body: [
      "I build websites to a professional standard, but I cannot promise particular business results, such as traffic, enquiries, sales or search rankings.",
      "As far as the law allows, my total liability for any claim connected with the services is limited to the fees you paid me in the 3 months before the claim. I am not liable for indirect or consequential losses.",
      "Nothing in these terms limits liability where it would be unlawful to do so, including for death or personal injury caused by negligence, or for fraud.",
    ],
  },
  {
    title: "Other services your site uses",
    body: [
      "Your website may rely on third-party services such as hosting providers, payment processors, booking systems and analytics. I am not responsible for their changes, outages or charges, though I will do what I reasonably can to keep things running smoothly.",
    ],
  },
  {
    title: "Confidentiality and your data",
    body: [
      "I will not share your business or personal information except where it is needed to deliver the services (for example with a hosting provider) or where the law requires it. How I handle personal data is set out in the privacy policy.",
    ],
  },
  {
    title: "Changes to these terms",
    body: [
      "I may update these terms from time to time. The version that applies to a project is the one in place when you confirmed it or bought it. For hosting, continuing to use it after an update means you accept the updated terms.",
    ],
  },
  {
    title: "Law",
    body: ["These terms are governed by the laws of England and Wales, and any dispute will be dealt with by the courts of England and Wales."],
  },
  {
    title: "Contact",
    body: [`Questions about these terms? Email ${site.email} or ring ${site.phoneDisplay}.`],
  },
];
