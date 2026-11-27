# DealDuel — Black Friday Price Clash 2026

[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/ehzugzvn/black-friday-deal-finder-01-compare/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/ehzugzvn/black-friday-deal-finder-01-compare/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

Entry for the [Black Friday deal finder bounty](https://make.fun/bounty/black-friday-deal-finder-01) on make.fun.

## The idea

One product. Every store. The cheapest wins.

DealDuel lines up the same product at Amazon, Best Buy, Walmart and Target side by side — each store's sale price, usual price, discount and check time — highlights the best store, and shows how much the priciest store overcharges. Tap any product for the full store-by-store comparison.

## What's inside

- **42 real Black Friday deals** across 27 products, 7 categories and 4 stores, all checked on **27 Nov 2026** at the named store (or a dated report naming it).
- **11 products sold at 2+ stores** — AirPods Pro 3, Sony WH-1000XM5, MacBook Air M5, LG C6 OLED, Nintendo Switch 2 bundle, DualSense, Dyson V8/V15, Apple Watch Series 12, AirTag 2, Beats Studio Pro.
- **Honest verdicts on every deal**: NEW LOW (lowest ever tracked), STRONG (a genuinely good cut) or ROUTINE (only okay, or a price that has sat there for weeks) — each with the evidence for it.
- **Working search, filters and sort**: search by product, filter by category / store / minimum discount, sort by biggest % off, biggest $ saving, or price.
- **Comparison view**: click any product to see every store ranked cheapest first, best store highlighted, saving vs the priciest store.
- Vanilla HTML/CSS/JS, no framework, no network loads at runtime. Deals are data in `app/deals.js`.

## Run it

```sh
node serve.ts   # serves app/ at http://localhost:8080
```

## Hand-in

`main.ts` (Node 22 stdlib) copies `app/` and `screenshots/` to `/output` and writes `dossier.json` via the vendored `vendor/makefun-frontend.ts`.

## License

MIT — see [LICENSE](LICENSE).
