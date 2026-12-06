import { Reveal } from "@/components/ui/Reveal";
import { Icon } from "@/components/ui/Icon";
import { Frame, Eyebrow } from "@/components/premium/Frame";
import { BusinessCard } from "@/components/premium/BusinessCard";

/**
 * The printed business card, on screen. Words on one side, the card on the
 * other; the card turns over as you scroll past.
 *
 * Used on the contact page (with "Save my details", since that is where
 * someone wants the number) and the about page (where it is the thing I
 * leave behind after calling in). The words are passed in so each page can
 * say why the card is there.
 */
export function TakeACard({
  eyebrow,
  title,
  lead,
  saveContact = false,
}: {
  eyebrow: string;
  title: string;
  lead: string;
  saveContact?: boolean;
}) {
  return (
    <section className="relative overflow-x-clip py-24 sm:py-28 lg:py-32">
      <Frame>
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5">
            <Eyebrow>{eyebrow}</Eyebrow>
            <h2 className="mt-7 font-display text-4xl leading-[1.02] font-bold tracking-[-0.03em] text-bone sm:text-5xl">
              {title}
            </h2>
            <p className="mt-7 max-w-measure text-base leading-relaxed text-mist-300">{lead}</p>
            {saveContact && (
              <a
                href="/contact.vcf"
                download
                className="mt-9 inline-flex min-h-11 items-center gap-3 bg-accent px-5 font-mono text-[11px] tracking-[0.16em] text-ink uppercase transition-colors duration-300 hover:bg-bone focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-accent"
                data-magnetic
              >
                <Icon name="user" className="size-4 shrink-0" />
                Save my details to your phone
              </a>
            )}
          </Reveal>
          <div className="lg:col-span-7">
            <BusinessCard className="mx-auto max-w-[640px]" />
          </div>
        </div>
      </Frame>
    </section>
  );
}
