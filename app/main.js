// main.js — wires search, filters, sort and the comparison view together.
// Reads the URL hash on load so a filtered view can be linked and screenshotted:
//   #/search/airpods   #/compare/airpods-pro-3-amazon   #/category/Audio

import { DEALS, STORES, CATEGORIES } from "./deals.js";
import { applyFilters, groupByProduct, sortGroups, discountPct, saving } from "./filters.js";
import { renderGrid } from "./render.js";
import { openComparison, closeComparison } from "./compare.js";

const grid = document.getElementById("grid");
const searchEl = document.getElementById("search");
const catEl = document.getElementById("filter-category");
const storeEl = document.getElementById("filter-store");
const discEl = document.getElementById("filter-discount");
const sortEl = document.getElementById("sort");
const resultLine = document.getElementById("result-line");

function fillSelect(el, values) {
  el.innerHTML = `<option value="All">All ${el === catEl ? "categories" : "stores"}</option>` +
    values.map((v) => `<option value="${v}">${v}</option>`).join("");
}
fillSelect(catEl, CATEGORIES);
fillSelect(storeEl, STORES);

function currentFilters() {
  return {
    query: searchEl.value,
    category: catEl.value === "All" ? "" : catEl.value,
    store: storeEl.value === "All" ? "" : storeEl.value,
    minDiscount: Number(discEl.value) || 0,
  };
}

function refresh() {
  const filtered = applyFilters(DEALS, currentFilters());
  const groups = sortGroups(groupByProduct(filtered), sortEl.value);
  renderGrid(grid, groups, openComparison);
  const shown = filtered.length;
  const parts = [];
  if (currentFilters().query) parts.push(`matching “${currentFilters().query}”`);
  if (currentFilters().category) parts.push(`in ${currentFilters().category}`);
  if (currentFilters().store) parts.push(`at ${currentFilters().store}`);
  if (currentFilters().minDiscount) parts.push(`${currentFilters().minDiscount}% off or more`);
  resultLine.textContent = shown === DEALS.length
    ? `Showing all ${shown} deals across ${groups.length} products — sorted by ${sortEl.selectedOptions[0].textContent.replace("Sort: ", "")}.`
    : `Showing ${shown} of ${DEALS.length} deals across ${groups.length} products${parts.length ? " " + parts.join(", ") : ""}.`;
}

for (const el of [searchEl, catEl, storeEl, discEl, sortEl]) {
  el.addEventListener("input", refresh);
  el.addEventListener("change", refresh);
}
document.getElementById("compare-close").addEventListener("click", closeComparison);
document.getElementById("compare-overlay").addEventListener("click", (e) => {
  if (e.target.id === "compare-overlay") closeComparison();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeComparison();
});

// Hero stats
const groups = groupByProduct(DEALS);
const multi = groups.filter((g) => g.multi).length;
const biggest = Math.max(...DEALS.map(saving));
document.getElementById("stat-deals").textContent = DEALS.length;
document.getElementById("stat-deals-2").textContent = DEALS.length;
document.getElementById("stat-stores").textContent = STORES.length;
document.getElementById("stat-products").textContent = groups.length;
document.getElementById("stat-multi").textContent = multi;
document.getElementById("stat-best").textContent = "$" + biggest.toFixed(0);

// Hash routes for deep links and screenshots
function applyHash() {
  const hash = decodeURIComponent(location.hash || "");
  const mSearch = hash.match(/^#\/search\/(.+)$/);
  const mCat = hash.match(/^#\/category\/(.+)$/);
  const mCompare = hash.match(/^#\/compare\/(.+)$/);
  if (mSearch) { searchEl.value = mSearch[1]; }
  if (mCat) { catEl.value = mCat[1]; }
  refresh();
  if (mCompare) {
    const deal = DEALS.find((d) => d.id === mCompare[1]);
    if (deal) openComparison(groupByProduct(DEALS.filter((d) => d.product === deal.product))[0]);
  }
}
window.addEventListener("hashchange", applyHash);
applyHash();
