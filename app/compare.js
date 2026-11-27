// compare.js — the store-by-store comparison view.
// Opens an overlay for one product: every store ranked cheapest first,
// the best store highlighted, and the saving against the priciest store.

import { CHECKED_LABEL } from "./deals.js";
import { discountPct, money, saving } from "./filters.js";

export function openComparison(group) {
  const overlay = document.getElementById("compare-overlay");
  const title = document.getElementById("compare-title");
  const sub = document.getElementById("compare-sub");
  const rowsEl = document.getElementById("compare-rows");
  const note = document.getElementById("compare-note");

  title.textContent = group.product;
  const spread = Math.round((group.worst.sale - group.best.sale) * 100) / 100;
  sub.textContent = group.category + " · " + group.rows.length +
    (group.rows.length > 1 ? " stores compared" : " store checked") +
    " · " + CHECKED_LABEL;

  rowsEl.innerHTML = group.rows.map((d, i) => {
    const vsWorst = Math.round((group.worst.sale - d.sale) * 100) / 100;
    const saveLine = i === 0
      ? `<span class="save">★ BEST — ${money(vsWorst)} cheaper than ${group.worst.store}</span>`
      : vsWorst === 0
        ? `<span class="save">priciest of the ${group.rows.length} stores</span>`
        : `<span class="save">saves ${money(vsWorst)} vs ${group.worst.store}</span>`;
    return `<div class="compare-row${i === 0 ? " winner" : ""}">
      <span class="store-name">${i + 1}. ${d.store}${i === 0 ? " ★ BEST" : ""}</span>
      <span class="store-price">${money(d.sale)}<span class="usual">usual ${money(d.usual)}</span></span>
      ${saveLine}
      <p class="why">${d.verdict}: ${d.why}</p>
      <span class="meta">${discountPct(d)}% off · save ${money(saving(d))} vs usual ·
        <a href="${d.link}" target="_blank" rel="noopener">Visit ${d.store} ↗</a><br>
        ${CHECKED_LABEL} · Source: ${d.source}</span>
    </div>`;
  }).join("");

  note.textContent = group.rows.length > 1
    ? `Bottom line: ${group.best.store} wins at ${money(group.best.sale)} — buying there instead of ${group.worst.store} (${money(group.worst.sale)}) saves ${money(spread)}.`
    : `Only ${group.best.store} carries this deal in our round-up, at ${money(group.best.sale)} (${discountPct(group.best)}% off usual ${money(group.best.usual)}).`;

  overlay.hidden = false;
  document.getElementById("compare-close").focus();
}

export function closeComparison() {
  document.getElementById("compare-overlay").hidden = true;
}
