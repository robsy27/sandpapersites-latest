import Image from "next/image";

/**
 * A still photograph behind a section, under the same scrim as
 * VideoBackdrop so the copy over it reads identically.
 *
 * Unlike the video, it shows at every tier. VideoBackdrop stays off
 * below `full` because a clip is a 2MB download to decorate a phone
 * screen; a single optimised photograph is a fraction of that, and it
 * is what lets a page carry a real picture of its place on a phone as
 * well as on a desktop.
 *
 * Use one or the other on a page. Stacked, the two scrims double up and
 * the section goes nearly black.
 */
export function ImageBackdrop({
  src,
  /** 0–1. Higher shows more of the photograph; above ~0.7 the copy starts to suffer. */
  strength = 0.65,
}: {
  src: string;
  strength?: number;
}) {
  return (
    <div aria-hidden="true" className="absolute inset-0 overflow-hidden">
      {/* Decorative, so no alt text. `eager` because it sits at the top of
          the page, where lazy loading would only delay it. */}
      <Image
        src={src}
        alt=""
        fill
        sizes="100vw"
        loading="eager"
        className="object-cover"
        style={{ opacity: strength }}
      />
      <div className="absolute inset-0 bg-navy-950/55" />
      <div className="absolute inset-0 bg-gradient-to-b from-navy-950 via-navy-950/45 to-navy-950" />
    </div>
  );
}
