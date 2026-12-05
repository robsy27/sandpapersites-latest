import Image from "next/image";
import { cn } from "@/lib/cn";

/**
 * One photograph in a rounded frame, with an accent glow behind it.
 *
 * Meant to sit in a FeatureSplit at roughly half the page width, which is
 * where a phone photograph holds up. Do not stretch it to the full width of
 * the page: that is the shape it was replacing.
 */
export function PhotoFrame({
  src,
  alt,
  caption,
  ratio = "4/3",
  className,
}: {
  src: string;
  alt: string;
  caption?: string;
  /** CSS aspect-ratio, e.g. "4/3". Match the shape the file was cut to. */
  ratio?: string;
  className?: string;
}) {
  return (
    <figure className={cn("relative", className)}>
      <div
        aria-hidden="true"
        className="absolute -inset-6 rounded-[2rem] bg-accent/10 blur-3xl"
      />
      <div
        data-ripple
        className="relative overflow-hidden border border-line-strong bg-ink-2 shadow-2xl shadow-black/50"
        style={{ aspectRatio: ratio }}
      >
        <Image
          src={src}
          alt={alt}
          fill
          sizes="(min-width: 1024px) 560px, 100vw"
          quality={90}
          className="object-cover"
        />
        {caption && (
          <>
            <div
              aria-hidden="true"
              className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-ink/85 to-transparent"
            />
            <figcaption className="absolute inset-x-0 bottom-0 p-4 font-display text-xs font-semibold tracking-[0.14em] text-bone uppercase sm:p-5">
              {caption}
            </figcaption>
          </>
        )}
      </div>
    </figure>
  );
}
