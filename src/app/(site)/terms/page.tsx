import type { Metadata } from "next";
import Link from "next/link";
import { terms, termsUpdated } from "@/content/terms";
import { DEPOSIT_PERCENT } from "@/content/pricing";
import { BreadcrumbSchema } from "@/components/layout/StructuredData";
import { Frame } from "@/components/premium/Frame";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description:
    "The terms for website design, build, hosting and edits from Sandpaper Sites, including how the build fee is paid, cancellations, ownership and hosting.",
  alternates: { canonical: "/terms" },
};

const anchor = (text: string) =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

/**
 * The terms, in the redesign's look: a plain heading, a summary of how
 * paying works at the top (the part people come here for), then every
 * section numbered, with a contents list beside it on wide screens.
 */
export default function TermsPage() {
  return (
    <>
      <BreadcrumbSchema trail={[{ name: "Terms & Conditions", path: "/terms" }]} />
      <section className="relative pt-16 pb-12 sm:pt-20 lg:pt-28">
        <Frame>
          <nav aria-label="Breadcrumb" className="rise">
            <ol className="flex items-center gap-4 font-mono text-[10px] tracking-[0.24em] text-bone-dim uppercase">
              <li aria-hidden="true" className="h-px w-10 bg-accent" />
              <li>
                <Link href="/" className="inline-flex min-h-11 items-center transition-colors hover:text-accent">
                  Home
                </Link>
              </li>
              <li aria-hidden="true" className="text-accent">
                /
              </li>
              <li aria-current="page">Terms</li>
            </ol>
          </nav>
          <h1 className="rise mt-6 font-display text-5xl leading-[1] font-bold tracking-[-0.04em] text-bone sm:text-6xl lg:text-7xl">
            Terms &amp; conditions
          </h1>
          <p className="rise mt-6 font-mono text-[10px] tracking-[0.22em] text-bone-dim uppercase" style={{ "--d": "200ms" } as React.CSSProperties}>
            Last updated {termsUpdated}
          </p>

          {/* The short version of how paying works. */}
          <div className="rise mt-12 grid gap-px border border-line bg-line sm:grid-cols-2" style={{ "--d": "300ms" } as React.CSSProperties}>
            <div className="bg-ink-2 p-7">
              <p className="font-mono text-[10px] tracking-[0.22em] text-accent uppercase">Bought on the website</p>
              <p className="mt-3 font-display text-2xl text-bone">Paid in full at checkout</p>
              <p className="mt-2 text-sm leading-relaxed text-mist-400">
                Buy a package here and the build fee is paid in full through Stripe, with your first month&rsquo;s hosting. Work is booked in once it has gone through.
              </p>
            </div>
            <div className="bg-ink-2 p-7">
              <p className="font-mono text-[10px] tracking-[0.22em] text-accent uppercase">Agreed with me directly</p>
              <p className="mt-3 font-display text-2xl text-bone">
                {DEPOSIT_PERCENT}% to start, {100 - DEPOSIT_PERCENT}% at launch
              </p>
              <p className="mt-2 text-sm leading-relaxed text-mist-400">
                A deposit when you confirm you want to go ahead, and the rest when your site is live on the internet.
              </p>
            </div>
          </div>
        </Frame>
      </section>

      <section className="relative pb-24 lg:pb-32">
        <Frame>
          <div className="grid gap-14 border-t border-line pt-14 lg:grid-cols-12">
            <aside className="hidden lg:col-span-3 lg:block">
              <nav aria-label="Sections" className="sticky top-[calc(var(--spacing-header)+2rem)]">
                <p className="font-mono text-[10px] tracking-[0.22em] text-accent uppercase">Sections</p>
                <ol className="mt-4 space-y-0.5">
                  {terms.map((section, index) => (
                    <li key={section.title}>
                      <a
                        href={`#${anchor(section.title)}`}
                        className="inline-flex min-h-8 items-center gap-3 text-sm text-mist-400 transition-colors hover:text-accent"
                      >
                        <span className="font-mono text-[10px] text-bone-dim tabular-nums">{String(index + 1).padStart(2, "0")}</span>
                        {section.title}
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>
            </aside>

            <div className="max-w-[46rem] lg:col-span-8 lg:col-start-5">
              {terms.map((section, index) => (
                <Reveal key={section.title} className="mb-12">
                  <h2
                    id={anchor(section.title)}
                    className="flex scroll-mt-[calc(var(--spacing-header)+2rem)] items-baseline gap-4 font-display text-2xl font-medium tracking-[-0.015em] text-bone sm:text-[1.7rem]"
                  >
                    <span className="font-mono text-xs text-accent tabular-nums">{String(index + 1).padStart(2, "0")}</span>
                    {section.title}
                  </h2>
                  {section.body?.map((paragraph) => (
                    <p key={paragraph.slice(0, 40)} className="mt-4 text-[1rem] leading-[1.75] text-mist-300">
                      {paragraph}
                    </p>
                  ))}
                  {section.list && (
                    <ul className="mt-4 space-y-3 border-l border-line pl-6">
                      {section.list.map((item) => (
                        <li key={item.slice(0, 40)} className="relative text-[1rem] leading-[1.7] text-mist-300">
                          <span aria-hidden="true" className="absolute top-[0.7em] -left-[1.65rem] size-1.5 bg-accent" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  )}
                </Reveal>
              ))}
              <p className="border-t border-line pt-8 text-sm text-mist-400">
                See also the{" "}
                <a href="/privacy.html" className="text-accent underline underline-offset-4 hover:text-bone">
                  privacy policy
                </a>{" "}
                and{" "}
                <Link href="/getting-started" className="text-accent underline underline-offset-4 hover:text-bone">
                  what I&rsquo;ll need from you
                </Link>
                .
              </p>
            </div>
          </div>
        </Frame>
      </section>
    </>
  );
}
