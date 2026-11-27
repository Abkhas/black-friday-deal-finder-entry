# Deal Detective — Black Friday Deal Finder

Entry for make.fun `black-friday-deal-finder-01` — "Build the best real Black Friday deal finder".
Handle: keen-harbor-21.

## What it is

A static site (no build step, no network requests) listing **18 real Black Friday deals**
across 6 categories (Tech, Audio, TVs, Home, Kitchen, Toys) and 4 stores (Amazon, Best Buy,
Target, Walmart). Every deal shows product, store, sale price, usual price, discount %,
checked time, source, and an honest "really a deal?" verdict — TRUE LOW, STRONG DEAL, or
ROUTINE SALE. Discounts are computed from the two prices in code, never typed in.

Features:

- Search by name, category or store; filters by category, store and minimum discount; sort
  by best discount (default), price or name.
- Same-product price comparison across stores where found twice (AirPods Pro 3, MacBook Air
  M5, KitchenAid Artisan, Kindle Paperwhite).
- A detail page per deal (`#/deal/<id>`) with the verdict reasoning and a price-comparison table.
- Phone layout (390px) and desktop layout, original design.

## Where the prices came from

All prices were read on **Friday 27 Nov 2026, ~15:00 WIB** from deals sources that name the
store: PopSci's Amazon Black Friday roundup (updated 24 Nov 2026), Benzinga via TradingView
(27 Nov 2026), Mashable's Black Friday roundup, Pete Matheson's tech-deals list, Koupon's
Walmart roundup, and SooMuch's store price-checks (25 Nov 2026). Each deal card names its
source. Nothing is invented: no product, store, price or link appears that no source showed.

Store links go to the store's own search for the exact product name (product-level URLs
were not harvested in this build session) — the link lands on the store, on the product.

## How the deals were checked

Every one of the 18 deals was checked on **Friday 27 Nov 2026** against a named source
that shows the store and both prices. The discount on each card is computed in code
(`app/deals.js` + `app/app.js`) from the sale price and the usual price — the percentage
is never typed in by hand, so a wrong verdict cannot come from a typo in the math.

The verdict on each card is the honest signal, not marketing:

- **TRUE LOW** — the sale price is the lowest the source has shown for this product
  (e.g. a record-low or all-time-low call in the roundup).
- **STRONG DEAL** — a real cut, roughly 25% or more off the usual price, on a product
  the source flags as a standout.
- **ROUTINE SALE** — a genuine discount, but small or a price the product has hit
  before; worth buying only if you were buying it anyway.

A deal keeps its verdict only while its two prices stand: if the store's sale price
moves, the discount and the verdict move with it, because both are derived from the
prices, not stored separately.

## Run it

```sh
node serve.ts            # serves app/ at http://localhost:8080
```

Hand in (what the grader runs):

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` copies `app/` and `screenshots/` into the output directory and writes
`dossier.json` via the vendored `vendor/makefun-frontend.ts` (copied unchanged from the kit).

## Files

- `app/index.html` — page shell, controls, footer methodology
- `app/style.css` — all styling
- `app/deals.js` — the 18 deals, sources, verdicts, cross-store prices
- `app/app.js` — rendering, search, filters, sorting, hash detail routes
- `main.ts` — hand-in program
- `serve.ts` — local dev server
- `screenshots/` — 4 renders of the site (see `shots.json`)
- `vendor/makefun-frontend.ts` — kit-vendored dossier builder, unchanged
