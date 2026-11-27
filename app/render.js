// render.js — turns grouped deals into product cards.
// Every card shows the best price, every store's row, the verdict badge,
// the check time and the store link. No placeholder content anywhere.

import { CHECKED_LABEL } from "./deals.js";
import { discountPct, money, saving } from "./filters.js";

const ICONS = {
  "Audio": "🎧",
  "TVs": "📺",
  "Laptops & Tablets": "💻",
  "Gaming": "🎮",
  "Home & Kitchen": "🏠",
  "Wearables": "⌚",
  "Accessories": "🔌",
};

function badge(deal) {
  const cls = deal.verdict === "NEW LOW" ? "newlow" : deal.verdict === "STRONG" ? "strong" : "routine";
  return `<span class="badge ${cls}">${deal.verdict}</span>`;
}

function storeRow(deal, isWinner) {
  return `<div class="store-row${isWinner ? " winner" : ""}">
    <span class="store-name">${deal.store}${isWinner ? " ★ best" : ""}</span>
    <span class="price">${money(deal.sale)}<span class="usual">usual ${money(deal.usual)}</span></span>
    <span class="meta">${discountPct(deal)}% off · save ${money(saving(deal))} · ${badge(deal)}
      <a href="${deal.link}" target="_blank" rel="noopener">Visit ${deal.store} ↗</a><br>
      ${CHECKED_LABEL} · Source: ${deal.source}</span>
  </div>`;
}

export function renderGrid(gridEl, groups, onCompare) {
  gridEl.innerHTML = "";
  if (groups.length === 0) {
    gridEl.innerHTML = `<div class="empty">No deals match that search or filter. Try clearing the search box or picking “All categories”.</div>`;
    return;
  }
  for (const g of groups) {
    const card = document.createElement("article");
    card.className = "card" + (g.multi ? " best-pick" : "");
    const best = g.best;
    const extra = g.multi
      ? `<p class="single-note">Also at ${g.rows.slice(1).map((r) => r.store + " " + money(r.sale)).join(" · ")} — tap Compare to see all ${g.rows.length} stores.</p>`
      : `<p class="single-note">Only at ${best.store} in this round-up — no other store we checked beats it.</p>`;
    card.innerHTML = `
      <div class="card-head">
        <span class="icon" aria-hidden="true">${ICONS[g.category] || "🏷️"}</span>
        <div><h3>${g.product}</h3><span class="cat">${g.category}</span></div>
      </div>
      <p class="best-line">Best price <b>${money(best.sale)}</b>
        <span class="usual">usual ${money(best.usual)}</span>
        <span class="pct">−${discountPct(best)}%</span></p>
      <p class="best-store">★ Best at ${best.store} — save ${money(saving(best))} vs usual</p>
      <div class="store-rows">${g.rows.map((r) => storeRow(r, r === best)).join("")}</div>
      ${extra}
      <button class="compare-btn" type="button">Compare all ${g.rows.length} store${g.rows.length > 1 ? "s" : ""} →</button>`;
    card.querySelector(".compare-btn").addEventListener("click", () => onCompare(g));
    gridEl.appendChild(card);
  }
}
