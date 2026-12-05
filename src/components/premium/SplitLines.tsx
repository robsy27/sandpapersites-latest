import { cn } from "@/lib/cn";

export type Line = {
  text: string;
  /** Per-line styling: weight, colour. The split-weight headlines put a
      light line beside a bold one, so this is where that is set. */
  className?: string;
};

/**
 * A headline whose words rise into place, line by line.
 *
 * Every word is wrapped in a clipping span; the CSS in globals.css moves it
 * up when the nearest Reveal parent turns visible. Place it inside a Reveal
 * (or pass `inView` from a parent that manages its own trigger).
 *
 * The text stays real text in the server HTML, so the heading reads the
 * same to search engines and screen readers as a plain one would. The
 * aria-label carries the whole sentence so assistive tech does not read it
 * word by word.
 */
export function SplitLines({
  lines,
  as: Tag = "h2",
  className,
  delay = 0,
  auto = false,
}: {
  lines: Line[];
  as?: "h1" | "h2" | "h3" | "p";
  className?: string;
  /** Milliseconds before the first word moves. */
  delay?: number;
  /** Play on page load from CSS alone, without waiting for a Reveal. Use
      for anything in the first screen. */
  auto?: boolean;
}) {
  let index = 0;
  const label = lines.map((l) => l.text).join(" ");

  return (
    <Tag className={cn(auto && "split-auto", className)} aria-label={label}>
      {lines.map((line, lineIndex) => (
        <span
          key={lineIndex}
          aria-hidden="true"
          className={cn(
            "block",
            line.className,
            /* Bold halves arrive light and thicken: see .weight-in. */
            line.className?.includes("font-bold") && "weight-in",
          )}
        >
          {line.text.split(" ").map((word, wordIndex, words) => {
            const i = index++;
            return (
              <span key={wordIndex}>
                <span
                  className="split-word"
                  style={
                    {
                      "--i": i,
                      "--d": `${delay}ms`,
                    } as React.CSSProperties
                  }
                >
                  <span>{word}</span>
                </span>
                {wordIndex < words.length - 1 ? " " : null}
              </span>
            );
          })}
          {/* A real space at the end of each line, so the heading's text
              reads as words to a search engine or anything copying it, not
              "yourbusiness" where one line meets the next. */}
          {lineIndex < lines.length - 1 ? " " : null}
        </span>
      ))}
    </Tag>
  );
}
