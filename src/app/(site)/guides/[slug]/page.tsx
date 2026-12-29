import type { Metadata } from "next";
import Link from "next/link";
import { TextLink } from "@/components/ui/TextLink";
import { notFound } from "next/navigation";
import { getGuide, guides, readingMinutes } from "@/content/guides";
import { site } from "@/content/site";
import { ArticleSchema } from "@/components/layout/StructuredData";
import { PageHeader } from "@/components/sections/PageHeader";
import { FinalCta } from "@/components/sections/FinalCta";
import { Frame } from "@/components/premium/Frame";
import { Reveal } from "@/components/ui/Reveal";
import { ButtonLink } from "@/components/ui/Button";

export const dynamicParams = false;

export function generateStaticParams() {
  return guides.map((guide) => ({ slug: guide.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) return {};
  return {
    title: guide.metaTitle ?? guide.title,
    description: guide.description,
    alternates: { canonical: `/guides/${guide.slug}` },
    openGraph: { type: "article", title: guide.title, description: guide.description },
  };
}

/* A photograph per guide, in the order they are listed. */
const images = ["/images/graded/church-street.jpg", "/images/graded/clock-portrait.jpg", "/images/graded/tudor-frontage.jpg"];

const anchor = (text: string) =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

const date = (iso: string) =>
  new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });

export default async function GuidePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) notFound();
  const index = guides.indexOf(guide);
  const others = guides.filter((g) => g.slug !== guide.slug);

  return (
    <>
      <ArticleSchema
        title={guide.title}
        description={guide.description}
        path={`/guides/${guide.slug}`}
        published={guide.published}
        updated={guide.updated}
      />
      <PageHeader
        eyebrow="Guides"
        title={guide.title}
        lead={guide.description}
        image={images[index % images.length]}
        path={`/guides/${guide.slug}`}
      />

      <section className="relative py-20 sm:py-24 lg:py-28">
        <Frame>
          <div className="grid gap-14 lg:grid-cols-12">
            {/* Contents, sticky beside the article on wide screens. */}
            <aside className="lg:col-span-3">
              <div className="lg:sticky lg:top-[calc(var(--spacing-header)+2rem)]">
                <p className="font-mono text-[10px] tracking-[0.22em] text-bone-dim uppercase">
                  By{" "}
                  <Link href="/about" className="text-bone-dim underline underline-offset-4 transition-colors hover:text-accent">
                    Tom Robinson
                  </Link>{" "}
                  · {readingMinutes(guide)} min read
                </p>
                <p className="mt-2 font-mono text-[10px] tracking-[0.22em] text-bone-dim uppercase">
                  Updated {date(guide.updated)}
                </p>
                <nav aria-label="In this guide" className="mt-8 hidden border-t border-line pt-6 lg:block">
                  <p className="font-mono text-[10px] tracking-[0.22em] text-accent uppercase">In this guide</p>
                  <ol className="mt-4 space-y-1">
                    {guide.sections.map((section) => (
                      <li key={section.heading}>
                        <a
                          href={`#${anchor(section.heading)}`}
                          className="inline-flex min-h-9 items-center text-sm text-mist-400 transition-colors hover:text-accent"
                        >
                          {section.heading}
                        </a>
                      </li>
                    ))}
                  </ol>
                </nav>
              </div>
            </aside>

            <article className="max-w-[44rem] lg:col-span-8 lg:col-start-5">
              {guide.sections.map((section) => (
                <Reveal key={section.heading} className="mb-14">
                  <h2
                    id={anchor(section.heading)}
                    className="scroll-mt-[calc(var(--spacing-header)+2rem)] font-display text-3xl leading-[1.1] font-medium tracking-[-0.02em] text-bone sm:text-[2.2rem]"
                  >
                    {section.heading}
                  </h2>
                  {section.body.map((paragraph) => (
                    <p key={paragraph.slice(0, 40)} className="mt-5 text-[1.0625rem] leading-[1.75] text-mist-300">
                      {paragraph}
                    </p>
                  ))}
                  {section.list && (
                    <ul className="mt-6 space-y-3 border-l border-line pl-6">
                      {section.list.map((item) => (
                        <li key={item.slice(0, 40)} className="relative text-[1.0625rem] leading-[1.7] text-mist-300">
                          <span aria-hidden="true" className="absolute top-[0.7em] -left-[1.65rem] size-1.5 bg-accent" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  )}
                </Reveal>
              ))}

              {/* Links on to the pages a reader of any guide is likely to
                  want next, in a sentence rather than a list of buttons. */}
              <Reveal>
                <p className="text-[1.0625rem] leading-[1.75] text-mist-300">
                  If you’d like me to build it, <TextLink href="/services">how the build, hosting and edits work</TextLink>{" "}
                  sets out every fee. I build for <TextLink href="/websites-for/cafes">cafés and restaurants</TextLink>,{" "}
                  <TextLink href="/websites-for/trades">tradespeople</TextLink> and{" "}
                  <TextLink href="/websites-for/salons">salons and barbers</TextLink>, and if you’re still choosing,{" "}
                  <TextLink href="/compare">a builder, an agency or me</TextLink> are compared side by side.
                </p>
              </Reveal>

              <Reveal className="mt-16 border border-accent/40 bg-accent/5 p-8">
                <p className="font-display text-2xl text-bone">How does your own site do?</p>
                <p className="mt-3 text-[0.9375rem] leading-relaxed text-mist-300">
                  The free website check loads it as a phone would and scores it in about thirty seconds.
                </p>
                <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                  <ButtonLink href="/website-check" icon="arrowRight">
                    Check my website
                  </ButtonLink>
                  <ButtonLink href={`mailto:${site.email}`} variant="secondary" icon="mail">
                    Ask me a question
                  </ButtonLink>
                </div>
              </Reveal>

              {others.length > 0 && (
                <div className="mt-16 border-t border-line pt-10">
                  <p className="font-mono text-[10px] tracking-[0.22em] text-bone-dim uppercase">
                    <Link href="/guides" className="inline-flex min-h-9 items-center underline underline-offset-4 transition-colors hover:text-accent">
                      More guides
                    </Link>
                  </p>
                  <ul className="mt-4 divide-y divide-line">
                    {others.map((other) => (
                      <li key={other.slug}>
                        <Link
                          href={`/guides/${other.slug}`}
                          className="group flex min-h-16 items-center justify-between gap-6 py-4 font-display text-xl text-bone transition-colors hover:text-accent"
                        >
                          {other.title}
                          <span aria-hidden="true" className="text-bone-dim transition-transform duration-500 group-hover:rotate-45 group-hover:text-accent">
                            ↗
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </article>
          </div>
        </Frame>
      </section>

      <FinalCta />
    </>
  );
}
