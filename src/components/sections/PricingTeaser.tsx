import Link from "next/link";
import { plans, depositFor, checkoutTotalFor, DEPOSIT_PERCENT, type Plan } from "@/content/pricing";
import { Reveal } from "@/components/ui/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { Frame } from "@/components/premium/Frame";
import { Odometer } from "@/components/premium/Odometer";
import { cn } from "@/lib/cn";

/**
 * The two packages side by side, as a comparison you read across.
 *
 * Everything comes from content/pricing.ts, the only place prices live.
 * The rows are worked out from each plan's feature list, by the conventions
 * that list already follows: a line starting "Up to" is the page count, a
 * line mentioning edits is the edit turnaround, "Everything in Starter" is
 * not a feature in itself, and anything else is a tick in the plan(s) that
 * list it. Add a feature to a plan there and it appears here.
 */
function Mark({ value, dark }: { value: string | boolean; dark: boolean }) {
return (
  value === true ? (
    <Icon name="check" className={cn("size-4", dark ? "text-accent" : "text-accent-ink")} />
  ) : value === false ? (
    <span className={dark ? "text-bone-dim/50" : "text-ink/25"}>—</span>
  ) : (
    <span className={cn("text-sm", dark ? "text-bone" : "text-ink")}>{value}</span>
  )
);
}

function PlanHeader({ plan }: { plan: Plan }) {
  const dark = plan.featured;
  return (
    <div className={cn("relative flex h-full flex-col p-6 sm:p-8", dark ? "bg-ink text-mist-300" : "text-mist-700")}>
      {dark && (
        <span className="absolute top-0 right-6 -translate-y-1/2 bg-accent px-3 py-1 font-mono text-[9px] tracking-[0.2em] text-ink uppercase sm:right-8">
          Most popular
        </span>
      )}
      <h3 className={cn("font-display text-3xl font-medium tracking-[-0.02em]", dark ? "text-bone" : "text-ink")}>{plan.name}</h3>
      <p className={cn("mt-2 font-mono text-[10px] tracking-[0.18em] uppercase", dark ? "text-accent" : "text-accent-ink")}>
        {plan.bestFor}
      </p>
      <p className="mt-4 flex-1 text-[0.9375rem] leading-relaxed">{plan.blurb}</p>
      <div className={cn("mt-6 border-t pt-6", dark ? "border-line" : "border-ink/10")}>
        <p className={cn("font-display text-6xl leading-none font-light tracking-[-0.04em]", dark ? "text-bone" : "text-ink")}>
          <Odometer value={plan.initialFee} className="tabular-nums" />
        </p>
        <p className="mt-2 font-mono text-[10px] tracking-[0.18em] uppercase">One-off, to build the site</p>

        <p className={cn("mt-5 font-display text-2xl font-medium tabular-nums", dark ? "text-accent" : "text-accent-ink")}>
          {plan.monthlyFee}
          <span className="text-base font-light">/month</span>
        </p>
        <p className="mt-1 font-mono text-[10px] tracking-[0.18em] uppercase">Hosting and running the site</p>
        <p className={cn("mt-5 text-sm", dark ? "text-bone" : "text-ink")}>
          Edits <span className="font-medium">{plan.editFee.toLowerCase()}</span>
          <span className="block text-xs opacity-75">{plan.editNote}</span>
        </p>
      </div>
      <div className="mt-7">
        <ButtonLink
          href={plan.checkoutUrl}
          external
          variant={dark ? "primary" : "light"}
          className="w-full"
          icon="arrowRight"
        >
          {plan.cta}
        </ButtonLink>
        <p className="mt-3 text-center text-xs">
          {checkoutTotalFor(plan)} at checkout: the build fee and your first month&rsquo;s hosting.{" "}
          <Link href="/terms" className="underline underline-offset-2 transition-colors hover:text-accent">
            Terms apply
          </Link>
          .
        </p>
        <p className="mt-2 text-center text-xs">
          Not ready to pay yet?{" "}
          <Link href="/contact" className="inline-flex min-h-11 items-center underline underline-offset-2 transition-colors hover:text-accent">
            Get in touch first
          </Link>
          {" "}and start with a {DEPOSIT_PERCENT}% deposit ({depositFor(plan)}).
        </p>
      </div>
    </div>
  );
}

export function PricingTeaser() {
  const [starter, pro] = plans;
  if (!starter || !pro) return null;

  const isPages = (f: string) => f.startsWith("Up to");
  const isEdits = (f: string) => /edit/i.test(f);
  const isMeta = (f: string) => f === "Everything in Starter";
  const plain = (f: string) => !isPages(f) && !isEdits(f) && !isMeta(f);

  const shared = starter.features.filter(plain);
  const extras = pro.features.filter((f) => plain(f) && !shared.includes(f));
  const cell = (plan: typeof starter, kind: "pages" | "edits") =>
    plan.features.find(kind === "pages" ? isPages : isEdits) ?? "—";

  const rows: { label: string; starter: string | boolean; pro: string | boolean }[] = [
    { label: "Pages", starter: cell(starter, "pages"), pro: cell(pro, "pages") },
    ...shared.map((f) => ({ label: f, starter: true, pro: true })),
    ...extras.map((f) => ({ label: f, starter: false, pro: true })),
    { label: "Edits", starter: cell(starter, "edits"), pro: cell(pro, "edits") },
  ];

  return (
    <section id="pricing" className="relative bg-bone py-24 text-ink sm:py-28 lg:py-32">
      <Frame>
        <Reveal className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="flex items-center gap-4 font-mono text-[10px] tracking-[0.24em] text-ink/60 uppercase">
              <span aria-hidden="true" className="h-px w-10 bg-accent-ink" />
              Straightforward pricing
            </p>
            <h2 className="mt-7 font-display text-4xl leading-[1.02] tracking-[-0.035em] sm:text-5xl lg:text-[3.6rem]">
              <span className="block font-bold">Two packages.</span>
              <span className="block font-light text-ink/60">Three clear fees.</span>
            </h2>
          </div>
          <p className="max-w-measure text-base leading-relaxed text-mist-700 lg:col-span-5">
            A one-off fee to build it, a small monthly to keep it running, and
            edits quoted only when you actually need them — approved by you
            before any work starts.
          </p>
        </Reveal>

        <Reveal delay={120} className="mt-14 lg:mt-16">
          <div className="border border-ink/15">
            {/* Plan headers: side by side from md up, stacked below. */}
            <div className="grid md:grid-cols-[44%_1fr_1fr] lg:grid-cols-[35.5%_1fr_1fr]">
              <div className="hidden border-r border-ink/10 p-6 sm:p-8 md:block">
                <p className="font-mono text-[10px] tracking-[0.2em] text-ink/50 uppercase">Compare the two</p>
                <p className="mt-3 text-sm leading-relaxed text-mist-700">
                  Both include hosting, the domain in your name and no contract.
                  The difference is size, words and speed of edits.
                </p>
              </div>
              <div data-tilt className="relative border-b border-ink/10 md:border-b-0">
                <PlanHeader plan={starter} />
              </div>
              <div data-tilt className="relative">
                <PlanHeader plan={pro} />
              </div>
            </div>

            {/* The comparison rows. */}
            <table className="w-full table-fixed border-t border-ink/15 text-left text-[0.9375rem]">
              <caption className="sr-only">What each package includes</caption>
              <colgroup>
                <col className="w-[44%] lg:w-[35.5%]" />
                <col />
                <col />
              </colgroup>
              <thead className="sr-only">
                <tr>
                  <th scope="col">Feature</th>
                  <th scope="col">{starter.name}</th>
                  <th scope="col">{pro.name}</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((row) => (
                  <tr key={row.label} className="border-b border-ink/10 last:border-0">
                    <th scope="row" className="px-4 py-4 font-normal text-mist-700 sm:px-8">
                      {row.label}
                    </th>
                    <td className="px-4 py-4 sm:px-8">
                      <Mark value={row.starter} dark={false} />
                    </td>
                    <td className="bg-ink px-4 py-4 sm:px-8">
                      <Mark value={row.pro} dark />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>

        <Reveal delay={160} className="mt-10">
          <ButtonLink href="/services" variant="light" icon="arrowRight">
            Full breakdown of what&rsquo;s included
          </ButtonLink>
        </Reveal>
      </Frame>
    </section>
  );
}
