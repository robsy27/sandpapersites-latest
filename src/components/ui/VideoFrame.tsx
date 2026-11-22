import { cn } from "@/lib/cn";
import { LoopVideo } from "./LoopVideo";

/**
 * A portrait clip in a rounded frame, with an accent glow behind it.
 *
 * Made for footage shot upright on a phone. Cropping that to a landscape
 * band throws away most of it and leaves what remains at a fraction of its
 * already modest resolution, so it is shown the way it was filmed, at a
 * width where its pixels hold up.
 */
export function VideoFrame({
  src,
  poster,
  alt,
  caption,
  className,
}: {
  src: string;
  poster: string;
  alt: string;
  caption?: string;
  className?: string;
}) {
  return (
    <figure className={cn("mx-auto w-fit", className)}>
      <div className="relative w-[16.5rem] sm:w-[18.5rem]">
        <div
          aria-hidden="true"
          className="absolute -inset-8 rounded-[2.5rem] bg-accent/10 blur-3xl"
        />
        <div className="relative aspect-[480/848] overflow-hidden rounded-2xl border border-navy-600 bg-navy-800 shadow-2xl shadow-black/50">
          <LoopVideo src={src} poster={poster} alt={alt} sizes="300px" />
          {caption && (
            <>
              <div
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-navy-950/85 to-transparent"
              />
              <figcaption className="absolute inset-x-0 bottom-0 p-4 font-display text-xs font-semibold tracking-[0.14em] text-white uppercase">
                {caption}
              </figcaption>
            </>
          )}
        </div>
      </div>
    </figure>
  );
}
