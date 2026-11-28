// True Price — honesty signals and value scoring. One job: turn a deal's
// numbers into a verdict a shopper can trust, and rank deals by value.
export const SIGNALS = {
  "NEW LOW": { label: "NEW LOW", note: "Lowest price we have tracked" },
  STRONG: { label: "STRONG DEAL", note: "A real cut on a current model" },
  ROUTINE: { label: "ROUTINE SALE", note: "A small cut; it has sold near this before" },
  INFLATED: { label: "INFLATED", note: "Priced above its launch price — skip it" },
};

export function signalOf(deal) {
  return SIGNALS[deal.sig] || SIGNALS.STRONG;
}

// Value score: dollars saved weighted by how deep the cut is. Big-ticket
// record lows rise to the top; small routine cuts stay at the bottom.
export function valueScore(deal) {
  return deal.save * deal.pct;
}

export function topByValue(deals, n) {
  return [...deals].sort((a, b) => valueScore(b) - valueScore(a)).slice(0, n);
}

export function money(n) {
  return "$" + n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

export function totalSavings(deals) {
  return deals.reduce((s, d) => s + d.save, 0);
}

export function signalCounts(deals) {
  const counts = { "NEW LOW": 0, STRONG: 0, ROUTINE: 0, INFLATED: 0 };
  for (const d of deals) if (counts[d.sig] !== undefined) counts[d.sig]++;
  return counts;
}
