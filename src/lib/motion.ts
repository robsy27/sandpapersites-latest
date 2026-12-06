import type { gsap as GsapType } from "gsap";
import type { ScrollTrigger as ScrollTriggerType } from "gsap/ScrollTrigger";

/**
 * GSAP and ScrollTrigger, loaded only when something asks for them.
 *
 * Everything that uses them is desktop-only (the `full` motion tier), so
 * loading them on demand means phones never download them at all: about
 * 70KB of script a phone on a weak signal no longer waits for. The first
 * caller triggers the download; everyone after gets the same copy.
 */
type Motion = { gsap: typeof GsapType; ScrollTrigger: typeof ScrollTriggerType };

let loading: Promise<Motion> | null = null;

export function loadMotion(): Promise<Motion> {
  if (!loading) {
    loading = Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(([g, st]) => {
      g.gsap.registerPlugin(st.ScrollTrigger);
      return { gsap: g.gsap, ScrollTrigger: st.ScrollTrigger };
    });
  }
  return loading;
}

export const SECTION_EVENT = "sps:section";

export function announceSection(id: string, label: string) {
  window.dispatchEvent(new CustomEvent(SECTION_EVENT, { detail: { id, label } }));
}
