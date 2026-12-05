import type { Metadata } from "next";
import { plans } from "@/content/pricing";
import { PageHeader } from "@/components/sections/PageHeader";
import { FinalCta } from "@/components/sections/FinalCta";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "Website Builder vs Agency vs Freelancer: An Honest Comparison",
  description:
    "Wix or Squarespace, a web agency, or one person who builds and looks after it: an honest side-by-side for small businesses, including when each one is the right choice.",
  alternates: { canonical: "/compare" },
};

/**
 * Three ways to get a website, compared honestly.
 *
 * No figures for other people's prices: they change, they vary by plan
 * and by agency, and a wrong number is worse than none. Our own come from
 * content/pricing.ts. Each column also says when it is the right choice,
 * including the two that are not this business.
 */
export default function ComparePage() {
  const starter = plans[0];
  const columns = ["Build it yourself", "A web agency", "Sandpaper Sites"] as const;
  const rows: { label: string; values: [string, string, string] }[] = [
    {
      label: "Who builds it",
      values: ["You, using a template", "A team: designer, developer, project manager", "Me, from first call to every edit after"],
    },
    {
      label: "Upfront cost",
      values: ["Little or nothing", "Usually thousands", `From ${starter.initialFee}, fixed before work starts`],
    },
    {
      label: "Monthly cost",
      values: ["A subscription that varies by plan", "Often a retainer, whether you need changes or not", `From ${starter.monthlyFee} a month, hosting included`],
    },
    {
      label: "Your time",
      values: ["A lot: writing, designing, fixing, updating", "Meetings, briefs and sign-offs", "A call, then checking a draft"],
    },
    {
      label: "Design",
      values: ["A template shared with many other sites", "Custom", "Custom, built around your business"],
    },
    {
      label: "Changes after launch",
      values: ["You make them yourself", "A ticket or an hourly bill", "Email me; I quote it, you approve it"],
    },
    {
      label: "Speed on a phone",
      values: ["Depends on the template and your images", "Usually good", "Built light, to load on a weak signal"],
    },
    {
      label: "Getting found locally",
      values: ["Up to you to learn", "Often an extra service", "Set up as standard, with your Google profile"],
    },
    {
      label: "Your domain",
      values: ["Yours, if you registered it", "Check: sometimes held by the agency", "Registered in your name from day one"],
    },
    {
      label: "Who you call",
      values: ["The builder's help centre", "An account manager", "The person who built it"],
    },
  ];

  const bestFor: [string, string][] = [
    ["Build it yourself", "You enjoy it, have the evenings, and want to spend as little money as possible. A good way to get something up quickly."],
    ["A web agency", "You need a large or complicated site, lots of integrations, or a whole marketing team behind it. Worth the money at that scale."],
    ["Sandpaper Sites", "You need a proper site that brings in work, at a price that suits a small business, and you would rather not manage it yourself."],
  ];

  return (
    <>
      <PageHeader
        eyebrow="Compare"
        title="Builder, agency or me? An honest comparison."
        lead="Three ways to get a website for a small business. Each one is the right answer for someone, and I will say so, including when it is not me."
        image="/images/graded/church-street.jpg"
        imageAlt="Looking along a Whitchurch street towards the church tower"
        path="/compare"
      />

      <Section tone="deep">
        <Reveal>
          <div className="-mx-5 overflow-x-auto px-5 sm:mx-0 sm:px-0">
            <table className="w-full min-w-[46rem] table-fixed border border-line text-left text-[0.9375rem]">
              <caption className="sr-only">Website builder, web agency and Sandpaper Sites compared</caption>
              <colgroup>
                <col className="w-[22%]" />
                <col />
                <col />
                <col />
              </colgroup>
              <thead>
                <tr className="border-b border-line-strong">
                  <th scope="col" className="p-5 font-mono text-[10px] font-normal tracking-[0.2em] text-bone-dim uppercase">
                    Compared on
                  </th>
                  {columns.map((col, i) => (
                    <th
                      key={col}
                      scope="col"
                      className={
                        i === 2
                          ? "bg-accent/10 p-5 font-display text-lg font-medium text-accent"
                          : "p-5 font-display text-lg font-medium text-bone"
                      }
                    >
                      {col}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.map((row) => (
                  <tr key={row.label} className="border-b border-line last:border-0">
                    <th scope="row" className="p-5 align-top font-mono text-[10px] font-normal tracking-[0.18em] text-bone-dim uppercase">
                      {row.label}
                    </th>
                    {row.values.map((value, i) => (
                      <td key={i} className={i === 2 ? "bg-accent/5 p-5 align-top text-bone" : "p-5 align-top text-mist-300"}>
                        {value}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>
        <p className="mt-6 text-sm text-mist-400">
          Builder and agency prices vary a great deal by plan and by firm, so I have not put figures on them. Ask
          anyone you are considering for all three: the build, the monthly cost and how changes are charged.
        </p>
      </Section>

      <Section>
        <SectionHeading eyebrow="Choosing" title="When each one is the right choice." />
        <ul className="mt-14 grid gap-px border border-line bg-line lg:grid-cols-3">
          {bestFor.map(([name, body], index) => (
            <li key={name} className="bg-ink">
              <Reveal delay={index * 100} className="h-full p-8 sm:p-10">
                <p className={index === 2 ? "font-mono text-[10px] tracking-[0.22em] text-accent uppercase" : "font-mono text-[10px] tracking-[0.22em] text-bone-dim uppercase"}>
                  Right for you if…
                </p>
                <h3 className="mt-4 font-display text-2xl font-medium text-bone">{name}</h3>
                <p className="mt-3 text-[0.9375rem] leading-relaxed text-mist-400">{body}</p>
              </Reveal>
            </li>
          ))}
        </ul>
      </Section>

      <FinalCta
        title="Still not sure which fits?"
        lead="Tell me what your business does and what you need the site to do. If a builder or an agency suits you better, I'll tell you."
      />
    </>
  );
}
