import type { Metadata } from "next";
import { Hero } from "@/components/sections/Hero";
import { ServicesOverview } from "@/components/sections/ServicesOverview";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { PriceLine } from "@/components/sections/PriceLine";
import { WorkShowcase } from "@/components/sections/WorkShowcase";
import { HighStreet } from "@/components/sections/HighStreet";
import { CheckTeaser } from "@/components/sections/CheckTeaser";
import { Testimonials } from "@/components/sections/Testimonials";
import { FinalCta } from "@/components/sections/FinalCta";
import { CurveDivider } from "@/components/premium/CurveDivider";
import { plans } from "@/content/pricing";

/**
 * The brand name is written out in full here on purpose: without it the
 * home page would be the one page that never named the business in its
 * title.
 *
 * `absolute` is what stops the root layout's "%s | Sandpaper Sites"
 * template appending the brand a second time. It was not needed while this
 * file was app/page.tsx, because a template skips the page sharing its own
 * segment — but the page now sits in the (site) route group, which makes it
 * a child segment, and the template started applying. Hence
 * "Sandpaper Sites | Websites for Shropshire & Cheshire | Sandpaper Sites".
 */
export const metadata: Metadata = {
  /* Kept near 60 characters: Google truncates beyond that, and at 83 the
     counties — the part doing the local-search work — were being cut off. */
  title: {
    absolute: "Sandpaper Sites | Websites for Shropshire & Cheshire",
  },
  /* Under 155 characters, or Google cuts it off. Prices from pricing.ts. */
  description: `Affordable custom websites for small businesses in Shropshire and Cheshire, built and looked after by one person. Builds from ${plans[0].initialFee}, hosting ${plans[0].monthlyFee} a month.`,
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <ServicesOverview />
      <CurveDivider />
      <WorkShowcase />
      <WhyChooseUs />
      <HighStreet />
      <CheckTeaser />
      <CurveDivider flip />
      <PriceLine />
      <Testimonials />
      <FinalCta />
    </>
  );
}
