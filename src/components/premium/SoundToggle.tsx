"use client";

import { useEffect, useSyncExternalStore } from "react";
import { cn } from "@/lib/cn";
import { loadSoundPreference, play, setSoundEnabled, soundEnabled, SOUND_EVENT } from "@/lib/sound";

let loaded = false;
const subscribe = (notify: () => void) => {
  window.addEventListener(SOUND_EVENT, notify);
  return () => window.removeEventListener(SOUND_EVENT, notify);
};
const snapshot = () => {
  if (!loaded) {
    loaded = true;
    loadSoundPreference();
  }
  return soundEnabled();
};

/**
 * The sound switch in the header, and the listeners that make links and
 * buttons tick and click once sound is on.
 *
 * The four bars are a small level meter: still when sound is off, moving
 * when it is on.
 */
export function SoundToggle({ className }: { className?: string }) {
  /* Server render says "off"; the browser then reads the saved choice. */
  const on = useSyncExternalStore(subscribe, snapshot, () => false);

  useEffect(() => {
    /* Hover ticks only for a real mouse, and only once per element entry. */
    let last: Element | null = null;
    const onOver = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const target = (e.target as Element).closest("a, button, summary");
      if (target && target !== last) play("tick");
      last = target;
    };
    const onClick = (e: MouseEvent) => {
      const target = (e.target as Element).closest("a, button, summary");
      if (target && !target.hasAttribute("data-sound-silent")) play("click");
    };
    document.addEventListener("pointerover", onOver, { passive: true });
    document.addEventListener("click", onClick, { capture: true });
    return () => {
      document.removeEventListener("pointerover", onOver);
      document.removeEventListener("click", onClick, { capture: true });
    };
  }, []);

  return (
    <button
      type="button"
      data-sound-silent
      onClick={() => setSoundEnabled(!on)}
      aria-pressed={on}
      className={cn(
        "group inline-flex min-h-11 items-center gap-2.5 px-2 font-mono text-[10px] tracking-[0.2em] text-bone-dim uppercase transition-colors hover:text-bone",
        className,
      )}
    >
      <span aria-hidden="true" className="flex h-3 items-end gap-[2px]">
        {[0, 1, 2, 3].map((i) => (
          <span
            key={i}
            className={cn("w-[2px] bg-current", on ? "sound-bar" : "h-[3px]")}
            style={on ? { animationDelay: `${i * 120}ms` } : undefined}
          />
        ))}
      </span>
      <span className="hidden md:inline">Sound {on ? "on" : "off"}</span>
      <span className="sr-only md:hidden">{on ? "Turn sound off" : "Turn sound on"}</span>
    </button>
  );
}
