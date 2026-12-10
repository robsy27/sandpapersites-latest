import Image from "next/image";
import { HERO_SIZES } from "@/lib/page-images";
import { booking, googleRating, site } from "@/content/site";
import { Icon } from "@/components/ui/Icon";
import { plans } from "@/content/pricing";
import { ButtonLink } from "@/components/ui/Button";
import { SplitLines } from "@/components/premium/SplitLines";
import { SandGrain } from "@/components/premium/SandGrain";
import { HeroDepth } from "@/components/premium/HeroDepth";
import { LiveScreen } from "@/components/premium/LiveScreen";
import { Ticker } from "@/components/premium/Ticker";

/**
 * The first screen.
 *
 * Words on the left; on the right, a real photograph of Whitchurch graded
 * into the brand's navy, with two live client sites floating over it. The
 * photograph starts covered in grain and is sanded smooth as the page
 * opens — the business's name, acted out — and on a desktop the pointer
 * keeps sanding it.
 *
 * On a phone the photograph comes first and the words follow, so the
 * screen opens on a picture rather than a wall of type.
 */
/* Where each client site floats over the photograph: the back one first, so
   the front one paints over it. The screenshots are real captures of the
   live home pages (see content/portfolio.ts), each playing a recording of
   the real site.

   Both cards are the same size, and both keep clear of the town clock,
   which sits just right of the middle of the photograph (48 to 57% across
   it): on a desktop they stack down the left of it, and on a phone they
   sit either side of its post. */
const cardSize = "absolute w-[38%] sm:w-[36%] lg:w-[42%] lg:max-w-[30rem]";
const heroSites: {
  slug: string;
  name: string;
  domain: string;
  label: string;
  src: string;
  sizes: string;
  parallax: string;
  delay: string;
  place: string;
  video?: string;
}[] = [
  {
    slug: "flushplates",
    name: "FlushPlates.com",
    domain: "flushplates.com",
    label: "FlushPlates.com",
    src: "/images/hero-screen-flushplates.jpg",
    sizes: "(min-width: 1024px) 30rem, 40vw",
    parallax: "3",
    delay: "700ms",
    video: "flushplates-scroll",
    place: `${cardSize} bottom-10 left-[3%] sm:bottom-14 sm:left-[4%] lg:top-[15%] lg:bottom-auto lg:left-0`,
  },
  {
    slug: "dans-cafe",
    name: "Dan's Cafe",
    domain: "danscafe.co.uk",
    label: "Dan\u2019s Cafe",
    src: "/images/hero-screen-danscafe.jpg",
    sizes: "(min-width: 1024px) 30rem, 40vw",
    parallax: "6",
    delay: "820ms",
    video: "danscafe-scroll",
    place: `${cardSize} -bottom-4 right-[3%] sm:bottom-6 sm:right-[4%] lg:right-auto lg:bottom-[11%] lg:-left-[6%]`,
  },
];

export function Hero() {
  const starter = plans[0];
  return (
    <section id="top" className="relative -mt-header flex min-h-[100svh] flex-col overflow-hidden">
      <div className="relative grid flex-1 lg:grid-cols-12">
        {/* Photograph */}
        <div data-cursor="sand" className="relative order-1 h-[52svh] min-h-[20rem] lg:order-2 lg:col-span-6 lg:col-start-7 lg:h-auto lg:min-h-0">
          <div className="absolute inset-x-0 top-header bottom-0 overflow-hidden lg:[clip-path:polygon(14%_0,100%_0,100%_100%,0_100%)]">
            {/* The photograph in two planes: sky behind, town in front, cut
                along the rooflines (scripts/hero-layers.mjs). Both boxes are
                the same size and a little larger than the frame, so the
                planes can move apart without showing an edge. HeroDepth
                moves them. */}
            <div data-depth="sky" className="absolute -inset-x-[3%] -inset-y-[5%] will-change-transform motion:[transform:translate3d(0,-14px,0)_scale(1.05)]" aria-hidden="true">
              <Image
                src="/images/graded/hero-sky.jpg"
                alt=""
                fill
                /* Small (about 12KB), and on screen from the start: load it
                   with the page rather than lazily, so the sky is never
                   briefly empty behind the roofs. */
                loading="eager"
                sizes={HERO_SIZES}
                quality={80}
                className="object-cover object-[50%_0%] lg:object-[50%_35%]"
              />
            </div>
            <div data-depth="town" className="absolute -inset-x-[3%] -inset-y-[5%] will-change-transform motion:[transform:translate3d(0,36px,0)_scale(1.035)]">
              <Image
                src="/images/graded/hero-town.png"
                alt="The town clock in the square at Whitchurch, Shropshire, among red-brick shopfronts"
                fill
                preload
                fetchPriority="high"
                /* See lib/page-images.ts for why 66vw on a phone. */
                sizes={HERO_SIZES}
                quality={90}
                className="object-cover object-[50%_0%] lg:object-[50%_35%]"
              />
            </div>
            <HeroDepth />
            <SandGrain />
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink via-ink/10 to-ink/40 lg:bg-gradient-to-r lg:from-ink/60 lg:via-transparent lg:to-transparent" />
          </div>

          {/* Place label, top right of the picture. */}
          <div className="pointer-events-none absolute top-[calc(var(--spacing-header)+1.25rem)] right-5 bg-ink/55 px-3 py-2 text-right font-mono text-[10px] tracking-[0.22em] text-bone uppercase backdrop-blur-sm sm:right-8 lg:right-12">
            <span className="block">Whitchurch, Shropshire</span>
            <span className="mt-1 block text-bone-dim">52.97° N · 2.68° W</span>
          </div>

          {/* The real client sites, live, floating over the town. The newer
              one sits behind and higher, drifting more slowly as you
              scroll, so the pair reads as depth rather than clutter. Dan's
              stays in front: it is the one most people here will
              recognise. */}
          {heroSites.map((card) => (
            <div key={card.slug} data-parallax={card.parallax} className={card.place}>
              <div className="rise" style={{ "--d": card.delay } as React.CSSProperties}>
                <figure className="border border-line-strong bg-ink/70 p-1.5 shadow-[0_40px_80px_-20px_rgba(0,0,0,0.85)] backdrop-blur-md">
                  <div className="flex items-center gap-1.5 px-2 pb-1.5" aria-hidden="true">
                    {/* The window dots give way on a phone, so the whole
                        address fits. */}
                    <span className="hidden size-1.5 rounded-full bg-bone-dim/50 sm:block" />
                    <span className="hidden size-1.5 rounded-full bg-bone-dim/50 sm:block" />
                    <span className="hidden size-1.5 rounded-full bg-bone-dim/50 sm:block" />
                    <span className="truncate sm:ml-2 font-mono text-[9px] tracking-[0.06em] text-bone-dim sm:tracking-[0.14em]">{card.domain}</span>
                  </div>
                  <div className="relative aspect-[2560/1682] overflow-hidden">
                    {(() => {
                      const shot = (
                        <Image
                          src={card.src}
                          alt={`The home page of the ${card.name} website, built by Sandpaper Sites`}
                          fill
                          sizes={card.sizes}
                          quality={90}
                          className="object-cover object-top"
                        />
                      );
                      /* The real site, scrolling (a recording over the
                         screenshot), where there is one. */
                      return card.video ? <LiveScreen name={card.video}>{shot}</LiveScreen> : shot;
                    })()}
                  </div>
                  <figcaption className="flex items-center justify-between gap-3 px-2 pt-2 font-mono text-[9px] tracking-[0.2em] text-bone-dim uppercase">
                    {/* The full wording only where the card is wide enough
                        for it on one line; on a phone the name is left to
                        the address bar above. */}
                    <span className="hidden min-[1400px]:inline">Client site · live</span>
                    <span className="min-[1400px]:hidden">Live</span>
                    <span className="hidden truncate text-accent sm:inline">{card.label}</span>
                  </figcaption>
                </figure>
              </div>
            </div>
          ))}

          <p className="pointer-events-none absolute right-12 bottom-6 hidden font-mono text-[10px] tracking-[0.22em] text-bone-dim uppercase full:lg:block">
            Run the cursor over the photo
          </p>
        </div>

        {/* Words */}
        <div className="relative order-2 flex flex-col justify-center px-5 pt-8 pb-12 sm:px-8 lg:order-1 lg:col-span-6 lg:col-start-1 lg:row-start-1 lg:pt-[calc(var(--spacing-header)+2rem)] lg:pr-6 lg:pb-14 lg:pl-12 xl:pl-[max(3rem,calc((100vw-96rem)/2+3rem))]">
          <div className="rise">
            <p className="flex items-center gap-4 font-mono text-[10px] tracking-[0.24em] text-bone-dim uppercase">
              <span aria-hidden="true" className="h-px w-10 bg-accent" />
              Websites for local business
            </p>
          </div>

          <div className="mt-7">
            <SplitLines
              as="h1"
              auto
              delay={60}
              className="font-display text-[2.55rem] leading-[0.98] tracking-[-0.035em] sm:text-6xl lg:text-[3.5rem] xl:text-[4.15rem] 2xl:text-[4.9rem]"
              lines={[
                { text: "The website your", className: "font-light text-bone" },
                { text: "business deserves,", className: "font-bold text-bone" },
                { text: "without the agency", className: "font-light text-bone-dim" },
                { text: "price tag.", className: "font-bold text-accent" },
              ]}
            />
          </div>

          <div className="rise" style={{ "--d": "420ms" } as React.CSSProperties}>
            <p className="mt-7 max-w-[34rem] text-base leading-relaxed text-mist-300 xl:text-[1.0625rem]">
              Affordable websites for small businesses in Shropshire, Cheshire
              and anywhere in the UK — custom-built, properly hosted and kept up
              to date for you. One clear build fee, one small monthly cost, and a
              real person who answers the phone when something needs changing.
            </p>
          </div>

          <div className="rise" style={{ "--d": "520ms" } as React.CSSProperties}>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="/contact" size="lg" icon="arrowRight">
                Get in touch
              </ButtonLink>
              <ButtonLink
                href={booking.href}
                external={booking.external}
                variant="secondary"
                size="lg"
                icon="calendar"
              >
                {booking.label}
              </ButtonLink>
            </div>
            {site.social.google && (
              <a
                href={site.social.google}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex min-h-11 items-center gap-3 font-mono text-[10px] tracking-[0.2em] text-bone-dim uppercase transition-colors hover:text-accent"
              >
                <span className="flex text-accent" aria-hidden="true">
                  {Array.from({ length: 5 }, (_, i) => (
                    <Icon key={i} name="star" className="size-3.5" />
                  ))}
                </span>
                Rated {googleRating.score} on Google · {googleRating.count} reviews
              </a>
            )}
          </div>
        </div>
      </div>

      <Ticker
        items={[
          "Live in 2–3 weeks",
          `From ${starter.initialFee} + ${starter.monthlyFee}/mo`,
          "Edits quoted, never guessed",
          "No contract",
          "Your domain stays yours",
          "One person, start to finish",
        ]}
      />
    </section>
  );
}
