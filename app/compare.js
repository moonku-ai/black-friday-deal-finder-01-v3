// True Price — cross-store compare. One job: group the deals that sell the
// same product at two or more stores and pick the cheapest store per group.
import { money } from "./signals.js";

export function compareGroups(deals) {
  const byKey = new Map();
  for (const d of deals) {
    if (!d.key) continue;
    if (!byKey.has(d.key)) byKey.set(d.key, []);
    byKey.get(d.key).push(d);
  }
  const groups = [];
  for (const [key, rows] of byKey) {
    if (rows.length < 2) continue;
    const sorted = [...rows].sort((a, b) => a.sale - b.sale);
    groups.push({ key, name: rows[0].name, rows: sorted, cheapest: sorted[0] });
  }
  groups.sort((a, b) => b.cheapest.save - a.cheapest.save);
  return groups;
}

export function compareSectionHTML(groups) {
  if (!groups.length) return "";
  const cards = groups.map((g) => {
    const rows = g.rows.map((d) => {
      const cheapest = d === g.cheapest;
      const gap = cheapest ? "" : ` <span class="gap">+${money(d.sale - g.cheapest.sale)}</span>`;
      return `<li class="${cheapest ? "cheapest" : ""}"><span class="cstore">${d.store}</span><span class="cprice">${money(d.sale)}</span>${cheapest ? '<span class="ctag">Cheapest</span>' : gap}<span class="csave">${d.pct}% off</span></li>`;
    }).join("");
    return `<article class="compare-card"><h3>${g.name}</h3><ul>${rows}</ul><p class="cverdict">Best price: <strong>${g.cheapest.store} at ${money(g.cheapest.sale)}</strong> — save ${money(g.cheapest.save)} vs usual.</p></article>`;
  }).join("");
  return `<section class="compare" id="compare"><h2>Same product, different store — compare</h2><p class="section-note">${groups.length} products sold at 2–3 stores. The cheapest store is marked on each one.</p><div class="compare-grid">${cards}</div></section>`;
}
