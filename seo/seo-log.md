# SEO log: sandpapersites.co.uk

## 29 December 2026: first audit (baseline)

Full report: `seo/audit-2026-12-29.md`. Script output: `seo/script-audit-2026-12-29.md`.

### Baseline

| Measure | Value |
| --- | --- |
| Search Console, last 3 months | 12 clicks, 216 impressions, CTR 5.6%, average position 37.6 |
| Pages with clicks | / (9), /about (2), /websites-shropshire (1) |
| Indexed pages | 18 |
| Discovered, not crawled | 11 real pages |
| Duplicate www pages | 6 |
| Old concept URLs returning 404 | 6 (fine) |
| Ahrefs Domain Rating | 4.8 |
| Mobile PageSpeed | 94–97 performance, 100 SEO (home, services, Whitchurch) |

### Queries with impressions but no clicks

| Query | Impressions |
| --- | --- |
| web design market drayton | 43 |
| web design agency market drayton | 30 |
| website design in whitchurch | 29 |
| web design whitchurch | 7 |
| how much do websites cost cheshire | 5 |

### Open actions

1. www → main address 301 redirect (code or Hostinger).
2. Request indexing for the 11 discovered pages (Tom, Search Console).
3. Free listings and links: Bing Places, Apple Business Connect, Yell, Shropshire Pages, FreeIndex, Bark, a Whitchurch business group. Ask Bob about a credit link on FlushPlates.com.
4. Rewrite the Market Drayton and Whitchurch titles and descriptions.
5. Body-text internal links to About, Guides, Compare, Getting started, Work and the trade pages.
6. Lower impact:
   - Open Graph images for the town pages and guides.
   - Trim 11 descriptions and 6 titles.
   - Change the /privacy.html link from /terms.html to /terms.

### Next check

Late January 2027 (30 days): Search Console figures, indexing count, and whether the redirect and new titles took. Every third month (next: March 2027), also run the AI-assistant questions in the audit.

## 29 December 2026: code fixes (live 29 Dec 2026, commits 8b3c774 and f8b31a0; www redirect and all share pictures checked on the live site)

Done in code, checked on a local production build:
- www.sandpapersites.co.uk now 301-redirects every page to the main address (`next.config.ts`). Re-check on the live site once deployed: `curl -I https://www.sandpapersites.co.uk/contact`.
- New titles: Market Drayton "Web Design Market Drayton | Local Websites from £495"; Whitchurch "Web Design Whitchurch, Shropshire | Websites from £495" (prices read from pricing.ts).
- Every title is now 60 characters or fewer and every description 155 or fewer.
- Body-text links added: homepage "who this is for", Services "how it works", every town page (neighbouring towns, a guide, Work and the trade pages, plus the covered-towns chips that have a page), every guide (Services, trades, Compare, About, Guides).
- Share pictures for the 7 town and county pages and the 3 guides.
- /privacy.html now links to /terms.

Audit script on the local build: one remaining FAIL, the homepage, which is linked from the logo and menu on every page rather than from body text. Left as is.

Still open: items 2 and 3 above (Tom).

## 29 December 2026: indexing requested (Search Console)

Requested indexing for 7 of the 11 discovered pages: /contact, /websites-for/cafes, /websites-for/salons, /websites-for/trades, /websites-nantwich, /websites-oswestry, /websites-wem. Each showed "URL is not on Google" before the request and "Indexing requested" after. /contact was requested twice by accident (harmless; uses one more of the daily allowance).

Later the same day, also requested: /compare, /getting-started, /website-check (all three accepted). /terms hit Google's daily limit ("Quota exceeded") after 11 accepted requests.

Still to request, from 30 December 2026: /terms.

30 December 2026: tried /terms again (one request). Google refused it with "Quota exceeded" and said to try again tomorrow. /terms is still not indexed and still to request, from 31 December 2026.
