import type { Metadata } from "next";
import { PageHeader } from "@/components/sections/PageHeader";
import { FinalCta } from "@/components/sections/FinalCta";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Icon } from "@/components/ui/Icon";
import { DEPOSIT_PERCENT } from "@/content/pricing";

export const metadata: Metadata = {
  title: "Getting Started: What I'll Need From You",
  description:
    "Everything that goes into building your website, in the order it is needed: what to have ready for the first call, for the build, and for going live. Less than you think.",
  alternates: { canonical: "/getting-started" },
};

/* The list, in the order things are needed. "Nice to have" items are
   marked so nobody thinks they must find them before we can start. */
const stages: { title: string; when: string; items: { text: string; optional?: boolean }[] }[] = [
  {
    title: "For the first call",
    when: "Before we talk",
    items: [
      { text: "What your business does, and who your customers are" },
      { text: "The towns and areas you serve" },
      { text: "Your current website or Facebook page, if you have one" },
      { text: "Two or three websites you like the look of, from any business", optional: true },
    ],
  },
  {
    title: "For the build",
    when: "Once you say go",
    items: [
      {
        text: `The ${DEPOSIT_PERCENT}% deposit, if we have agreed the project together (a package bought on the website is already paid for)`,
      },
      { text: "Your logo, in the best quality you have. No logo is fine; say so" },
      { text: "Photos of your work, premises or products. Phone photos are fine; I will pick the best" },
      { text: "Your services and prices, roughly. I write the words; you check them and tell me what to change" },
      { text: "Opening hours, address and the phone number and email you want shown" },
      { text: "Links to your social pages", optional: true },
      { text: "Any reviews, qualifications or accreditations you want shown", optional: true },
    ],
  },
  {
    title: "For going live",
    when: "Near the end",
    items: [
      { text: `The remaining ${100 - DEPOSIT_PERCENT}% of the build fee and your first month's hosting, invoiced the day your site goes live, if you paid a deposit` },
      { text: "Your domain: if you already own one, the login for where it is registered. If not, I register it in your name" },
      { text: "Manager access to your Google Business Profile, so I can link it to the site. I can set one up if you do not have one" },
      { text: "Login for your old website, if there is anything on it worth keeping", optional: true },
    ],
  },
  {
    title: "After launch",
    when: "For good",
    items: [
      { text: "Nothing, most of the time. Hosting, security and backups are mine to look after" },
      { text: "Your monthly hosting, charged on the last working day of each month" },
      { text: "When something needs changing, an email or a message. I quote it, you approve it, it goes live" },
    ],
  },
];

export default function GettingStartedPage() {
  return (
    <>
      <PageHeader
        eyebrow="Getting started"
        title="What I'll need from you. Less than you think."
        lead="Everything that goes into your site, in the order it is needed. Most people have nearly all of it already; the rest we sort out together."
        image="/images/graded/menu-contact.jpg"
        imageAlt="An open field gate on a lane outside Whitchurch at sunrise"
        path="/getting-started"
      />

      <Section tone="deep">
        <SectionHeading
          eyebrow="The checklist"
          title="Four stages, one list."
          lead="Items marked 'nice to have' help, but nothing waits for them."
        />
        <ol className="mt-14 grid gap-px border border-line bg-line lg:grid-cols-2">
          {stages.map((stage, index) => (
            <li key={stage.title} className="bg-ink">
              <Reveal delay={(index % 2) * 100} className="h-full p-8 sm:p-10">
                <div className="flex items-baseline justify-between gap-4">
                  <span className="font-display text-6xl leading-none font-light tracking-[-0.05em] text-accent/80 tabular-nums">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="font-mono text-[10px] tracking-[0.22em] text-bone-dim uppercase">{stage.when}</span>
                </div>
                <h2 className="mt-6 font-display text-2xl font-medium text-bone">{stage.title}</h2>
                <ul className="mt-5 space-y-3">
                  {stage.items.map((item) => (
                    <li key={item.text} className="flex gap-3 text-[0.9375rem] leading-relaxed text-mist-300">
                      <Icon name="check" className="mt-1 size-3.5 shrink-0 text-accent" />
                      <span>
                        {item.text}
                        {item.optional && (
                          <span className="ml-2 font-mono text-[9px] tracking-[0.18em] text-bone-dim uppercase">Nice to have</span>
                        )}
                      </span>
                    </li>
                  ))}
                </ul>
              </Reveal>
            </li>
          ))}
        </ol>
      </Section>

      <FinalCta
        title="Got most of that? Then we can start."
        lead="Tell me about your business and I'll come back with a straight answer on cost and timescale, usually within a working day."
      />
    </>
  );
}
