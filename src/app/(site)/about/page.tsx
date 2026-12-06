import type { Metadata } from "next";
import Image from "next/image";
import { site } from "@/content/site";
import { PageHeader } from "@/components/sections/PageHeader";
import { FinalCta } from "@/components/sections/FinalCta";
import { ImageBand } from "@/components/ui/ImageBand";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CollapsibleCard } from "@/components/ui/CollapsibleCard";
import { OutlineCard } from "@/components/ui/OutlineCard";
import { Icon, type IconName } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { HorizontalGallery } from "@/components/premium/HorizontalGallery";
import { TakeACard } from "@/components/sections/TakeACard";

export const metadata: Metadata = {
  title: "About Tom Robinson, Whitchurch Web Designer",
  description:
    "Why Sandpaper Sites exists: small local businesses deserve a professional website without agency prices or DIY builder frustration. Here’s the story.",
  alternates: { canonical: "/about" },
};

const principles: { icon: IconName; title: string; body: string }[] = [
  {
    icon: "wallet",
    title: "Say the price out loud",
    body: "Every price is on the site. If you can’t tell what something costs before you contact someone, that’s usually deliberate — and it’s usually bad news for you.",
  },
  {
    icon: "user",
    title: "One person, start to finish",
    body: "You speak to the person who builds your site. Nothing gets lost in a handover, because there isn’t one.",
  },
  {
    icon: "refresh",
    title: "A site is not a one-off",
    body: "A website that’s three years out of date is worse than no website. So edits are priced honestly and quoted upfront — small enough that you actually send them, clear enough that you always know the cost first.",
  },
  {
    icon: "shield",
    title: "No lock-in on your domain",
    body: "The domain is registered in your name from the start and released whenever you ask, along with the words and photos you gave me. The site runs on my hosting, so taking it elsewhere means having somewhere to take it to — I would rather say that plainly now than let you find it out later.",
  },
];

const suitedTo = [
  "Trades — plumbers, electricians, builders, landscapers",
  "Food and drink — cafés, takeaways, small restaurants",
  "Health and beauty — salons, barbers, therapists, clinics",
  "Instructors and coaches — PTs, driving instructors, tutors",
  "Shops and studios with a local catchment",
  "Anyone currently relying on a Facebook page alone",
];

const notSuitedTo = [
  "Large e-commerce stores with thousands of products",
  "Venture-backed startups needing a full product team",
];

/** The "In short" summary, as collapsible cards. */
const inShort = [
  {
    term: "What I do",
    headline: "Build, host and maintain",
    detail:
      "Custom websites for small local businesses — designed, built, put online, and kept current afterwards. One person doing all four.",
  },
  {
    term: "Who for",
    headline: "Owner-operators",
    detail:
      "Businesses with no website at all, or one that\u2019s actively letting them down. Trades, cafés, salons, instructors, small shops.",
  },
  {
    term: "Typical build",
    headline: "Two to three weeks",
    detail:
      "From the first call to going live. The main variable is how quickly you can get me your photos and content.",
  },
  {
    term: "Pricing",
    headline: "From £495, then £25 a month",
    detail:
      "A one-off fee to build it, a small monthly to host and run it, and edits quoted per job so you only pay for what you actually need.",
  },
  {
    term: "Contract",
    headline: "None at all",
    detail:
      "The monthly rolls on 30 days\u2019 notice. The domain is registered in your name and released to you whenever you ask.",
  },
  {
    term: "Where",
    headline: "Whitchurch, Shropshire",
    detail:
      "Based in the town, working across Shropshire and Cheshire, and happy to take work anywhere in the UK where being local is not the point.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About"
        title="I started this because the gap was obvious."
        lead="Small local businesses were being quoted thousands by agencies, or left wrestling with a website builder at 11pm. There was nothing sensible in between."
        image="/images/graded/about-park.jpg"
        imageAlt="A path across a park in Whitchurch under autumn trees"
        path="/about"
      />

      {/* Story.
          Was a 7/5 split with the story on the left and a sticky column of
          five cards on the right. The story runs out well before the cards
          do, so the bottom-left of the section was roughly five hundred
          pixels of nothing. Stacking it fixes that: a compact byline, the
          prose at a readable measure, then the summary as a full-width grid
          that divides evenly. */}
      <Section tone="deep">
        <Reveal>
          {/* The page sells "you deal with me, directly" and until now
              showed no evidence that a "me" exists. A real face is the
              cheapest credibility on the site, and the one thing an agency
              cannot copy. */}
          <div className="flex items-center gap-5">
            <div className="relative size-20 shrink-0 overflow-hidden border border-line">
              <Image
                src="/images/tom-robinson.jpg"
                alt="Tom Robinson, who builds and looks after every Sandpaper Sites website"
                fill
                sizes="80px"
                className="object-cover"
              />
            </div>
            <div>
              <p className="font-display text-base font-bold text-bone">
                Tom Robinson
              </p>
              <p className="mt-1 text-body text-mist-400">
                The person who builds it, hosts it and answers the phone.
              </p>
            </div>
          </div>
        </Reveal>

        <div className="mt-12">
          <Reveal>
            <h2 className="font-display text-3xl font-bold text-bone sm:text-4xl">
              The story
            </h2>
            {/* Two columns from lg up, rather than one column capped at
                max-w-3xl.
                A single column left the prose stopping well short of the
                right edge while the summary grid below ran the full width,
                so the two never lined up. Simply removing the cap would
                have aligned them at the cost of a 140-character measure,
                which is miserable to read. Splitting into two columns gets
                both: the block ends where the cards end, and each column
                stays near the 80 characters prose wants.
                Paragraphs are allowed to break across the column boundary.
                With break-inside-avoid the balancer could only split whole
                paragraphs, and four of uneven length land 2/2 — leaving the
                right column finishing well short of the left. Letting them
                break is what lets the two columns end level, which is the
                whole point of setting it in columns. */}
            <div className="mt-6 space-y-6 text-base leading-relaxed text-mist-300 lg:columns-2 lg:gap-12 lg:space-y-0">
                <p className="lg:mb-6">
                  I kept running into the same thing. A good local business — a
                  proper one, with skilled people and loyal customers — and a
                  website that either didn’t exist or actively worked against
                  them. A page that hadn’t been touched since 2016. A phone
                  number that no longer worked. A layout that fell apart on a
                  phone, which is where nearly everyone was looking at it.
                </p>
                <p className="lg:mb-6">
                  When they’d looked into fixing it, they got one of two
                  answers. An agency quoted four or five figures and talked
                  about brand discovery workshops. Or they were pointed at a
                  drag-and-drop builder and told it was easy, which it is right
                  up until you need it to do something specific — and then
                  you’re spending your Sunday evening fighting a template
                  instead of running your business.
                </p>
                <p className="lg:mb-6">
                  So {site.name} does the boring, useful thing in the middle. I
                  build you a proper custom site for a fair one-off fee. I host
                  it, secure it, back it up and keep it online. And when
                  something needs changing, you email me, I tell you exactly
                  what it costs, and it&rsquo;s live as soon as you say yes.
                </p>
                <p className="lg:mb-6">
                  It’s deliberately unglamorous. There’s no account team, no
                  jargon and no upsell. Just a site that works, looked after by
                  someone you can actually reach.
                </p>
            </div>
          </Reveal>
        </div>

        {/* Six items, so the grid divides evenly at both two and three
            columns and never leaves a hole in the last row. */}
        <div className="mt-16">
          <Reveal>
            <h2 className="font-display text-lg font-bold text-bone">
              In short
            </h2>
          </Reveal>
          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {inShort.map((item, index) => (
              <Reveal key={item.term} delay={(index % 3) * 70}>
                <CollapsibleCard eyebrow={item.term} title={item.headline}>
                  <p className="text-body leading-relaxed text-mist-300">
                    {item.detail}
                  </p>
                </CollapsibleCard>
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      {/* Most work starts in person, so the card is part of the story. */}
      <TakeACard
        eyebrow="In person"
        title="If I've called in, you'll have one of these."
        lead="I'd rather talk in person than send a cold email, so I call in on local businesses. This is what I leave behind. Scroll and it turns over."
      />

      <ImageBand
        src="/images/graded/clock-band.jpg"
        alt="The town clock on a Whitchurch street, set against a red-brick building with white sash windows"
        eyebrow="Based in Whitchurch"
        title="One person, one laptop, no agency."
        body="No account team, no studio overheads, no layers between you and whoever is actually doing the work. That is why it costs what it costs."
      />

      {/* Principles */}
      <Section tone="navy">
        <SectionHeading
          eyebrow="How I work"
          title="Four things I won’t budge on."
        />

        <ul className="mt-10 grid gap-x-10 gap-y-11 sm:grid-cols-2">
          {principles.map((principle, index) => (
            <Reveal as="li" key={principle.title} delay={(index % 2) * 70}>
              {/* Boxed to match the card treatment used elsewhere — these
                  four were bare text in a grid, which read as unfinished
                  next to every other section. */}
              <OutlineCard className="h-full">
                <span className="inline-flex size-11 items-center justify-center border border-accent/30 bg-accent/10 text-accent">
                  <Icon name={principle.icon} className="size-5" />
                </span>
                <h3 className="mt-5 font-display text-lg font-bold text-bone">
                  {principle.title}
                </h3>
                <p className="mt-2.5 text-body leading-relaxed text-mist-300">
                  {principle.body}
                </p>
              </OutlineCard>
            </Reveal>
          ))}
        </ul>
      </Section>

      {/* Where the work is done. Real photographs of the town and the
          country around it: the site argues that the person behind it is
          local, and this is the evidence. */}
      <HorizontalGallery
        eyebrow="Where I work"
        title={["The town and the", "fields around it."]}
        lead="Photographed in and around Whitchurch, where I live and work."
        photos={[
          {
            src: "/images/graded/clock-portrait.jpg",
            alt: "The town clock in Whitchurch beside a map board for walkers, with shops behind",
            caption: "The town clock",
          },
          {
            src: "/images/graded/tudor-frontage.jpg",
            alt: "A black-and-white timber-framed building in Whitchurch with a traditional gold-lettered shopfront",
            caption: "Timber and gilt lettering",
            wide: true,
          },
          {
            src: "/images/graded/farm-gate.jpg",
            alt: "A farm gate and hedgerow lit orange by early sun on a country lane near Whitchurch, with a frosted field beyond",
            caption: "A lane near town, first light",
          },
          {
            src: "/images/graded/park-path.jpg",
            alt: "A path running up a grassy slope in a Whitchurch park, with autumn trees and fallen leaves",
            caption: "The park in autumn",
            wide: true,
          },
          {
            src: "/images/graded/church-street.jpg",
            alt: "Looking along a Whitchurch street towards the church tower, with shopfronts on one side",
            caption: "Towards the church tower",
            wide: true,
          },
          {
            src: "/images/graded/oak-field.jpg",
            alt: "Early-morning frost across a field near Whitchurch, with a metal farm gate and an oak holding its autumn leaves",
            caption: "Frost on the fields",
            wide: true,
          },
        ]}
      />

      {/* Fit */}
      <Section tone="light">
        <SectionHeading
          tone="light"
          eyebrow="Who it’s for"
          title="A good fit — and an honest word on when it isn’t."
          lead="I’d rather tell you up front that I’m the wrong choice than take the work and disappoint you."
        />

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          <Reveal>
            <div className="h-full border border-navy-900/10 bg-white p-7 sm:p-8">
              <h3 className="font-display text-lg font-bold text-navy-900">
                Built for
              </h3>
              <ul className="mt-6 space-y-3.5">
                {suitedTo.map((item) => (
                  <li
                    key={item}
                    className="flex gap-3 text-body leading-relaxed text-navy-900/85"
                  >
                    <Icon
                      name="check"
                      className="mt-1 size-3.5 shrink-0 text-accent-ink"
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={70}>
            <div className="h-full border border-navy-900/10 bg-mist-50 p-7 sm:p-8">
              <h3 className="font-display text-lg font-bold text-navy-900">
                Probably not the right fit
              </h3>
              <ul className="mt-6 space-y-3.5">
                {notSuitedTo.map((item) => (
                  <li
                    key={item}
                    className="flex gap-3 text-body leading-relaxed text-mist-700"
                  >
                    <Icon
                      name="close"
                      className="mt-1 size-3.5 shrink-0 text-mist-700"
                    />
                    {item}
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-body leading-relaxed text-mist-700">
                If that’s you, say hello anyway — I’ll happily point you toward
                someone better suited.
              </p>
            </div>
          </Reveal>
        </div>
      </Section>

      <FinalCta
        title="Fancy a straightforward conversation?"
        lead="Thirty minutes, no pitch. You describe the business, I tell you what I’d build and what it would cost."
      />
    </>
  );
}
