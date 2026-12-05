"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { cn } from "@/lib/cn";
import { note, play } from "@/lib/sound";
import { Icon } from "@/components/ui/Icon";

type Result = {
  url: string;
  scores: { performance: number | null; accessibility: number | null; bestPractices: number | null; seo: number | null };
  metrics: { firstPaint: string | null; largestPaint: string | null; layoutShift: string | null; blocking: string | null };
  opportunities: { title: string; value: string | null }[];
  seoIssues: string[];
  accessibilityIssues: string[];
};

const STEPS = [
  "Loading your site the way a mid-range phone would",
  "Timing how long before anything appears",
  "Timing the biggest picture or headline",
  "Checking nothing jumps about as it loads",
  "Checking Google can read and list it",
  "Checking it works for people using screen readers",
  "Sanding down the numbers",
];

const GAUGES: { key: keyof Result["scores"]; label: string; plain: string }[] = [
  { key: "performance", label: "Speed", plain: "How quickly it loads on a phone. Slow sites lose people before they see anything." },
  { key: "seo", label: "Findable", plain: "Whether Google can read it properly: titles, descriptions, links, mobile set-up." },
  { key: "accessibility", label: "Usable", plain: "Whether everyone can use it: contrast, labels, buttons big enough to tap." },
  { key: "bestPractices", label: "Secure", plain: "Security and modern standards: HTTPS, no errors, nothing out of date." },
];

const tone = (s: number) => (s >= 90 ? "#2dd4bf" : s >= 50 ? "#f0b860" : "#f07a7a");
const verdict = (s: number) => (s >= 90 ? "Good" : s >= 50 ? "Needs work" : "Poor");

/**
 * The free website check: type an address, watch it being checked, get four
 * scores, the key timings and the biggest problems in plain English, and a
 * button to send the result over.
 *
 * The numbers are Google's own (PageSpeed Insights, mobile), fetched via
 * /api/website-check. Nothing here invents or adjusts a figure.
 */
export function WebsiteCheck({ initialUrl }: { initialUrl?: string }) {
  const [address, setAddress] = useState((initialUrl ?? "").replace(/^https?:\/\//i, "").slice(0, 300));
  const formRef = useRef<HTMLFormElement>(null);

  /* Arriving with ?url= (from the box on the home page): run straight away. */
  useEffect(() => {
    if (!initialUrl) return;
    const id = window.setTimeout(() => formRef.current?.requestSubmit(), 400);
    return () => window.clearTimeout(id);
  }, [initialUrl]);
  const [state, setState] = useState<"idle" | "running" | "done" | "error">("idle");
  const [error, setError] = useState("");
  const [result, setResult] = useState<Result | null>(null);
  const [step, setStep] = useState(0);
  /* When the check cannot run, offer to do it by hand instead. */
  const [manual, setManual] = useState(false);

  /* Cycle the step messages while Google works. */
  useEffect(() => {
    if (state !== "running") return;
    const id = window.setInterval(() => {
      setStep((s) => Math.min(STEPS.length - 1, s + 1));
      note(Math.floor(Math.random() * 3));
    }, 4200);
    return () => window.clearInterval(id);
  }, [state]);

  const run = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!address.trim()) {
      setError("Type the address of the website you want checked.");
      setState("error");
      play("error");
      return;
    }
    setStep(0);
    setState("running");
    setError("");
    try {
      const response = await fetch(`/api/website-check?url=${encodeURIComponent(address)}`);
      const data = await response.json();
      if (!response.ok) {
        const messages: Record<string, string> = {
          invalid_url: "That doesn't look like a web address. Try something like yourbusiness.co.uk.",
          rate_limited: "That's a few checks in a short time. Give it ten minutes, or get in touch and I'll run it for you.",
          busy: "Google's checker is busy right now. Try again in a minute.",
          not_configured: "The automatic check is taking a breather. Send me the address and I'll run it by hand and send you the results, usually the same day.",
          unreachable: "Google couldn't load that site. Check the address, or the site may be down.",
          timeout: "That site took too long to load for Google to finish checking it, which is a finding in itself.",
        };
        setManual(data.error === "not_configured" || data.error === "busy");
        throw new Error(messages[data.error] ?? "Something went wrong running the check. Try again in a moment.");
      }
      setResult(data);
      setState("done");
      play("chime");
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Something went wrong.");
      setState("error");
      play("error");
    }
  };

  const issues = result
    ? [
        ...result.opportunities.map((o) => `${o.title}${o.value ? ` (${o.value})` : ""}`),
        ...result.seoIssues,
        ...result.accessibilityIssues,
      ].slice(0, 6)
    : [];

  return (
    <div className="relative">
      <form ref={formRef} onSubmit={run} className="flex flex-col gap-3 sm:flex-row" noValidate>
        <label htmlFor="check-url" className="sr-only">
          Your website address
        </label>
        <div className="relative flex-1">
          <span aria-hidden="true" className="pointer-events-none absolute top-1/2 left-5 -translate-y-1/2 font-mono text-sm text-bone-dim">
            https://
          </span>
          <input
            id="check-url"
            type="text"
            inputMode="url"
            autoComplete="url"
            spellCheck={false}
            placeholder="yourbusiness.co.uk"
            value={address}
            onChange={(e) => setAddress(e.target.value.replace(/^https?:\/\//i, ""))}
            disabled={state === "running"}
            className="min-h-16 w-full border border-line-strong bg-ink-2/80 pr-4 pl-[5.6rem] font-mono text-lg text-bone placeholder:text-bone-dim/40 focus:border-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          />
        </div>
        <button
          type="submit"
          data-magnetic
          disabled={state === "running"}
          className="inline-flex min-h-16 cursor-pointer items-center justify-center gap-3 bg-accent px-8 font-mono text-xs tracking-[0.16em] text-ink uppercase transition-colors hover:bg-bone disabled:cursor-wait disabled:opacity-60"
        >
          {state === "running" ? "Checking…" : "Check my site"}
          <Icon name="arrowRight" className="size-4" />
        </button>
      </form>
      <p className="mt-3 text-xs leading-relaxed text-mist-400">
        Free, no sign-up. The address is sent to Google&rsquo;s PageSpeed Insights, which loads the page
        as a mid-range phone would. Nothing is stored here.
      </p>

      <div aria-live="polite" className="mt-12">
        {state === "running" && (
          <div className="relative overflow-hidden border border-line bg-ink-2/60 p-8 sm:p-10">
            {/* A wireframe page being scanned, top to bottom. */}
            <div aria-hidden="true" className="space-y-3 opacity-40">
              <div className="h-4 w-1/3 bg-line-strong" />
              <div className="h-10 w-3/4 bg-line" />
              <div className="h-10 w-2/3 bg-line" />
              <div className="grid grid-cols-3 gap-3 pt-3">
                <div className="h-24 bg-line" />
                <div className="h-24 bg-line" />
                <div className="h-24 bg-line" />
              </div>
            </div>
            <div aria-hidden="true" className="scan-line pointer-events-none absolute inset-x-0 h-24 bg-gradient-to-b from-transparent via-accent/25 to-transparent" />
            <p className="relative mt-8 font-mono text-[11px] tracking-[0.2em] text-accent uppercase">
              {String(step + 1).padStart(2, "0")} / {String(STEPS.length).padStart(2, "0")}
            </p>
            <p key={step} className="rise relative mt-2 font-display text-2xl font-light text-bone">
              {STEPS[step]}…
            </p>
            <p className="relative mt-3 text-sm text-mist-400">This usually takes 20 to 40 seconds.</p>
          </div>
        )}

        {state === "error" && (
          <div role="alert" className="flex flex-col gap-4 border border-[#f07a7a]/40 bg-[#f07a7a]/10 p-5 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-bone">{error}</p>
            {manual && address.trim() && (
              <Link
                href={`/contact?site=${encodeURIComponent(address.trim())}`}
                className="inline-flex min-h-11 shrink-0 items-center gap-2 font-mono text-[10px] tracking-[0.2em] text-accent uppercase transition-colors hover:text-bone"
              >
                Send it to me <Icon name="arrowRight" className="size-3.5" />
              </Link>
            )}
          </div>
        )}

        {state === "done" && result && (
          <div className="rise">
            <p className="font-mono text-[10px] tracking-[0.22em] text-bone-dim uppercase">
              Results for <span className="text-bone normal-case">{result.url}</span> · mobile
            </p>
            <ul className="mt-6 grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
              {GAUGES.map((g, i) => (
                <li key={g.key} className="bg-ink">
                  <Gauge value={result.scores[g.key]} label={g.label} plain={g.plain} delay={i * 180} />
                </li>
              ))}
            </ul>

            <div className="mt-px grid gap-px border-x border-b border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
              {[
                ["First thing on screen", result.metrics.firstPaint],
                ["Main content loaded", result.metrics.largestPaint],
                ["Page jumping about", result.metrics.layoutShift],
                ["Frozen while loading", result.metrics.blocking],
              ].map(([label, value]) => (
                <div key={label} className="bg-ink-2 p-5">
                  <p className="font-mono text-[10px] tracking-[0.2em] text-bone-dim uppercase">{label}</p>
                  <p className="mt-2 font-display text-2xl text-bone tabular-nums">{value ?? "—"}</p>
                </div>
              ))}
            </div>

            {issues.length > 0 && (
              <div className="mt-12">
                <h3 className="font-display text-2xl font-medium text-bone">What&rsquo;s holding it back</h3>
                <ul className="mt-5 divide-y divide-line border-y border-line">
                  {issues.map((issue) => (
                    <li key={issue} className="flex gap-4 py-4 text-[0.9375rem] text-mist-300">
                      <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 bg-accent" />
                      {issue}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="mt-12 flex flex-col gap-4 border border-accent/40 bg-accent/5 p-7 sm:flex-row sm:items-center sm:justify-between">
              <p className="max-w-xl text-base text-bone">
                Want these fixed, or a site that scores well from day one? Send me the result and I&rsquo;ll tell you
                honestly what it would take.
              </p>
              <Link
                href={`/contact?site=${encodeURIComponent(result.url)}`}
                data-magnetic
                className="inline-flex min-h-13 shrink-0 items-center justify-center gap-3 bg-accent px-7 font-mono text-xs tracking-[0.16em] text-ink uppercase transition-colors hover:bg-bone"
              >
                Send me this result <Icon name="arrowRight" className="size-4" />
              </Link>
            </div>
            <button
              type="button"
              onClick={() => {
                setState("idle");
                setResult(null);
              }}
              className="mt-6 inline-flex min-h-11 cursor-pointer items-center font-mono text-[10px] tracking-[0.2em] text-bone-dim uppercase transition-colors hover:text-accent"
            >
              Check another site
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

/** A score dial that fills and counts up to Google's figure. */
function Gauge({ value, label, plain, delay }: { value: number | null; label: string; plain: string; delay: number }) {
  const [shown, setShown] = useState(0);
  useEffect(() => {
    if (value === null) return;
    let frame = 0;
    const start = performance.now() + delay;
    const tick = (now: number) => {
      const t = Math.min(1, Math.max(0, (now - start) / 1400));
      setShown(Math.round(value * (1 - Math.pow(1 - t, 3))));
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    const sound = window.setTimeout(() => note(Math.round((value / 100) * 7)), delay + 1300);
    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(sound);
    };
  }, [value, delay]);

  const r = 46;
  const c = 2 * Math.PI * r;
  const colour = value === null ? "#b9b3a7" : tone(value);

  return (
    <div className="p-6 sm:p-7">
      <div className="flex items-center gap-5">
        <svg viewBox="0 0 110 110" className="size-24 shrink-0 -rotate-90" aria-hidden="true">
          <circle cx="55" cy="55" r={r} fill="none" stroke="rgb(236 230 218 / 0.12)" strokeWidth="6" />
          <circle
            cx="55"
            cy="55"
            r={r}
            fill="none"
            stroke={colour}
            strokeWidth="6"
            strokeLinecap="round"
            strokeDasharray={c}
            strokeDashoffset={c * (1 - shown / 100)}
          />
          <text x="55" y="55" transform="rotate(90 55 55)" textAnchor="middle" dominantBaseline="central" fill="#ece6da" fontSize="28" fontFamily="var(--font-space-grotesk)">
            {value === null ? "—" : shown}
          </text>
        </svg>
        <div>
          <p className="font-display text-xl text-bone">{label}</p>
          <p className={cn("mt-1 font-mono text-[10px] tracking-[0.2em] uppercase")} style={{ color: colour }}>
            {value === null ? "Not measured" : verdict(value)}
          </p>
        </div>
      </div>
      <p className="sr-only">
        {label}: {value === null ? "not measured" : `${value} out of 100`}.
      </p>
      <p className="mt-4 text-sm leading-relaxed text-mist-400">{plain}</p>
    </div>
  );
}
