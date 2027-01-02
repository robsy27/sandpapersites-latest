"use client";

import { useEffect, useState, useSyncExternalStore } from "react";

const FEATURES_ORIGIN = "https://features.sandpapersites.co.uk";
const SAVED = "feature-test-keys";

/**
 * Finds the feature keys in whatever was pasted: the standard code
 * (data-sandpaper-feature="KEY"), the basic code (an address ending /f/KEY),
 * or a key on its own. Only the keys are used. The pasted code itself is
 * never put on the page, so nothing else in it can run here.
 */
function keysIn(pasted: string): string[] {
  const found = new Set<string>();
  for (const match of pasted.matchAll(/data-sandpaper-feature="([\w-]{22})"/g)) found.add(match[1]);
  for (const match of pasted.matchAll(/\/f\/([\w-]{22})(?![\w-])/g)) found.add(match[1]);
  if (/^[\w-]{22}$/.test(pasted.trim())) found.add(pasted.trim());
  return [...found];
}

// The keys last shown are kept in this browser, so a reload keeps the feature on the page.
const listeners = new Set<() => void>();
function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}
const readSaved = () => localStorage.getItem(SAVED) ?? "";
const readNothing = () => "";
function save(keys: string[]) {
  if (keys.length) localStorage.setItem(SAVED, keys.join(","));
  else localStorage.removeItem(SAVED);
  for (const listener of listeners) listener();
}

export function FeatureBench() {
  const [pasted, setPasted] = useState("");
  const [message, setMessage] = useState("");
  const saved = useSyncExternalStore(subscribe, readSaved, readNothing);
  const keys = saved.split(",").filter((key) => /^[\w-]{22}$/.test(key));

  // The same script a client's website loads. It finds the places below by itself.
  useEffect(() => {
    if (document.querySelector("script[data-feature-test]")) return;
    const script = document.createElement("script");
    script.async = true;
    script.src = `${FEATURES_ORIGIN}/embed.js`;
    script.dataset.featureTest = "";
    document.body.appendChild(script);
  }, []);

  function show() {
    const found = keysIn(pasted);
    if (!found.length) {
      setMessage("I couldn’t find a feature code in that. Copy it again from “Add it to your website”.");
      return;
    }
    save(found);
    setMessage(found.length === 1 ? "Showing one feature below." : `Showing ${found.length} features below.`);
  }

  function clear() {
    save([]);
    setPasted("");
    setMessage("Cleared.");
  }

  return (
    <div className="mt-10">
      <label htmlFor="feature-code" className="block font-mono text-[10px] tracking-[0.22em] text-bone-dim uppercase">
        Your code
      </label>
      <textarea
        id="feature-code"
        value={pasted}
        onChange={(event) => setPasted(event.target.value)}
        rows={4}
        spellCheck={false}
        className="mt-3 block w-full max-w-3xl border border-bone/20 bg-transparent p-4 font-mono text-sm text-bone"
        placeholder="Paste the code here"
      />
      <div className="mt-4 flex flex-wrap gap-4">
        <button
          type="button"
          onClick={show}
          className="min-h-11 bg-accent px-6 font-mono text-xs tracking-[0.2em] text-ink uppercase"
        >
          Show it
        </button>
        <button
          type="button"
          onClick={clear}
          className="min-h-11 border border-bone/30 px-6 font-mono text-xs tracking-[0.2em] text-bone uppercase"
        >
          Clear
        </button>
      </div>
      <p role="status" className="mt-4 min-h-6 text-sm text-bone-dim">
        {message}
      </p>

      {keys.length > 0 && (
        <p className="mt-6 max-w-2xl text-sm text-bone-dim">
          If nothing appears below, the feature is not ready to show on this website. Check that its code is released,
          its content is confirmed, and that sandpapersites.co.uk is one of the client&rsquo;s website addresses.
        </p>
      )}

      <div className="mt-10 space-y-12">
        {keys.map((key) => (
          <div key={key} className="max-w-4xl">
            <div data-sandpaper-feature={key} />
          </div>
        ))}
      </div>
    </div>
  );
}
