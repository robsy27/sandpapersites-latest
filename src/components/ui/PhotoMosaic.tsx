import Image from "next/image";
import { cn } from "@/lib/cn";
import { Reveal } from "./Reveal";

export type MosaicPhoto = {
  src: string;
  /** What the photograph shows. Written for someone who cannot see it. */
  alt: string;
  /** Short label printed over the foot of the tile. Optional. */
  caption?: string;
};

/**
 * Three photographs: one tall tile beside two landscape ones.
 *
 * It exists because the photographs this site uses are a mix of portrait
 * and landscape, and a row of equal tiles forces every one of them into
 * the same shape — which crops the portrait shots to a slice and wastes
 * the landscape ones. Here the tall tile takes a portrait photograph at
 * close to its own proportions, and the two landscape tiles stack to the
 * same total height beside it.
 *
 * The geometry is the point. On a four-column grid the tall tile spans two
 * columns and two rows. Each landscape tile is two columns wide at 4:3, so
 * the pair stacked is 2 x 3 columns tall (plus the gap) and the tall tile
 * is 2:3. Crop the first photograph to roughly 2:3 and the other two to
 * roughly 4:3 and nothing is cut by the layout itself.
 *
 * Below `md` it stacks to a single column.
 */
export function PhotoMosaic({
  photos,
  className,
}: {
  photos: [MosaicPhoto, MosaicPhoto, MosaicPhoto];
  className?: string;
}) {
  return (
    <div
      className={cn(
        "grid grid-cols-1 gap-4 md:grid-cols-4 md:gap-5",
        className,
      )}
    >
      {photos.map((photo, index) => {
        const tall = index === 0;
        return (
          <Reveal
            as="div"
            key={photo.src}
            delay={index * 80}
            className={cn(
              "md:col-span-2",
              tall ? "md:row-span-2" : "",
            )}
          >
            <figure
              data-ripple
              className={cn(
                "relative h-full overflow-hidden border border-line bg-ink-2",
                /* Single column: fix a shape for each. From md up, the grid
                   rows decide the tall tile's height and only the landscape
                   tiles need an aspect ratio. */
                tall ? "aspect-[4/5] md:aspect-auto" : "aspect-[4/3]",
              )}
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                sizes="(min-width: 768px) 50vw, 100vw"
                quality={90}
                className="object-cover"
              />
              {photo.caption && (
                <>
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-ink/85 to-transparent"
                  />
                  <figcaption className="absolute inset-x-0 bottom-0 p-4 font-display text-xs font-semibold tracking-[0.14em] text-bone uppercase sm:p-5">
                    {photo.caption}
                  </figcaption>
                </>
              )}
            </figure>
          </Reveal>
        );
      })}
    </div>
  );
}
