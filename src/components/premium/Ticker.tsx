/**
 * A slow strip of short facts between two hairlines.
 *
 * The track holds the list twice and moves by exactly half its width, so
 * the loop is seamless with no script. Reduced motion stops it at the start
 * (see `.marquee-track` in globals.css).
 */
export function Ticker({ items, duration = 48 }: { items: string[]; duration?: number }) {
  const run = [...items, ...items];
  return (
    <div className="relative overflow-hidden border-y border-line bg-ink/60 py-4 backdrop-blur-sm">
      <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-ink to-transparent" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-ink to-transparent" />
      <ul className="sr-only">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      <div
        aria-hidden="true"
        className="marquee-track flex w-max items-center"
        style={{ animationDuration: `${duration}s` }}
      >
        {run.map((item, index) => (
          <span key={index} className="flex items-center font-mono text-[11px] tracking-[0.24em] whitespace-nowrap text-bone uppercase">
            <span className="px-8">{item}</span>
            <span className="text-accent">/</span>
          </span>
        ))}
      </div>
    </div>
  );
}
