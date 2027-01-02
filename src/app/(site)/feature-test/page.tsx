import type { Metadata } from "next";
import { Frame, Eyebrow } from "@/components/premium/Frame";
import { FeatureBench } from "./FeatureBench";

/**
 * A private page for trying a Sandpaper feature on a real website, the way
 * a client would. It is not in the menu or the sitemap, and search engines
 * are asked to leave it alone.
 */
export const metadata: Metadata = {
  title: "Feature test",
  robots: { index: false, follow: false },
};

export default function FeatureTestPage() {
  return (
    <section className="relative pt-16 pb-24 sm:pt-20 lg:pt-28">
      <Frame>
        <Eyebrow>Private test page</Eyebrow>
        <h1 className="mt-6 font-display text-4xl leading-[1] font-bold tracking-[-0.04em] text-bone sm:text-5xl">
          Feature test
        </h1>
        <p className="mt-6 max-w-2xl text-bone-dim">
          Paste the code from &ldquo;Add it to your website&rdquo; below. The feature then shows here exactly as it
          would on a client&rsquo;s website. This page is not linked from anywhere.
        </p>
        <FeatureBench />
      </Frame>
    </section>
  );
}
