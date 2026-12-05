import type { Line } from "@/components/premium/SplitLines";

/**
 * Turns a plain heading into the redesign's two-weight treatment: one part
 * bold, one part light, split at the heading's own natural break.
 *
 *   "Everything a small business site needs. Nothing it doesn't."
 *        → bold sentence, then light sentence
 *   "Build, host, edit — the whole thing, handled."
 *        → light before the dash, bold after it
 *   "Website design in Whitchurch, by someone who lives here."
 *        → bold up to the last comma, light after it
 *
 * Anything with no natural break stays one bold line. The words are never
 * changed, only where the weight falls.
 */
export function splitTitle(title: string): Line[] {
  const bold = "font-bold text-bone";
  const light = "font-light text-bone-dim";

  const sentence = title.match(/^(.+?[.?!])\s+(.+)$/);
  if (sentence) return [{ text: sentence[1], className: bold }, { text: sentence[2], className: light }];

  const dash = title.indexOf(" — ");
  if (dash > 0) {
    return [
      { text: title.slice(0, dash + 2), className: "font-light text-bone" },
      { text: title.slice(dash + 3), className: bold },
    ];
  }

  const comma = title.lastIndexOf(", ");
  if (comma > 8 && title.length - comma > 10) {
    return [
      { text: title.slice(0, comma + 1), className: bold },
      { text: title.slice(comma + 2), className: light },
    ];
  }

  return [{ text: title, className: bold }];
}
