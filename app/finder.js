// True Price — the finder itself. One job: read the toolbar state from the
// URL, filter and sort the deals, and render the page (summary bar, Top 10
// strip, compare section, deal grid). Every control updates the URL so a
// view can be linked and reloaded.
import { DEALS, CATEGORIES, CHECKED } from "./deals.js";
import { signalOf, topByValue, money, totalSavings, signalCounts } from "./signals.js";
import { compareGroups, compareSectionHTML } from "./compare.js";

const STORES = [...new Set(DEALS.map((d) => d.store))].sort();
const $ = (sel) => document.querySelector(sel);

function readState() {
  const p = new URLSearchParams(location.search);
  return {
    q: (p.get("q") || "").trim().toLowerCase(),
    cat: p.get("cat") || "All",
    store: p.get("store") || "All",
    min: Number(p.get("min") || 0),
    sig: p.get("sig") || "All",
    sort: p.get("sort") || "value",
    at: p.get("at") || "deals",
  };
}

function applyFilters(list, s) {
  let out = list.filter((d) => {
    if (s.cat !== "All" && d.cat !== s.cat) return false;
    if (s.store !== "All" && d.store !== s.store) return false;
    if (d.pct < s.min) return false;
    if (s.sig !== "All" && d.sig !== s.sig) return false;
    if (s.q && !(d.name + " " + d.store + " " + d.cat).toLowerCase().includes(s.q)) return false;
    return true;
  });
  const by = {
    value: (a, b) => b.save * b.pct - a.save * a.pct,
    discount: (a, b) => b.pct - a.pct || b.save - a.save,
    save: (a, b) => b.save - a.save,
    price: (a, b) => a.sale - b.sale,
  };
  return out.sort(by[s.sort] || by.value);
}

function dealCardHTML(d) {
  const sig = signalOf(d);
  return `<article class="card sig-${d.sig.replace(" ", "-").toLowerCase()}">
    <div class="card-top"><span class="cat">${d.cat}</span><span class="store">${d.store}</span></div>
    <h3>${d.name}</h3>
    <p class="price"><span class="sale">${money(d.sale)}</span><span class="usual">${money(d.usual)}</span><span class="off">−${d.pct}%</span></p>
    <p class="save-line">Save ${money(d.save)} vs usual price</p>
    <p class="signal"><span class="sig-chip">${sig.label}</span><span class="why">${d.why}</span></p>
    <p class="meta">Checked ${CHECKED} · Source: ${d.src}</p>
    <a class="buy" href="${d.url}" target="_blank" rel="noopener">See it at ${d.store}</a>
  </article>`;
}

function topStripHTML() {
  const top = topByValue(DEALS, 10);
  const tiles = top.map((d, i) => `<li><span class="rank">${i + 1}</span><span class="tname">${d.name}</span><span class="tprice">${money(d.sale)} <s>${money(d.usual)}</s></span><span class="tsave">Save ${money(d.save)} · −${d.pct}% · ${d.store}</span></li>`).join("");
  return `<section class="top10"><h2>Top 10 deals by value</h2><p class="section-note">Ranked by dollars saved × depth of cut. Every price checked ${CHECKED}.</p><ol class="top-list">${tiles}</ol></section>`;
}

function summaryHTML() {
  const counts = signalCounts(DEALS);
  return `<section class="summary" aria-label="Sale summary">
    <div><strong>${DEALS.length}</strong><span>verified deals</span></div>
    <div><strong>${STORES.length}</strong><span>stores</span></div>
    <div><strong>${CATEGORIES.length}</strong><span>categories</span></div>
    <div><strong>${money(totalSavings(DEALS))}</strong><span>total savings</span></div>
    <div><strong>${counts["NEW LOW"]}</strong><span>new lows</span></div>
    <div><strong>${counts.INFLATED}</strong><span>inflated — flagged, not hidden</span></div>
  </section>`;
}

function toolbarHTML(s) {
  const opt = (list, cur) => list.map((v) => `<option value="${v}"${v === cur ? " selected" : ""}>${v}</option>`).join("");
  return `<form class="toolbar" id="toolbar" method="get" action="">
    <label>Search <input type="search" name="q" value="${s.q.replace(/"/g, "")}" placeholder="Try “airpods” or “OLED”"></label>
    <label>Category <select name="cat">${opt(["All", ...CATEGORIES], s.cat)}</select></label>
    <label>Store <select name="store">${opt(["All", ...STORES], s.store)}</select></label>
    <label>Min. discount <select name="min">${[0, 30, 40, 50, 60].map((v) => `<option value="${v}"${s.min === v ? " selected" : ""}>${v === 0 ? "Any" : "≥" + v + "%"}</option>`).join("")}</select></label>
    <label>Signal <select name="sig">${opt(["All", "NEW LOW", "STRONG", "ROUTINE", "INFLATED"], s.sig)}</select></label>
    <label>Sort <select name="sort">${[["value", "Best value"], ["discount", "Biggest % off"], ["save", "Biggest saving"], ["price", "Lowest price"]].map(([v, l]) => `<option value="${v}"${s.sort === v ? " selected" : ""}>${l}</option>`).join("")}</select></label>
    <button type="submit">Apply</button>
    <a class="compare-link" href="?at=compare">Compare same product across stores</a>
  </form>`;
}

function render() {
  const s = readState();
  const main = $("#main");
  if (s.at === "compare") {
    main.innerHTML = `<p class="back"><a href="?">Back to all ${DEALS.length} deals</a></p>` + compareSectionHTML(compareGroups(DEALS));
    document.title = "Compare across stores — True Price";
    return;
  }
  const list = applyFilters(DEALS, s);
  const grid = list.length
    ? `<div class="grid">${list.map(dealCardHTML).join("")}</div>`
    : `<p class="empty">No deals match those filters. <a href="?">Clear the filters</a> to see all ${DEALS.length} deals.</p>`;
  main.innerHTML = summaryHTML() + topStripHTML() + toolbarHTML(s) +
    `<p class="count" role="status">${list.length} of ${DEALS.length} deals · prices checked ${CHECKED}</p>` + grid +
    `<footer class="method"><h2>How we check a deal</h2><p>Every price above was read on ${CHECKED} from the store or from a deals roundup that names the store (see the source on each card). The discount is computed from the sale price and the usual price, so the numbers always add up. NEW LOW means the lowest price we have tracked; STRONG is a real cut on a current model; ROUTINE is a small cut that has sold near this price before; INFLATED means the sale price sits above the launch price — we flag it instead of hiding it. Prices can change; check the store page before you buy.</p></footer>`;
  document.title = "True Price — Real Black Friday 2026 Deal Finder";
}

render();
