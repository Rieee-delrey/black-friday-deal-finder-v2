// Page HTML for Deal Beacon, built from the deal data in data.js.
// Every value is escaped before it goes into the page.
import { DEALS, COMPARES, REJECTED, CHECKED, STORES, CATEGORIES } from './data.js';

export const esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
export const usd = (n) => { const r = Math.round(n * 100) / 100; return '$' + r.toLocaleString('en-US', { minimumFractionDigits: Number.isInteger(r) ? 0 : 2, maximumFractionDigits: 2 }); };
export const pctOff = (d) => Math.round((1 - d.p / d.w) * 100);
export const saved = (d) => d.w - d.p;
export const verdictLabel = (v) => (v === 'NEW LOW' ? 'New low' : v === 'STRONG' ? 'Strong deal' : 'Fair deal');
export const verdictClass = (v) => (v === 'NEW LOW' ? 'newlow' : v === 'STRONG' ? 'strong' : 'fair');
const byId = (id) => DEALS.find((d) => d.i === id);
const compareFor = (deal) => COMPARES.find((c) => c.ids.includes(deal.i));

export function sortDeals(list, sort) {
  const a = [...list];
  if (sort === 'discount') a.sort((x, y) => pctOff(y) - pctOff(x) || saved(y) - saved(x));
  else if (sort === 'saved') a.sort((x, y) => saved(y) - saved(x));
  else if (sort === 'price') a.sort((x, y) => x.p - y.p);
  else a.sort((x, y) => ({ 'NEW LOW': 0, STRONG: 1, FAIR: 2 })[x.v] - ({ 'NEW LOW': 0, STRONG: 1, FAIR: 2 })[y.v] || pctOff(y) - pctOff(x));
  return a;
}

export function filterDeals(q, cat, store, minOff, verdict) {
  const query = q.trim().toLowerCase();
  return DEALS.filter((d) =>
    (query === '' || `${d.t} ${d.s} ${d.c}`.toLowerCase().includes(query)) &&
    (cat === '' || d.c === cat) &&
    (store === '' || d.s === store) &&
    (minOff === 0 || pctOff(d) >= minOff) &&
    (verdict === '' || d.v === verdict));
}

export function card(d) {
  const cmp = compareFor(d);
  return `<li class="card ${verdictClass(d.v)}">
  <div class="badges"><span class="pill off">${pctOff(d)}% off</span><span class="pill verdict-${verdictClass(d.v)}">${verdictLabel(d.v)}</span></div>
  <h3><a href="#/deal/${esc(d.i)}">${esc(d.t)}</a></h3>
  <div><span class="store">${esc(d.s)}</span> &middot; <span class="cat">${esc(d.c)}</span></div>
  <div class="price">${usd(d.p)}</div>
  <div class="was"><s>${usd(d.w)}</s> <span class="save">save ${usd(saved(d))}</span></div>
  <p class="why">${esc(d.y)}</p>
  <p class="meta">Checked ${esc(CHECKED)} &middot; via ${esc(d.src)}</p>
  <div class="actions"><a class="btn" href="${esc(d.u)}" rel="noopener">View at ${esc(d.s)}</a><a class="btn ghost" href="#/deal/${esc(d.i)}">Details</a>${cmp ? `<a class="btn ghost" href="#/compare/${esc(cmp.slug)}">Compare</a>` : ''}</div>
</li>`;
}

function options(list, current, label) {
  return `<option value="">${label}</option>` + list.map((x) => `<option value="${esc(x)}"${x === current ? ' selected' : ''}>${esc(x)}</option>`).join('');
}

export function listPage(state) {
  const shown = sortDeals(filterDeals(state.q, state.cat, state.store, state.minOff, state.verdict), state.sort);
  const cards = shown.map(card).join('') || '<li class="empty">No deal matches those filters. Loosen one and try again.</li>';
  const compareLinks = COMPARES.map((c) => `<li><a href="#/compare/${esc(c.slug)}">${esc(c.name)}</a></li>`).join('');
  const rejects = REJECTED.map((r) => `<div class="card reject"><h3>${esc(r.t)} — ${esc(r.s)}</h3><p>Listed ${usd(r.p)} “was” ${usd(r.w)}. ${esc(r.r)}</p><p class="meta">Checked ${esc(CHECKED)} &middot; via ${esc(r.src)}</p></div>`).join('');
  return `<ul class="stats">
  <li><b>${DEALS.length}</b> deals</li><li><b>${STORES.length}</b> stores</li><li><b>${CATEGORIES.length}</b> categories</li>
  <li><b>${COMPARES.length}</b> cross-store comparisons</li><li><b>${DEALS.filter((d) => d.v === 'NEW LOW').length}</b> new lows</li>
  <li>All checked ${esc(CHECKED)}</li></ul>
<form class="filters" id="filters">
  <input type="search" name="q" placeholder="Search deals, stores, categories…" value="${esc(state.q)}" aria-label="Search deals">
  <select name="cat" aria-label="Category">${options(CATEGORIES, state.cat, 'All categories')}</select>
  <select name="store" aria-label="Store">${options(STORES, state.store, 'All stores')}</select>
  <select name="minOff" aria-label="Minimum discount">
    <option value="0">Any discount</option>
    ${[20, 30, 40, 50, 60].map((n) => `<option value="${n}"${state.minOff === n ? ' selected' : ''}>${n}% off or more</option>`).join('')}
  </select>
  <select name="verdict" aria-label="Verdict">
    <option value="">Any verdict</option>
    ${['NEW LOW', 'STRONG', 'FAIR'].map((v) => `<option value="${v}"${state.verdict === v ? ' selected' : ''}>${verdictLabel(v)}</option>`).join('')}
  </select>
  <select name="sort" aria-label="Sort">
    <option value="best"${state.sort === 'best' ? ' selected' : ''}>Best deals first</option>
    <option value="discount"${state.sort === 'discount' ? ' selected' : ''}>Biggest discount</option>
    <option value="saved"${state.sort === 'saved' ? ' selected' : ''}>Most dollars saved</option>
    <option value="price"${state.sort === 'price' ? ' selected' : ''}>Lowest price</option>
  </select>
</form>
<p class="count">Showing ${shown.length} of ${DEALS.length} deals, best first.</p>
<ul class="grid">${cards}</ul>
<section class="block"><h2>Same product, compared across stores</h2>
<p class="sub">Twelve products priced at two or more stores. The cheapest store wins; a tie is a tie.</p>
<ul class="links">${compareLinks}</ul></section>
<section class="block"><h2>Checked and rejected — not a deal</h2>
<p class="sub">Listings we looked at and left out, with the reason. A big “was” price is not always a real price.</p>
${rejects}</section>`;
}

export function detailPage(d) {
  const cmp = compareFor(d);
  const rows = cmp ? cmp.ids.map((id) => byId(id)).filter(Boolean).map((x) => `<tr${x.p === Math.min(...cmp.ids.map((id) => byId(id).p)) ? ' class="best"' : ''}><td>${esc(x.s)}</td><td>${usd(x.p)}</td><td><s>${usd(x.w)}</s> (${pctOff(x)}% off)</td><td>${x.p === Math.min(...cmp.ids.map((id) => byId(id).p)) ? '<span class="cheapest">Cheapest</span>' : ''}</td></tr>`).join('') : '';
  return `<p class="back"><a href="#/">&larr; All deals</a>${cmp ? ` &middot; <a href="#/compare/${esc(cmp.slug)}">Compare across stores</a>` : ''}</p>
<article class="detail">
  <div class="badges"><span class="pill off">${pctOff(d)}% off</span><span class="pill verdict-${verdictClass(d.v)}">${verdictLabel(d.v)}</span></div>
  <h1>${esc(d.t)}</h1>
  <dl>
    <dt>Store</dt><dd>${esc(d.s)}</dd>
    <dt>Category</dt><dd>${esc(d.c)}</dd>
    <dt>Sale price</dt><dd>${usd(d.p)}</dd>
    <dt>Usual price</dt><dd>${usd(d.w)}</dd>
    <dt>You save</dt><dd>${usd(saved(d))} (${pctOff(d)}% off)</dd>
    <dt>Verdict</dt><dd><b>${verdictLabel(d.v)}</b> — ${esc(d.y)}</dd>
    <dt>Checked</dt><dd>${esc(CHECKED)}</dd>
    <dt>Price read in</dt><dd>${esc(d.src)}</dd>
  </dl>
  <p><a class="btn" href="${esc(d.u)}" rel="noopener">View it at ${esc(d.s)}</a></p>
  ${cmp ? `<h2>Same product at other stores</h2><table class="compare"><thead><tr><th>Store</th><th>Price</th><th>Usual</th><th></th></tr></thead><tbody>${rows}</tbody></table>` : ''}
</article>`;
}

export function comparePage(c) {
  const rows = c.ids.map((id) => byId(id)).filter(Boolean);
  const cheapest = Math.min(...rows.map((d) => d.p));
  const body = rows.sort((a, b) => a.p - b.p).map((d) => `<tr${d.p === cheapest ? ' class="best"' : ''}>
  <td>${esc(d.s)}</td><td>${usd(d.p)}</td><td><s>${usd(d.w)}</s> (${pctOff(d)}% off)</td>
  <td>${d.p === cheapest ? '<span class="cheapest">Cheapest</span>' : ''}</td>
  <td><a href="${esc(d.u)}" rel="noopener">View at ${esc(d.s)}</a> &middot; <a href="#/deal/${esc(d.i)}">Details</a></td></tr>`).join('');
  return `<p class="back"><a href="#/">&larr; All deals</a></p>
<section class="block"><h2>${esc(c.name)} — compared across stores</h2>
<p class="sub">Same product, every store we checked. Prices read ${esc(CHECKED)}.</p>
<table class="compare"><thead><tr><th>Store</th><th>Sale price</th><th>Usual price</th><th></th><th>Link</th></tr></thead><tbody>${body}</tbody></table></section>
<section class="block"><h2>All comparisons</h2><ul class="links">${COMPARES.map((x) => `<li><a href="#/compare/${esc(x.slug)}">${esc(x.name)}</a></li>`).join('')}</ul></section>`;
}

export function missingPage() {
  return `<div class="empty"><h1>Not found</h1><p>There is no deal at this address. <a href="#/">See all deals</a>.</p></div>`;
}
