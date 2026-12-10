import type { Metadata } from "next";
import { PageHeader } from "@/components/sections/PageHeader";
import { WorkTeaser } from "@/components/sections/WorkTeaser";
import { FinalCta } from "@/components/sections/FinalCta";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "Work: Websites for Local Businesses",
  description:
    "Real websites for real clients: Dan's Cafe in Whitchurch, and FlushPlates.com, a UK-wide finishing service for flush plates with its own enquiry portal and online payments. See the brief and the thinking behind each one.",
  alternates: { canonical: "/work" },
};

export default function WorkPage() {
  return (
    <>
      <PageHeader
        eyebrow="Work"
        title="Sites built the way local businesses actually get found."
        lead="Real work for real businesses, with the reasoning behind every decision. Click through to see what each brief was and what got built."
        image="/images/graded/menu-work.jpg"
        imageAlt="A black-and-white timber-framed building in Whitchurch"
        path="/work"
      />

      {/* Every real client, one row each. No card grid of concept work:
          only sites someone paid for and you can go and look at. */}
      <WorkTeaser />

      <Section tone="deep" className="py-12 sm:py-14">
        <Reveal>
          <p className="mx-auto max-w-2xl border border-line bg-ink-2/40 p-6 text-center text-body leading-relaxed text-mist-300">
            A cafe on a market-town street and a UK-wide finishing service
            with its own enquiry system: very different jobs, the same
            approach. Both are live and working, and I&rsquo;d rather show you
            those than a portfolio padded with work nobody paid for.
          </p>
        </Reveal>
      </Section>

      <FinalCta
        title="Want yours next?"
        lead="Whatever your trade, the approach is the same: work out what your customers need to see, then build the shortest path to them getting in touch."
      />
    </>
  );
}
