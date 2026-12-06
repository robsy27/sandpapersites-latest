import Image from "next/image";
import { HEADER_SIZES } from "@/lib/page-images";
import { VideoBackdrop } from "@/components/chrome/VideoBackdrop";
import { Frame } from "@/components/premium/Frame";
import { SplitLines } from "@/components/premium/SplitLines";
import { SandGrain } from "@/components/premium/SandGrain";
import Link from "next/link";
import { splitTitle } from "@/lib/splitTitle";
import { BreadcrumbSchema } from "@/components/layout/StructuredData";

/**
 * The top of every inner page, built like the home page's hero so the site
 * reads as one piece.
 *
 * With `image`: the photograph sits in an angled panel on the right on wide
 * screens (above the words on a phone), covered in grain that is sanded off
 * as the page opens. With `video`: the clip fills the background under a
 * heavy scrim, desktop only, as before. With neither, the Shrewsbury clip
 * is the default, since Shropshire is the home county.
 *
 * The headline animates from CSS alone, so it never waits for scripts.
 */
export function PageHeader({
  eyebrow,
  title,
  lead,
  video,
  image,
  imageAlt = "",
  path,
}: {
  eyebrow: string;
  title: string;
  lead: string;
  video?: string;
  image?: string;
  imageAlt?: string;
  /** This page's address, e.g. "/services". With it, the label at the top
      becomes a real breadcrumb (Home / this page) and the same trail is
      published as structured data for search results. */
  path?: string;
}) {
  const clip = video ?? (image ? undefined : "/video/shrewsbury.mp4");

  return (
    <section className="relative -mt-header flex min-h-[78svh] flex-col overflow-hidden lg:min-h-[86svh]">
      {clip && (
        <div className="absolute inset-0">
          <VideoBackdrop src={clip} strength={0.42} />
          <div aria-hidden="true" className="bg-grain absolute inset-0 opacity-[0.07] mix-blend-soft-light" />
        </div>
      )}

      {image && (
        <div data-cursor="sand" className="relative h-[38svh] min-h-[15rem] lg:absolute lg:inset-y-0 lg:right-0 lg:h-auto lg:w-[46%]">
          <div className="absolute inset-0 overflow-hidden lg:[clip-path:polygon(16%_0,100%_0,100%_100%,0_100%)]">
            <Image
              src={image}
              alt={imageAlt}
              fill
              preload
              fetchPriority="high"
              sizes={HEADER_SIZES}
              quality={90}
              className="object-cover"
            />
            <SandGrain />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink via-ink/10 to-ink/50 lg:bg-gradient-to-r lg:from-ink/70 lg:via-transparent lg:to-ink/20"
            />
          </div>
          <p className="pointer-events-none absolute top-[calc(var(--spacing-header)+1.5rem)] right-5 text-right font-mono text-[10px] tracking-[0.22em] text-bone uppercase sm:right-8 lg:right-12">
            Whitchurch, Shropshire
            <span className="mt-1 block text-bone-dim">52.97° N · 2.68° W</span>
          </p>
        </div>
      )}

      <Frame className="relative flex flex-1 flex-col justify-end pt-10 pb-14 lg:pt-[calc(var(--spacing-header)+4rem)] lg:pb-20">
        <div className={image ? "lg:max-w-[52%]" : "max-w-5xl"}>
          {path && <BreadcrumbSchema trail={[{ name: eyebrow, path }]} />}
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
              <li aria-current="page">{eyebrow}</li>
            </ol>
          </nav>
          <SplitLines
            as="h1"
            auto
            delay={80}
            className="mt-5 font-display text-[2.5rem] leading-[1] tracking-[-0.04em] sm:text-6xl lg:text-[4.2rem] xl:text-[4.8rem]"
            lines={splitTitle(title)}
          />
          <p
            className="rise mt-8 max-w-[36rem] text-base leading-relaxed text-mist-300 sm:text-lg"
            style={{ "--d": "380ms" } as React.CSSProperties}
          >
            {lead}
          </p>
        </div>

        <div
          className="rise mt-14 flex items-center gap-4 font-mono text-[10px] tracking-[0.24em] text-bone-dim uppercase"
          style={{ "--d": "600ms" } as React.CSSProperties}
          aria-hidden="true"
        >
          <span className="relative block h-10 w-px overflow-hidden bg-line">
            <span className="scroll-cue absolute inset-x-0 top-0 h-1/2 bg-accent" />
          </span>
          Scroll
        </div>
      </Frame>
    </section>
  );
}
