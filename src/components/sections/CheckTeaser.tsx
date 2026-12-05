import { Reveal } from "@/components/ui/Reveal";
import { Icon } from "@/components/ui/Icon";
import { Frame, Eyebrow } from "@/components/premium/Frame";
import { SplitLines } from "@/components/premium/SplitLines";

/**
 * The free website check, offered on the home page. A plain form that goes
 * to /website-check?url=…, where the check starts by itself, so it works
 * even before the page's scripts have loaded.
 */
export function CheckTeaser() {
  return (
    <section id="check" className="relative overflow-hidden border-y border-line py-24 sm:py-28 lg:py-32">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_50%_70%_at_85%_50%,rgba(45,212,191,0.08),transparent_70%)]" />
      <Frame className="relative">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-6">
            <Eyebrow>Free website check</Eyebrow>
            <SplitLines
              className="mt-7 font-display text-4xl leading-[1.02] tracking-[-0.035em] sm:text-5xl lg:text-[3.6rem]"
              lines={[
                { text: "Is your website", className: "font-light text-bone" },
                { text: "costing you customers?", className: "font-bold text-bone" },
              ]}
            />
            <p className="mt-7 max-w-measure text-base leading-relaxed text-mist-300 sm:text-lg">
              Type in your address and Google&rsquo;s own test loads it as a phone would, then scores
              how fast, findable and usable it is. About thirty seconds, free, nothing stored.
            </p>
          </Reveal>
          <Reveal delay={140} className="lg:col-span-6">
            <form action="/website-check" method="get" className="flex flex-col gap-3 sm:flex-row">
              <label htmlFor="teaser-url" className="sr-only">
                Your website address
              </label>
              <input
                id="teaser-url"
                name="url"
                type="text"
                inputMode="url"
                autoComplete="url"
                spellCheck={false}
                placeholder="yourbusiness.co.uk"
                className="min-h-16 flex-1 border border-line-strong bg-ink-2/80 px-5 font-mono text-lg text-bone placeholder:text-bone-dim/40 focus:border-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              />
              <button
                type="submit"
                data-magnetic
                className="inline-flex min-h-16 cursor-pointer items-center justify-center gap-3 bg-accent px-8 font-mono text-xs tracking-[0.16em] text-ink uppercase transition-colors hover:bg-bone"
              >
                Check my site <Icon name="arrowRight" className="size-4" />
              </button>
            </form>
          </Reveal>
        </div>
      </Frame>
    </section>
  );
}
