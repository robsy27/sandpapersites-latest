import { NextResponse } from "next/server";

/**
 * The free website check.
 *
 * Takes a web address, asks Google's PageSpeed Insights to load it the way
 * a mid-range phone would, and returns the four headline scores, the key
 * timings and the biggest problems, trimmed to what the page shows.
 *
 * Going through this route rather than calling Google from the browser
 * keeps the optional API key private and lets the requests be rate limited.
 * Without PAGESPEED_API_KEY it still works, on Google's small anonymous
 * allowance; with a (free) key it can serve far more checks a day.
 *
 * Nothing is stored. The address goes to Google and the answer comes back.
 */

export const dynamic = "force-dynamic";
export const maxDuration = 60;

const hits = new Map<string, number[]>();
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 6;

function rateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > MAX_PER_WINDOW;
}

/** A public http(s) address with a real host name, or null. */
function normalise(input: string): string | null {
  const raw = input.trim().slice(0, 300);
  if (!raw) return null;
  try {
    const url = new URL(/^https?:\/\//i.test(raw) ? raw : `https://${raw}`);
    if (!/^https?:$/.test(url.protocol)) return null;
    const host = url.hostname.toLowerCase();
    if (!host.includes(".") || host === "localhost" || host.endsWith(".local") || /^[\d.]+$/.test(host) || host.includes(":")) {
      return null;
    }
    return url.toString();
  } catch {
    return null;
  }
}

type Audit = { id: string; title: string; score: number | null; displayValue?: string; details?: { type?: string } };

export async function GET(request: Request) {
  const params = new URL(request.url).searchParams;
  const url = normalise(params.get("url") ?? "");
  if (!url) {
    return NextResponse.json({ error: "invalid_url" }, { status: 400 });
  }

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || request.headers.get("x-real-ip") || "unknown";
  if (rateLimited(ip)) {
    return NextResponse.json({ error: "rate_limited" }, { status: 429 });
  }

  const api = new URL("https://www.googleapis.com/pagespeedonline/v5/runPagespeed");
  api.searchParams.set("url", url);
  api.searchParams.set("strategy", "mobile");
  for (const c of ["performance", "accessibility", "best-practices", "seo"]) api.searchParams.append("category", c);
  if (process.env.PAGESPEED_API_KEY) api.searchParams.set("key", process.env.PAGESPEED_API_KEY);

  try {
    const response = await fetch(api, { signal: AbortSignal.timeout(55_000), cache: "no-store" });
    if (!response.ok) {
      /* Google's anonymous allowance is tiny and shared; without a key a
         refusal almost always means "no key", not "try later". */
      if (response.status === 429) {
        return NextResponse.json({ error: process.env.PAGESPEED_API_KEY ? "busy" : "not_configured" }, { status: 503 });
      }
      return NextResponse.json({ error: "unreachable" }, { status: 502 });
    }
    const data = await response.json();
    const lh = data.lighthouseResult;
    if (!lh) return NextResponse.json({ error: "unreachable" }, { status: 502 });

    const score = (id: string) => {
      const v = lh.categories?.[id]?.score;
      return typeof v === "number" ? Math.round(v * 100) : null;
    };
    const audits: Record<string, Audit> = lh.audits ?? {};
    const metric = (id: string) => audits[id]?.displayValue ?? null;

    /* The biggest problems: failing audits that cost real time, worst
       first, then any failing SEO or accessibility checks. */
    const opportunities = Object.values(audits)
      .filter((a) => a.details?.type === "opportunity" && typeof a.score === "number" && a.score < 0.9)
      .sort((a, b) => (a.score ?? 1) - (b.score ?? 1))
      .slice(0, 3)
      .map((a) => ({ title: a.title, value: a.displayValue ?? null }));

    const seoRefs: { id: string }[] = lh.categories?.seo?.auditRefs ?? [];
    const a11yRefs: { id: string }[] = lh.categories?.accessibility?.auditRefs ?? [];
    const failing = (refs: { id: string }[]) =>
      refs
        .map((r) => audits[r.id])
        .filter((a): a is Audit => !!a && a.score === 0)
        .slice(0, 3)
        .map((a) => a.title);

    return NextResponse.json({
      url: lh.finalDisplayedUrl ?? url,
      scores: {
        performance: score("performance"),
        accessibility: score("accessibility"),
        bestPractices: score("best-practices"),
        seo: score("seo"),
      },
      metrics: {
        firstPaint: metric("first-contentful-paint"),
        largestPaint: metric("largest-contentful-paint"),
        layoutShift: metric("cumulative-layout-shift"),
        blocking: metric("total-blocking-time"),
      },
      opportunities,
      seoIssues: failing(seoRefs),
      accessibilityIssues: failing(a11yRefs),
    });
  } catch {
    return NextResponse.json({ error: "timeout" }, { status: 504 });
  }
}
