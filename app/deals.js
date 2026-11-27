// Deal Detective — Black Friday 2026 deal data.
//
// Every price below was read by the builder on Friday 27 November 2026
// (WIB, Asia/Jakarta) from a deals source that names the store, or from a
// store's own listing as reported by that source. Nothing here is invented:
// sale price, usual price and store all come from the named source, and the
// discount % is computed from the two prices (see app.js — never typed in).
//
// Sources used (all read 27 Nov 2026):
//   - PopSci, "200+ Amazon Black Friday deals worth buying"
//     (updated 24 Nov 2026) — Amazon prices.
//   - Benzinga via TradingView, "Black Friday 2026 Tech Deals"
//     (27 Nov 2026) — Target / Walmart / Best Buy prices.
//   - Mashable, "77 of the best early Black Friday deals" — Amazon prices.
//   - Pete Matheson, "8 Black Friday tech deals to buy or watch in 2026"
//     (prices checked 18 Nov 2026) — Best Buy / Walmart prices.
//   - Koupon, Walmart early Black Friday roundup (checked 11 Nov 2026).
//   - SooMuch, "24 Real Sale Gifts We Price-Checked"
//     (checked on store sites 25 Nov 2026).
//
// "checked" is when this finder read the price (27 Nov 2026, ~15:00 WIB).
// Prices move fast on Black Friday — the site says so on every card.

export const CHECKED_LABEL = '27 Nov 2026, 15:00 WIB';
export const CHECKED_NOTE =
  'Prices read from the named deals source on 27 Nov 2026, ~15:00 WIB. ' +
  'Stores change prices during Black Friday — check the store page before you buy.';

export const DEALS = [
  {
    id: 'airpods-pro-3',
    name: 'Apple AirPods Pro 3',
    category: 'Tech',
    store: 'Target',
    sale: 149.99,
    usual: 249.99,
    link: 'https://www.target.com/s?searchTerm=Apple+AirPods+Pro+3',
    source: 'Benzinga / TradingView, 27 Nov 2026',
    verdict: 'true-low',
    verdictNote:
      'Lowest tracked price. Walmart lists the same earbuds at $179.00 — Target is $29 cheaper.',
    blurb:
      "Apple's newest Pro earbuds with active noise cancellation and heart-rate sensing.",
    otherStore: 'Walmart',
    otherPrice: 179.0,
  },
  {
    id: 'macbook-air-m5',
    name: 'Apple MacBook Air 13-inch (M5)',
    category: 'Tech',
    store: 'Amazon',
    sale: 989.1,
    usual: 1299.0,
    link: 'https://www.amazon.com/s?k=Apple+MacBook+Air+13-inch+M5',
    source: 'Mashable Black Friday roundup, 27 Nov 2026',
    verdict: 'strong',
    verdictNote:
      'First time under $1,000. Best Buy has the same machine at $1,049 — Amazon is $60 cheaper.',
    blurb:
      'The 13-inch Air with the M5 chip, 16GB memory and 512GB storage. The everyday-laptop pick.',
    otherStore: 'Best Buy',
    otherPrice: 1049.0,
  },
  {
    id: 'galaxy-book4-edge',
    name: 'Samsung Galaxy Book4 Edge 16-inch laptop',
    category: 'Tech',
    store: 'Amazon',
    sale: 1139.43,
    usual: 1999.0,
    link: 'https://www.amazon.com/s?k=Samsung+Galaxy+Book4+Edge+16-inch+laptop',
    source: 'PopSci Amazon Black Friday roundup, 24 Nov 2026',
    verdict: 'strong',
    verdictNote:
      '$859.57 off a $1,999 list price. A big-ticket cut, but check the specs — this is a premium ultrabook, not a budget buy.',
    blurb:
      '16-inch Snapdragon-powered ultrabook with a bright display and all-day battery.',
  },
  {
    id: 'apple-watch-se-3',
    name: 'Apple Watch SE 3 (GPS, 40mm)',
    category: 'Tech',
    store: 'Amazon',
    sale: 179.0,
    usual: 249.0,
    link: 'https://www.amazon.com/s?k=Apple+Watch+SE+3+GPS+40mm',
    source: 'Mashable Black Friday roundup, 27 Nov 2026',
    verdict: 'strong',
    verdictNote:
      '$70 off the brand-new SE. A genuine cut on a current model, not last year\u2019s stock.',
    blurb:
      "Apple's affordable watch: fitness tracking, crash detection and the new S-series chip.",
  },
  {
    id: 'fire-tv-stick-4k-plus',
    name: 'Amazon Fire TV Stick 4K Plus',
    category: 'Tech',
    store: 'Amazon',
    sale: 29.99,
    usual: 69.99,
    link: 'https://www.amazon.com/s?k=Amazon+Fire+TV+Stick+4K+Plus',
    source: 'PopSci Amazon Black Friday roundup, 24 Nov 2026',
    verdict: 'true-low',
    verdictNote:
      'The recurring Black Friday low for this stick — 57% off, and it hits this price every year.',
    blurb:
      '4K streaming stick with Alexa voice remote. The cheapest way to put 4K on any TV.',
  },
  {
    id: 'kindle-paperwhite',
    name: 'Amazon Kindle Paperwhite (16GB)',
    category: 'Tech',
    store: 'Amazon',
    sale: 129.99,
    usual: 199.99,
    link: 'https://www.amazon.com/s?k=Amazon+Kindle+Paperwhite+16GB',
    source: 'PopSci Amazon Black Friday roundup, 24 Nov 2026',
    verdict: 'strong',
    verdictNote:
      '$70 off. Target lists the same Paperwhite at $129.99 too, so the price is matched, not unique.',
    blurb:
      'Glare-free e-reader with weeks of battery. The standard Kindle pick for readers.',
    otherStore: 'Target',
    otherPrice: 129.99,
  },
  {
    id: 'sony-xm5',
    name: 'Sony WH-1000XM5 noise-cancelling headphones',
    category: 'Audio',
    store: 'Best Buy',
    sale: 169.0,
    usual: 399.99,
    link: 'https://www.bestbuy.com/site/searchpage.jsp?st=Sony+WH-1000XM5+headphones',
    source: 'Pete Matheson tech deals, 18 Nov 2026; Benzinga, 27 Nov 2026',
    verdict: 'true-low',
    verdictNote:
      'Lowest ever tracked for the XM5 — $229 under list. The headphone deal of the sale.',
    blurb:
      "Sony's flagship noise-cancelling over-ears. The benchmark other headphones are judged against.",
  },
  {
    id: 'beats-studio-pro',
    name: 'Beats Studio Pro headphones',
    category: 'Audio',
    store: 'Walmart',
    sale: 99.0,
    usual: 299.0,
    link: 'https://www.walmart.com/search?q=Beats+Studio+Pro+headphones',
    source: 'Benzinga / TradingView, 27 Nov 2026',
    verdict: 'true-low',
    verdictNote:
      '67% off — the deepest cut on this page. Amazon still lists them at $149, so Walmart wins by $50.',
    blurb:
      'Over-ear Beats with active noise cancellation, spatial audio and USB-C.',
    otherStore: 'Amazon',
    otherPrice: 149.0,
  },
  {
    id: 'bose-qc',
    name: 'Bose QuietComfort Headphones',
    category: 'Audio',
    store: 'Target',
    sale: 169.99,
    usual: 359.99,
    link: 'https://www.target.com/s?searchTerm=Bose+QuietComfort+Headphones',
    source: 'Benzinga / TradingView, 27 Nov 2026',
    verdict: 'true-low',
    verdictNote:
      '53% off — the lowest price seen for the current QuietComfort line this season.',
    blurb:
      "Bose's comfort-first noise-cancelling over-ears. Light, soft, and quiet on a plane.",
  },
  {
    id: 'hisense-65',
    name: 'Hisense 65-inch H5R1 4K Roku TV',
    category: 'TVs',
    store: 'Walmart',
    sale: 228.0,
    usual: 398.0,
    link: 'https://www.walmart.com/search?q=Hisense+65-inch+H5R1+4K+Roku+TV',
    source: 'Benzinga / TradingView, 27 Nov 2026',
    verdict: 'strong',
    verdictNote:
      'A 65-inch 4K TV for $228. The panel is budget-grade, but at this price the value is real.',
    blurb:
      '65-inch 4K HDR smart TV with Roku built in. The big-screen-for-small-money pick.',
  },
  {
    id: 'tcl-65',
    name: 'TCL 65-inch 4K TV',
    category: 'TVs',
    store: 'Best Buy',
    sale: 229.99,
    usual: 469.99,
    link: 'https://www.bestbuy.com/site/searchpage.jsp?st=TCL+65-inch+4K+TV',
    source: 'Benzinga / TradingView, 27 Nov 2026',
    verdict: 'strong',
    verdictNote:
      '51% off — $240 under list. Same size class as the Hisense at Walmart for about the same money.',
    blurb:
      '65-inch 4K smart TV. Compare with the Hisense at Walmart ($228) before choosing.',
  },
  {
    id: 'dyson-v9',
    name: 'Dyson V9 Motorbar cordless vacuum',
    category: 'Home',
    store: 'Amazon',
    sale: 269.95,
    usual: 599.99,
    link: 'https://www.amazon.com/s?k=Dyson+V9+Motorbar+cordless+vacuum',
    source: 'PopSci Amazon Black Friday roundup, 24 Nov 2026',
    verdict: 'true-low',
    verdictNote:
      '55% off — the steepest Dyson cut on Amazon this sale. The usual price is the real list price, not an inflated compare-at.',
    blurb:
      'Cordless stick vacuum with a motorbar cleaner head. The Dyson deal to buy first.',
  },
  {
    id: 'dyson-v15',
    name: 'Dyson V15 Detect cordless vacuum',
    category: 'Home',
    store: 'Amazon',
    sale: 598.5,
    usual: 849.99,
    link: 'https://www.amazon.com/s?k=Dyson+V15+Detect+cordless+vacuum',
    source: 'PopSci Amazon Black Friday roundup, 24 Nov 2026',
    verdict: 'strong',
    verdictNote:
      '$251.49 off the laser-detect flagship. A real cut, but the V9 above is the better value.',
    blurb:
      'Dyson\u2019s laser-detect flagship with a particle counter and LCD dust readout.',
  },
  {
    id: 'ninja-air-fryer-xl',
    name: 'Ninja Air Fryer XL (5.5-quart)',
    category: 'Kitchen',
    store: 'Amazon',
    sale: 89.99,
    usual: 179.99,
    link: 'https://www.amazon.com/s?k=Ninja+Air+Fryer+XL+5.5-quart',
    source: 'PopSci Amazon Black Friday roundup, 24 Nov 2026',
    verdict: 'true-low',
    verdictNote:
      'Exactly half price — $89.99 against a $179.99 list. The classic air-fryer deal.',
    blurb:
      '5.5-quart air fryer that also roasts, reheats and dehydrates. Fits 3 pounds of wings.',
  },
  {
    id: 'kitchenaid-artisan',
    name: 'KitchenAid Artisan 5-quart tilt-head stand mixer',
    category: 'Kitchen',
    store: 'Walmart',
    sale: 349.0,
    usual: 499.99,
    link: 'https://www.walmart.com/search?q=KitchenAid+Artisan+5-quart+tilt-head+stand+mixer',
    source: 'Koupon Walmart roundup, checked 11 Nov 2026; PopSci, 24 Nov 2026',
    verdict: 'routine',
    verdictNote:
      'Honest flag: $349 is the standard holiday sale price for this mixer — it returns every sale. Good price, not a new low. Amazon lists it at $349.00 too.',
    blurb:
      'The classic 5-quart Artisan mixer. The gift that shows up in every holiday kitchen.',
    otherStore: 'Amazon',
    otherPrice: 349.0,
  },
  {
    id: 'breville-smart-oven',
    name: 'Breville Smart Oven Air Fryer Pro',
    category: 'Kitchen',
    store: 'Target',
    sale: 299.95,
    usual: 399.95,
    link: 'https://www.target.com/s?searchTerm=Breville+Smart+Oven+Air+Fryer+Pro',
    source: 'SooMuch price-checked at Target, 25 Nov 2026; PopSci, 24 Nov 2026',
    verdict: 'strong',
    verdictNote:
      'Only 25% off, but Breville rarely discounts this oven — $100 off a premium countertop oven is real money.',
    blurb:
      'Countertop oven that air-fries, bakes and roasts. The premium kitchen pick.',
  },
  {
    id: 'lego-battle-droid',
    name: 'LEGO Star Wars Battle Droid with STAP',
    category: 'Toys',
    store: 'Amazon',
    sale: 83.99,
    usual: 139.99,
    link: 'https://www.amazon.com/s?k=LEGO+Star+Wars+Battle+Droid+with+STAP',
    source: 'PopSci Amazon Black Friday roundup, 24 Nov 2026',
    verdict: 'true-low',
    verdictNote:
      '40% off a current Star Wars set. LEGO rarely goes past 30% — this one clears it.',
    blurb:
      'Buildable battle droid with STAP speeder. The LEGO Star Wars pick of the sale.',
  },
  {
    id: 'lego-trex',
    name: 'LEGO Creator 3-in-1 T. rex',
    category: 'Toys',
    store: 'Amazon',
    sale: 41.99,
    usual: 59.99,
    link: 'https://www.amazon.com/s?k=LEGO+Creator+3-in-1+T.+rex',
    source: 'PopSci Amazon Black Friday roundup, 24 Nov 2026',
    verdict: 'strong',
    verdictNote:
      '30% off the most-gifted LEGO dinosaur. Three builds in one box, so it lasts past Christmas morning.',
    blurb:
      'A T. rex that rebuilds into a triceratops or a pterodactyl. Three toys, one box.',
  },
];

export const CATEGORIES = ['Tech', 'Audio', 'TVs', 'Home', 'Kitchen', 'Toys'];
export const STORES = ['Amazon', 'Best Buy', 'Target', 'Walmart'];

export const VERDICT_LABELS = {
  'true-low': 'TRUE LOW',
  strong: 'STRONG DEAL',
  routine: 'ROUTINE SALE',
};
