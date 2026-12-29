import type { Metadata } from "next";
import Image from "next/image";
import { included, services } from "@/content/services";
import { feeExplainer, plans, pricingNotes } from "@/content/pricing";
import { TextLink } from "@/components/ui/TextLink";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PageHeader } from "@/components/sections/PageHeader";
import { PricingTeaser } from "@/components/sections/PricingTeaser";
import { FinalCta } from "@/components/sections/FinalCta";
import { FeatureSplit } from "@/components/ui/FeatureSplit";
import { PhoneFrame } from "@/components/ui/PhoneFrame";
import { GlassCard } from "@/components/ui/GlassCard";
import { CollapsibleCard } from "@/components/ui/CollapsibleCard";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { servicesFaqs } from "@/content/servicesFaqs";
import { FaqSchema } from "@/components/layout/StructuredData";

export const metadata: Metadata = {
  title: "Website Design Services & Pricing",
  description:
    `Build, host and edit — explained. A one-off build fee from ${plans[0].initialFee}, monthly hosting from ${plans[0].monthlyFee}, and edits quoted per request so you only pay for what you need.`,
  alternates: { canonical: "/services" },
};

const process = [
  {
    step: "01",
    title: "A 30-minute call",
    body: "You tell me what your business does, who you want to reach and what’s not working now. I tell you honestly whether I can help and what it would cost.",
  },
  {
    step: "02",
    title: "Design and build",
    body: "I put together a design based on that conversation, you review it, and we adjust. Two rounds of revisions are included. Typical build time is two to three weeks.",
  },
  {
    step: "03",
    title: "Launch and look after",
    body: "I handle the domain, hosting, SSL and Google setup. Once you’re live, the monthly fee keeps it online and secure, and any change you want is quoted before I start.",
  },
];

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Services"
        title="Everything a small business site needs. Nothing it doesn’t."
        lead="Three parts, one monthly relationship. Here’s exactly what each one covers and what it costs."
        image="/images/graded/menu-services.jpg"
        imageAlt="A Whitchurch street of shopfronts leading to the church tower"
        path="/services"
      />

      {/* Build / Host / Edit in full */}
      <Section tone="deep">
        <SectionHeading
          eyebrow="The package"
          title="Build, host, edit."
          lead="You pay once to have it made, then a small monthly amount to have it hosted, secured and kept current."
        />

        <div className="mt-10 space-y-5">
          {services.map((service, index) => (
            <Reveal key={service.id} delay={index * 70}>
              <CollapsibleCard
                icon={service.icon}
                title={service.title}
                summary={service.summary}
                media={
                  service.image ? (
                    <>
                      <Image
                        src={service.image}
                        alt={service.imageAlt ?? ""}
                        fill
                        sizes="(min-width: 640px) 50vw, 100vw"
                        className={
                          service.coolTint
                            ? "object-cover saturate-[0.72] hue-rotate-[8deg] brightness-90"
                            : "object-cover"
                        }
                      />
                      {service.coolTint && (
                        <div
                          aria-hidden="true"
                          className="absolute inset-0 bg-ink/45 mix-blend-multiply"
                        />
                      )}
                    </>
                  ) : undefined
                }
              >
                {/* Multi-column flow rather than a two-column grid.
                    Each list holds five items, and a grid lays them out
                    row by row — (1,2) (3,4) (5,·) — leaving a visible hole
                    in the bottom right of all three lists. Columns flow
                    down instead, 3 then 2, which balances itself for any
                    count and never leaves a gap. break-inside-avoid stops
                    a bullet being split across the column boundary. */}
                <ul className="gap-x-8 space-y-3.5 sm:columns-2 sm:space-y-0">
                  {service.details.map((detail) => (
                    <li
                      key={detail}
                      className="flex break-inside-avoid gap-3 pb-3.5 text-body leading-relaxed text-mist-300"
                    >
                      <Icon
                        name="check"
                        className="mt-1.5 size-3.5 shrink-0 text-accent"
                      />
                      {detail}
                    </li>
                  ))}
                </ul>
              </CollapsibleCard>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* What’s included with every site */}
      <Section tone="navy">
        <SectionHeading
          eyebrow="Included as standard"
          title="On every site, at every price."
          lead="These aren’t upsells. They’re the baseline for a site that actually works for a local business."
        />

        <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {included.map((item, index) => (
            <Reveal as="li" key={item.title} delay={index * 70}>
              <GlassCard interactive className="group h-full p-6">
                <span className="inline-flex size-11 items-center justify-center border border-line-strong text-accent transition-colors duration-300 group-hover:border-accent/50 group-hover:bg-accent/20">
                  <Icon name={item.icon} className="size-5" />
                </span>
                <h3 className="mt-5 font-display text-lg font-bold text-bone">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-body leading-relaxed text-mist-300">
                  {item.body}
                </p>
              </GlassCard>
            </Reveal>
          ))}
        </ul>
      </Section>

      <FeatureSplit
        tone="raised"
        side="left"
        eyebrow="Mobile first, not mobile friendly"
        title="Most people will meet you on a phone."
        body="Standing on the pavement, deciding whether to come in or ring someone else. Every site is designed for that screen first and scaled up afterwards — never the other way round."
      >
        <PhoneFrame
          src="/images/work-dans-cafe-phone.jpg"
          alt="The Dan's Cafe website on a phone: Whitchurch, Shropshire, 'Breakfast, brunch and diner classics, cooked fresh', with View Menu and Order for Collection buttons"
          caption="A real client site, on a phone"
        />
      </FeatureSplit>

      {/* How the three fees work */}
      <Section tone="deep">
        <SectionHeading
          eyebrow="How the fees work"
          title="Three fees, so you only pay for what you use."
          lead="Most agencies bundle everything into one padded monthly retainer. Splitting it out means you are not paying every month for edits you never ask for."
        />

        <ol className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {feeExplainer.map((fee, index) => (
            <Reveal as="li" key={fee.label} delay={index * 70}>
              <GlassCard interactive className="h-full p-6 sm:p-7">
                <span className="inline-flex size-12 items-center justify-center border border-line-strong text-accent">
                  <Icon name={fee.icon} className="size-6" />
                </span>
                <h3 className="mt-6 font-display text-xl font-bold text-bone">
                  {fee.label}
                </h3>
                <p className="mt-1.5 text-xs font-semibold tracking-wide text-accent uppercase">
                  {fee.summary}
                </p>
                <p className="mt-4 text-body leading-relaxed text-mist-300">
                  {fee.body}
                </p>
              </GlassCard>
            </Reveal>
          ))}
        </ol>
      </Section>

      {/* Pricing */}
      <PricingTeaser />

      {/* Pricing small print */}
      <Section tone="navy" className="py-10 sm:py-12 lg:py-14">
        <Reveal>
          <ul className="mx-auto grid max-w-4xl gap-4 sm:grid-cols-3">
            {pricingNotes.map((note) => (
              <li
                key={note}
                className="flex h-full gap-3 border border-line bg-ink-2/40 p-5 text-body leading-relaxed text-mist-300"
              >
                <Icon name="check" className="mt-1 size-3.5 shrink-0 text-accent" />
                {note}
              </li>
            ))}
          </ul>
        </Reveal>
      </Section>

      {/* How it works. A real sequence, so it is numbered, and laid out as
          a line you read left to right with the step number set large. */}
      <Section tone="navy">
        <SectionHeading
          eyebrow="How it works"
          title="Three steps from call to live."
          lead="No lengthy onboarding, no 40-page proposal. Most sites are live two to three weeks after I have your photos and details."
        />

        <ol className="mt-16 grid gap-px border border-line bg-line lg:mt-20 lg:grid-cols-3">
          {process.map((item, index) => (
            <li key={item.step} className="group relative bg-ink">
              <Reveal delay={index * 110} className="relative h-full">
                <div data-tilt className="relative h-full p-8 sm:p-10">
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-accent transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:scale-x-100"
                />
                <span className="block font-display text-7xl leading-none font-light tracking-[-0.05em] text-accent/80 tabular-nums">
                  {item.step}
                </span>
                <h3 className="mt-8 font-display text-xl font-medium text-bone">{item.title}</h3>
                <p className="mt-3 text-[0.9375rem] leading-relaxed text-mist-400">{item.body}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>

        <Reveal>
          <p className="mt-12 max-w-3xl text-body leading-relaxed text-mist-300">
            Before the first call, <TextLink href="/getting-started">here’s what I’ll need from you</TextLink>.
            You can see <TextLink href="/work">the sites I’ve built</TextLink>, and what a site includes for{" "}
            <TextLink href="/websites-for/cafes">cafés and restaurants</TextLink>,{" "}
            <TextLink href="/websites-for/trades">trades</TextLink> or{" "}
            <TextLink href="/websites-for/salons">salons and barbers</TextLink>. Still weighing up Wix, an agency
            and me? <TextLink href="/compare">The honest comparison</TextLink> sets them side by side, and{" "}
            <TextLink href="/guides">the guides</TextLink> cover what a website should cost.
          </p>
        </Reveal>
      </Section>

      {/* Questions about price and packages. Marked up as FAQPage here only;
          the general questions live on Contact. */}
      <FaqSchema faqs={servicesFaqs} />
      <Section tone="deep">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading eyebrow="Questions" title="What people ask about price." />
          </div>
          <div className="lg:col-span-8">
            <ul className="border-t border-line">
              {servicesFaqs.map((faq, index) => (
                <Reveal as="li" key={faq.question} delay={index * 50} className="border-b border-line">
                  <details className="group">
                    <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-6 py-5 font-display text-lg text-bone transition-colors hover:text-accent sm:text-xl [&::-webkit-details-marker]:hidden">
                      {faq.question}
                      <span aria-hidden="true" className="relative size-4 shrink-0">
                        <span className="absolute top-1/2 left-0 h-px w-4 bg-accent" />
                        <span className="absolute top-0 left-1/2 h-4 w-px bg-accent transition-transform duration-500 group-open:rotate-90" />
                      </span>
                    </summary>
                    <p className="max-w-[44rem] pb-6 text-[0.9375rem] leading-relaxed text-mist-300">{faq.answer}</p>
                  </details>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <FinalCta
        title="Not sure which package fits?"
        lead="Tell me what your business does and roughly what you need. I’ll point you at the right one — even if that turns out to be the cheapest."
      />
    </>
  );
}
