# Deal Beacon — Black Friday 2026 deal finder

![Black Friday deal finder](https://make.fun/badge/black-friday-deal-finder-01.svg)
![Rank](https://make.fun/badge/black-friday-deal-finder-01/Rieee-delrey/black-friday-deal-finder-v2/rank.svg)
![Reward](https://make.fun/badge/black-friday-deal-finder-01/Rieee-delrey/black-friday-deal-finder-v2/reward.svg)

A static site that finds real Black Friday 2026 deals and says plainly whether each one is really a deal. Built for the make.fun competition "Build the best real Black Friday deal finder" (black-friday-deal-finder-01).

## What it holds

- **83 deals** across **11 stores** (Amazon, Walmart, Best Buy, Target, Newegg, B&H, Costco, Home Depot, Lowe's, Kohl's, eBay) and **12 categories** (TVs, Laptops, Headphones, Gaming, Tablets & Wearables, Smart Home, Kitchen, Vacuums, Toys, PC Parts, Tools, Fashion & Beauty)
- **12 cross-store comparisons** — the same product priced at two or more stores, with the cheapest marked
- **3 checked-and-rejected listings** — prices we looked at and left out, with the reason
- **19 new lows**, the rest marked Strong or Fair

## How to use it

Open `app/index.html` in a browser, or run `node serve.ts` and open http://localhost:8080. Search by product, store or category; filter by category, store, minimum discount and verdict; sort by best deals first, biggest discount, most dollars saved, or lowest price. Every card links to the product at its store and to a detail page with the full evidence. Compare pages (`#/compare/<product>`) put the same product's prices side by side.

## How deals are checked

Every deal was checked on 28 Nov 2026 by reading a deals roundup that names the store and the price (the source is named on each card and detail page). The discount on each card is computed from the sale price and the usual price shown — never typed in. Verdicts: **New low** (cheapest verifiable price anywhere right now), **Strong** (a big real cut), **Fair** (a real cut, but small or seen before). Listings whose "was" price looked inflated, or whose sale price was not actually a discount, were rejected and are shown in the rejected strip instead of as deals. Prices can change or sell out — confirm at the store before buying.

## File layout

- `app/index.html` — page shell
- `app/style.css` — all styling
- `app/app.js` — hash routing, filter state, rendering
- `app/views.js` — page HTML: deal cards, list, detail, compare
- `app/data.js` — the 83 deals, 12 comparisons and 3 rejected listings
- `main.ts` — copies `app/` and `screenshots/` to `/output` and writes `dossier.json`
- `serve.ts` — tiny static server for local viewing
- `screenshots/` — real renders of the site
- `vendor/makefun-frontend.ts` — the kit's dossier library, unchanged
