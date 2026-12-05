import type { Metadata } from "next";
import { PageHeader } from "@/components/sections/PageHeader";
import { FinalCta } from "@/components/sections/FinalCta";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { WebsiteCheck } from "@/components/premium/WebsiteCheck";

export const metadata: Metadata = {
  title: "Free Website Check for Small Businesses",
  description:
    "Check how your website does on a phone in about 30 seconds: speed, how findable it is on Google, how usable it is, and what is holding it back. Free, using Google's own PageSpeed test.",
  alternates: { canonical: "/website-check" },
};

/* What each score means, in the words a business owner would use. */
const explainers = [
  {
    title: "Why the phone test",
    body: "Most people find a local business on a phone, often outdoors on a patchy signal. Google also judges sites by their phone version first. So the check loads your site as a mid-range phone would, not a fast office computer.",
  },
  {
    title: "What a good score looks like",
    body: "90 and above is good, 50 to 89 needs work, below 50 is poor. Scores move a little between runs because the test loads the site live each time; run it twice if something looks odd.",
  },
  {
    title: "What it cannot tell you",
    body: "Whether the words sell, whether the photos are any good, or whether your phone number is easy to find. Those are the parts I look at by eye when you send me a site.",
  },
];

export default async function WebsiteCheckPage({
  searchParams,
}: {
  searchParams: Promise<{ url?: string | string[] }>;
}) {
  const { url } = await searchParams;
  const initialUrl = typeof url === "string" ? url.slice(0, 300) : undefined;
  return (
    <>
      <PageHeader
        eyebrow="Website check"
        title="Is your website costing you customers? Find out in 30 seconds."
        lead="Type in your address and Google's own test loads it as a phone would, then scores how fast, findable and usable it is. Free, no sign-up, nothing stored."
        image="/images/graded/menu-services.jpg"
        imageAlt="A Whitchurch street of shopfronts leading to the church tower"
        path="/website-check"
      />

      <Section tone="deep">
        <Reveal className="mx-auto max-w-5xl">
          <WebsiteCheck initialUrl={initialUrl} />
        </Reveal>
      </Section>

      <Section>
        <SectionHeading eyebrow="Reading the results" title="What the scores mean." />
        <ul className="mt-14 grid gap-px border border-line bg-line lg:grid-cols-3">
          {explainers.map((item, index) => (
            <li key={item.title} className="bg-ink">
              <Reveal delay={index * 100} className="h-full p-8 sm:p-10">
                <h3 className="font-display text-xl font-medium text-bone">{item.title}</h3>
                <p className="mt-3 text-[0.9375rem] leading-relaxed text-mist-400">{item.body}</p>
              </Reveal>
            </li>
          ))}
        </ul>
      </Section>

      <FinalCta
        title="Rather I looked at it myself?"
        lead="Send me the address and I'll tell you honestly what's working, what isn't and what it would cost to fix — or whether it's worth fixing at all."
      />
    </>
  );
}
