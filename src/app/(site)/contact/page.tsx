import type { Metadata } from "next";
import { booking, site } from "@/content/site";
import { faqs } from "@/content/faqs";
import { FaqSchema } from "@/components/layout/StructuredData";
import { PageHeader } from "@/components/sections/PageHeader";
import { ContactForm } from "@/components/sections/ContactForm";
import { Section } from "@/components/ui/Section";
import { GlassCard } from "@/components/ui/GlassCard";
import { CollapsibleCard } from "@/components/ui/CollapsibleCard";
import { Icon } from "@/components/ui/Icon";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { Promises } from "@/components/sections/Promises";
import { TakeACard } from "@/components/sections/TakeACard";

export const metadata: Metadata = {
  title: "Contact & Free Website Quote",
  description:
    "Get a free, no-obligation quote for your business website in Shropshire or Cheshire, or book a 30-minute intro call. Replies usually within one working day.",
  alternates: { canonical: "/contact" },
};


export default function ContactPage() {
  return (
    <>
      {/* Marks up the questions rendered below, so they can qualify for
          expandable FAQ results in Google. Fed from the same array the page
          renders — markup that disagrees with the visible page gets the
          rich result dropped. */}
      <FaqSchema faqs={faqs} />

      <PageHeader
        eyebrow="Contact"
        title="Tell me about your business."
        lead="Fill in the form and I’ll come back with a straight answer on cost and timescale — usually within one working day. Or skip ahead and book a call."
        image="/images/graded/menu-contact.jpg"
        imageAlt="An open field gate on a lane outside Whitchurch at sunrise"
        path="/contact"
      />

      <Section tone="deep">
        {/* items-stretch so the sidebar column matches the form's height and the
            two cards in it finish on the same line as the form. */}
        <div className="grid gap-10 lg:grid-cols-12 lg:items-stretch lg:gap-14">
          {/* Form */}
          <div className="lg:col-span-7">
            <Reveal className="h-full">
              <GlassCard className="h-full p-6 sm:p-9">
                <h2 className="font-display text-2xl font-bold text-bone">
                  Get a free quote
                </h2>
                <p className="mt-3 text-body leading-relaxed text-mist-300">
                  No obligation, no follow-up sequence. Just an honest answer on
                  what I’d build and what it would cost.
                </p>
                <div className="mt-8">
                  <ContactForm />
                </div>
              </GlassCard>
            </Reveal>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-5">
            <Reveal delay={100} className="flex h-full flex-col gap-6">
              {/* Book a call */}
              <GlassCard active className="flex-1 p-6 sm:p-8">
                <span className="inline-flex size-12 items-center justify-center bg-accent/15 text-accent">
                  <Icon name="calendar" className="size-6" />
                </span>
                <h2 className="mt-6 font-display text-xl font-bold text-bone">
                  Rather just talk?
                </h2>
                <p className="mt-3 text-body leading-relaxed text-mist-300">
                  Book a free 30-minute call at a time that suits you. Evenings
                  and weekends are available — I know you’re working days.
                </p>
                <div className="mt-7">
                  <ButtonLink
                    href={booking.href}
                    external={booking.external}
                    size="lg"
                    className="w-full"
                    icon="arrowRight"
                  >
                    {booking.label}
                  </ButtonLink>
                </div>
              </GlassCard>

              {/* Direct details */}
              <GlassCard className="flex flex-1 flex-col p-6 sm:p-8">
                <h2 className="font-display text-lg font-bold text-bone">
                  Direct details
                </h2>
                <ul className="mt-5 space-y-1">
                  <li>
                    <a
                      href={`mailto:${site.email}`}
                      className="flex min-h-11 items-center gap-3 text-sm text-mist-300 transition-colors hover:text-accent break-anywhere"
                    >
                      <Icon name="mail" className="size-4 shrink-0 text-accent" />
                      {site.email}
                    </a>
                  </li>
                  <li>
                    <a
                      href={`tel:${site.phone}`}
                      className="flex min-h-11 items-center gap-3 text-sm text-mist-300 transition-colors hover:text-accent"
                    >
                      <Icon name="phone" className="size-4 shrink-0 text-accent" />
                      {site.phoneDisplay}
                    </a>
                  </li>
                  <li className="flex min-h-11 items-center gap-3 text-sm text-mist-300">
                    <Icon name="clock" className="size-4 shrink-0 text-accent" />
                    Replies within one working day
                  </li>
                </ul>

                {/* Fills the space left under the three details once the card
                    was stretched to match the form, and ends the column on an
                    invitation rather than a list. */}
                <div className="mt-auto flex items-center gap-4 border-t border-line pt-6">
                  <span className="inline-flex size-11 shrink-0 items-center justify-center bg-accent/15 text-accent">
                    <Icon name="spark" className="size-5" />
                  </span>
                  <p className="text-body leading-snug text-mist-200">
                    Let&rsquo;s discuss your website.
                  </p>
                </div>
              </GlassCard>

            </Reveal>
          </div>
        </div>
      </Section>

      {/* The printed card, turning over as you scroll, with a one-tap way
          to put the number in your phone. */}
      <TakeACard
        eyebrow="My card"
        title="Take my card."
        lead="The same card I hand over in person. Scroll and it turns over, or drag it round yourself. If you'd rather keep my number for later, save it straight to your phone."
        saveContact
      />

      <Promises />

      {/* FAQs run the full width beneath the form. In the sidebar they left
          the entire left of the page empty and were squeezed into a column
          too narrow for the answers. */}
      <Section tone="navy">
        <Reveal>
          <h2 className="font-display text-3xl font-bold text-bone sm:text-4xl">
            FAQs
          </h2>
          <p className="mt-4 max-w-measure text-body leading-relaxed text-mist-300">
            The questions that come up most often. Anything not covered here,
            just ask.
          </p>
        </Reveal>

        {/* items-start so opening one card does not stretch its row-mate into a
            tall empty box */}
        <div className="mt-10 grid items-start gap-3 md:grid-cols-2 md:gap-x-5">
          {faqs.map((faq, index) => (
            <Reveal key={faq.question} delay={(index % 2) * 70}>
              <CollapsibleCard title={faq.question}>
                <p className="text-body leading-relaxed text-mist-300">
                  {faq.answer}
                </p>
              </CollapsibleCard>
            </Reveal>
          ))}
        </div>
      </Section>
    </>
  );
}
