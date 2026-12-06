@AGENTS.md

# Sandpaper Sites — project context

## What this is
The marketing website for Sandpaper Sites, a one-person business run by Tom Robinson. Tom builds, hosts and maintains affordable custom websites for small local businesses (based in Shropshire/Cheshire, working across the UK). Next.js (App Router) + TypeScript + Tailwind v4, fully static. See README.md for scripts and deployment.

Tom is not a developer. Explain changes in plain English, work in small steps, say what you changed and how to check it. Prefer editing content files over component code.

## The offer
One service, three separate fees: build, monthly hosting, edits.
- Starter: £495 build + £25/month (up to 4 pages)
- Professional: £995 build + £39/month (up to 10 pages)
- Edits: from £25, always quoted and approved before any work starts
- No contract, 30 days' notice on the monthly. The client's domain is registered in their name.

All prices live in `src/content/pricing.ts` only. Change them there, never hard-code a figure elsewhere, and keep the terms (`src/content/terms.ts`, shown at /terms) consistent with any pricing change.

Paying the build fee: a package bought on the website is paid in full through its Stripe link (`checkoutUrl`, do not change). A project agreed directly with Tom is a 25% deposit on confirming and 75% when the site goes live (`DEPOSIT_PERCENT` in pricing.ts).

## Who it's for
Sole traders and small local businesses (cafés, salons, barbers, groomers, trades, etc.) with no website or a poor one, who can't justify agency prices. Positioning: personal service from one person, fair price, no DIY builder, no agency overhead.

## Proof and honesty rules
- The only portfolio case study is Dan's Cafe, Whitchurch (danscafe.co.uk). Do not add concept or invented work as if it were real.
- Testimonials are real client quotes only (`src/content/testimonials.ts`). Never invent, embellish or edit quotes for flattery.
- No made-up statistics, awards or client numbers.

## Voice
Direct, plain, first person ("I", not "we"). No agency jargon, no hype. Short sentences. UK spelling.

## Where things live
- `src/content/` — all copy, pricing, testimonials, portfolio, site details
- `docs/photography.md` — the Whitchurch photographs and how they were cut
- `public/email/` — the email signature's photo and logo; the signature itself depends on these URLs, so keep them

## Collateral lives elsewhere
Business cards, the promo video, LinkedIn and Google Business Profile imagery, the proposal deck, the invoice template, the email signature, and the outreach and GBP notes are in `/Users/tomrobinson/Sandpaper Collateral`, worked on in the "Sandpaper - Collateral" chat. Do not add collateral back to this folder: it deploys to Hostinger, and the video project inside it once broke the build.
- Contact form needs Resend environment variables (see README)

## Current goal
Win more paying clients (at least 6 more in 2027). In-person visits and referrals first. Cold email only to limited companies; sole traders need consent under PECR (outreach rules are in the collateral folder). Golf club sites are a separate project, not this one.
