import Image from "next/image";
import Link from "next/link";
import { site } from "@/content/site";
import { Frame } from "@/components/premium/Frame";
import { MeetDepth } from "@/components/premium/MeetDepth";

/**
 * The person behind the site, set like a magazine cover.
 *
 * "YOU DEAL" sits behind Tom, "WITH ME." in front of him, so he stands
 * between the two lines of type rather than in a box beside them. As you
 * scroll past, the back line drifts one way, the front line the other, and
 * Tom rises a little between them (MeetDepth): three planes, moving at
 * three speeds.
 *
 * The photograph is a real one of Tom, cut out of a picture taken at a
 * wedding with only Tom in it (scripts/portrait-cutout.mjs). It fades out
 * above the knee into the page, so there is no hard bottom edge.
 *
 * The big words are decoration for sighted visitors; the heading a screen
 * reader hears is the same sentence, said once.
 */
export function MeetTom() {
  const poster = "font-poster leading-[0.82] tracking-[-0.01em] whitespace-nowrap uppercase";

  return (
    <section id="meet" className="relative overflow-hidden py-20 sm:py-24 lg:py-28">
      <MeetDepth />
      <h2 className="sr-only">You deal with me: Tom Robinson, who builds, hosts and looks after every site.</h2>

      <Frame>
        {/* The stage: as tall as Tom; the words are placed against it. */}
        <div className="relative mx-auto aspect-[403/1008] w-[min(64vw,19rem)] sm:w-[min(52vw,20rem)] lg:w-[20rem] xl:w-[21rem]">
          {/* A soft light behind him, so the cut-out sits in the page rather
              than on it. */}
          <div
            aria-hidden="true"
            className="absolute top-[4%] left-1/2 h-[70%] w-[150%] -translate-x-1/2 bg-[radial-gradient(closest-side,rgba(45,212,191,0.16),rgba(45,212,191,0.05)_55%,transparent)]"
          />

          {/* Back plane: behind his head and shoulders. */}
          <p
            aria-hidden="true"
            data-meet="back"
            className={`${poster} absolute top-[16%] left-1/2 -translate-x-1/2 text-[22vw] text-bone/90 sm:text-[8rem] lg:text-[10rem] xl:text-[11.5rem]`}
          >
            You deal
          </p>

          {/* Tom. */}
          <div data-meet="tom" className="absolute inset-0 [mask-image:linear-gradient(to_bottom,#000_72%,transparent_97%)]">
            <Image
              src="/images/tom-portrait.png"
              alt="Tom Robinson, who builds, hosts and looks after every Sandpaper Sites website"
              fill
              sizes="(min-width: 1024px) 21rem, 64vw"
              quality={90}
              className="object-contain object-top"
            />
          </div>

          {/* Front plane: across him, low down. */}
          <p
            aria-hidden="true"
            data-meet="front"
            className={`${poster} absolute bottom-[14%] left-1/2 -translate-x-1/2 text-[22vw] text-accent sm:text-[8rem] lg:text-[10rem] xl:text-[11.5rem]`}
          >
            With me.
          </p>
        </div>

        {/* The plain words, under the picture on a phone and at its foot on
            a desktop. */}
        <div className="relative mt-10 grid gap-8 sm:grid-cols-2 lg:-mt-24 lg:items-end">
          <div className="max-w-sm">
            <p className="font-display text-xl font-bold text-bone">Tom Robinson</p>
            <p className="mt-2 text-base leading-relaxed text-mist-300">
              The person who builds your site, hosts it and answers the phone.
              No account manager, no ticket queue, no one in between.
            </p>
            <Link
              href="/about"
              className="mt-5 inline-flex min-h-11 items-center gap-2 font-mono text-[10px] tracking-[0.2em] text-accent uppercase transition-colors hover:text-bone"
            >
              More about me <span aria-hidden="true">→</span>
            </Link>
          </div>
          <div className="sm:flex sm:flex-col sm:items-end">
            <p className="font-mono text-[10px] tracking-[0.22em] text-bone-dim uppercase">Ring me directly</p>
            <a
              href={`tel:${site.phone}`}
              className="mt-2 inline-flex min-h-11 items-center font-display text-2xl font-medium tracking-[-0.01em] text-bone transition-colors hover:text-accent sm:text-3xl"
            >
              {site.phoneDisplay}
            </a>
          </div>
        </div>
      </Frame>
    </section>
  );
}
