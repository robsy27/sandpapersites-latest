import { promises } from "@/content/testimonials";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { Frame, Eyebrow } from "@/components/premium/Frame";
import { SplitLines } from "@/components/premium/SplitLines";

/**
 * The six things a client can hold me to. They used to sit on the home page
 * beside six reasons that said much the same; here, on the contact page,
 * they are what someone reads at the moment they decide to get in touch.
 */
export function Promises() {
  return (
    <section id="promises" className="relative border-y border-line bg-ink-2/60 py-24 sm:py-28 lg:py-32">
      <Frame>
        <div className="grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <Eyebrow>What you can count on</Eyebrow>
            <SplitLines
              className="mt-7 font-display text-4xl leading-[1.02] tracking-[-0.03em] sm:text-5xl"
              lines={[
                { text: "Six things", className: "font-light text-bone" },
                { text: "I'll put in writing.", className: "font-bold text-bone" },
              ]}
            />
            <p className="mt-7 max-w-measure text-base leading-relaxed text-mist-300">
              Every review on this site is real and linked to where it was
              posted. Here is what I commit to on top of them — hold me to all
              of it.
            </p>
          </Reveal>

          <ul className="grid gap-x-10 sm:grid-cols-2 lg:col-span-7">
            {promises.map((promise, index) => (
              <Reveal as="li" key={promise.title} delay={(index % 2) * 90} className="border-t border-line py-7">
                <div className="flex items-start gap-4">
                  <Icon name={promise.icon} className="mt-1 size-4 shrink-0 text-accent" />
                  <div>
                    <h3 className="font-display text-lg font-medium text-bone">{promise.title}</h3>
                    <p className="mt-2 text-[0.9375rem] leading-relaxed text-mist-400">{promise.body}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </Frame>
    </section>
  );
}
