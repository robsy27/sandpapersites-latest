import { Icon, type IconName } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { Frame, Eyebrow } from "@/components/premium/Frame";
import { SplitLines } from "@/components/premium/SplitLines";

const reasons: { icon: IconName; title: string; body: string }[] = [
  {
    icon: "user",
    title: "You deal with me, directly",
    body: "No account managers, no ticket queues, no being passed between departments. One person builds your site and one person looks after it.",
  },
  {
    icon: "wallet",
    title: "Pricing you can actually plan around",
    body: "A fixed build fee and a small monthly cost. No hourly billing, no surprise invoices, no charges for changing a phone number.",
  },
  {
    icon: "layers",
    title: "Built for you, not from a template",
    body: "Your site is designed around your trade, your customers and the way you actually get work — not a stock theme with your logo dropped in.",
  },
  {
    icon: "clock",
    title: "Edits priced before they happen",
    body: "Prices changed? Closed for a bank holiday? Email me, I quote the exact job, and it goes live once you say yes. No open-ended retainer, no surprise invoice.",
  },
  {
    icon: "search",
    title: "Findable by local customers",
    body: "Proper page titles, structured data and Google Business Profile setup, so when someone searches your trade and your town, you’re there.",
  },
  {
    icon: "shield",
    title: "Nothing left for you to manage",
    body: "Hosting, SSL, domain renewals, backups and updates all handled. You’ll never log into a control panel or get a certificate warning.",
  },
];

export function WhyChooseUs() {
  return (
    <section id="why" className="relative py-24 sm:py-28 lg:py-36">
      <Frame>
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-7">
            <Eyebrow>Why Sandpaper</Eyebrow>
            <SplitLines
              className="mt-7 font-display text-4xl leading-[1.02] tracking-[-0.03em] sm:text-5xl lg:text-[4rem]"
              lines={[
                { text: "Agency quality.", className: "font-bold text-bone" },
                { text: "Sole-trader overheads.", className: "font-light text-bone-dim" },
              ]}
            />
          </Reveal>
          <Reveal delay={120} className="lg:col-span-5">
            <p className="max-w-measure text-base leading-relaxed text-mist-300 sm:text-lg">
              Big agencies charge thousands and put a junior on your account. DIY
              builders leave you doing the work. This sits in the gap between them.
            </p>
          </Reveal>
        </div>

        {/* Six panels on a hairline grid: the gap is the line. */}
        <ul className="mt-16 grid gap-px border border-line bg-line sm:grid-cols-2 lg:mt-20 lg:grid-cols-3">
          {reasons.map((reason, index) => (
            <li key={reason.title} className="group relative bg-ink">
              <Reveal delay={(index % 3) * 90} className="relative h-full">
                <div data-tilt className="relative h-full p-8 sm:p-10">
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-accent transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:scale-x-100"
                />
                <span
                  aria-hidden="true"
                  className="absolute inset-0 bg-[radial-gradient(circle_at_30%_0%,rgba(45,212,191,0.08),transparent_60%)] opacity-0 transition-opacity duration-700 group-hover:opacity-100"
                />
                <span className="relative inline-flex size-12 items-center justify-center border border-line-strong text-accent transition-colors duration-500 group-hover:border-accent">
                  <Icon name={reason.icon} className="size-5" />
                </span>
                <h3 className="relative mt-8 font-display text-xl font-medium tracking-[-0.01em] text-bone">
                  {reason.title}
                </h3>
                <p className="relative mt-3 text-[0.9375rem] leading-relaxed text-mist-400">
                  {reason.body}
                </p>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </Frame>
    </section>
  );
}
