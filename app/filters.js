// filters.js — search + category/store/discount filters + sorting.
// Pure functions over the deal list so the UI and the tests share one truth.

export function discountPct(deal) {
  return Math.round((1 - deal.sale / deal.usual) * 100);
}

export function saving(deal) {
  return Math.round((deal.usual - deal.sale) * 100) / 100;
}

export function money(n) {
  return "$" + n.toFixed(2).replace(/\.00$/, "");
}

export function groupByProduct(deals) {
  const map = new Map();
  for (const d of deals) {
    if (!map.has(d.product)) map.set(d.product, []);
    map.get(d.product).push(d);
  }
  return [...map.entries()].map(([product, rows]) => {
    const sorted = [...rows].sort((a, b) => a.sale - b.sale);
    return {
      product,
      category: rows[0].category,
      rows: sorted,
      best: sorted[0],
      worst: sorted[sorted.length - 1],
      multi: rows.length > 1,
    };
  });
}

export function applyFilters(deals, { query, category, store, minDiscount }) {
  const q = (query || "").trim().toLowerCase();
  return deals.filter((d) => {
    if (q && !(d.product + " " + d.store + " " + d.category).toLowerCase().includes(q)) return false;
    if (category && category !== "All" && d.category !== category) return false;
    if (store && store !== "All" && d.store !== store) return false;
    if (minDiscount && discountPct(d) < minDiscount) return false;
    return true;
  });
}

export function sortGroups(groups, mode) {
  const g = [...groups];
  if (mode === "discount") g.sort((a, b) => discountPct(b.best) - discountPct(a.best));
  else if (mode === "saving") g.sort((a, b) => saving(b.best) - saving(a.best));
  else if (mode === "price-low") g.sort((a, b) => a.best.sale - b.best.sale);
  else if (mode === "price-high") g.sort((a, b) => b.best.sale - a.best.sale);
  return g;
}
