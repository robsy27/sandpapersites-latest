import Image from "next/image";
import { cn } from "@/lib/cn";

/**
 * A phone, with a real screenshot in it.
 *
 * Drawn in CSS rather than composited onto a photograph of a phone. The
 * photographs of phones this replaces were AI-generated with blank
 * screens, and the usual fix — warping a screenshot onto them — looks worse
 * than the blank glass it covers. A flat frame in the brand's own colours
 * with a genuine capture inside is honest, sharp at any size, and cheap.
 *
 * There is deliberately no camera notch drawn over the top: a browser
 * screenshot has no status bar, so the page's own header starts at the very
 * top and a notch would sit on top of the client's logo.
 *
 * Give it a screenshot taken at a true phone width. One taken in a window
 * narrower than the browser's minimum gets sliced, with words cut off at
 * the edge, and in a frame that is impossible to miss.
 */
export function PhoneFrame({
  src,
  alt,
  caption,
  className,
}: {
  src: string;
  alt: string;
  caption?: string;
  className?: string;
}) {
  return (
    <figure className={cn("mx-auto flex w-fit flex-col items-center gap-5", className)}>
      <div className="relative w-[15.5rem] sm:w-[17rem]">
        {/* A soft accent glow behind it, so the phone lifts off the section
            rather than sitting flat on it. */}
        <div
          aria-hidden="true"
          className="absolute -inset-10 rounded-full bg-accent/15 blur-3xl"
        />

        <div className="relative rounded-[2.5rem] border border-navy-600 bg-navy-950 p-2.5 shadow-2xl shadow-black/60">
          <div className="relative aspect-[390/844] overflow-hidden rounded-[2rem] bg-white">
            <Image
              src={src}
              alt={alt}
              fill
              sizes="280px"
              quality={90}
              className="object-cover object-top"
            />
          </div>
        </div>
      </div>

      {caption && (
        <figcaption className="font-display text-xs font-semibold tracking-[0.14em] text-mist-400 uppercase">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
