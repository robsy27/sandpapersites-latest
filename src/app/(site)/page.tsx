import type { Metadata } from "next";
import { Hero } from "@/components/sections/Hero";
import { ServicesOverview } from "@/components/sections/ServicesOverview";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { PriceLine } from "@/components/sections/PriceLine";
import { WorkShowcase } from "@/components/sections/WorkShowcase";
import { MeetTom } from "@/components/sections/MeetTom";
import { HighStreet } from "@/components/sections/HighStreet";
import { CheckTeaser } from "@/components/sections/CheckTeaser";
import { Testimonials } from "@/components/sections/Testimonials";
import { FinalCta } from "@/components/sections/FinalCta";
import { CurveDivider } from "@/components/premium/CurveDivider";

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
  description:
    "Affordable custom websites for small businesses across Shropshire and Cheshire. Built, hosted and maintained by one person — a one-off build fee from £495, hosting from £25 a month, and edits quoted before any work starts.",
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <ServicesOverview />
      <CurveDivider />
      <WorkShowcase />
      <MeetTom />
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
