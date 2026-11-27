// Deal Detective — the finder itself. No network requests: every deal comes
// from deals.js, and every control below works on that data in the browser.

import { CHECKED_LABEL, CHECKED_NOTE, CATEGORIES, DEALS, STORES, VERDICT_LABELS } from './deals.js';

const money = (n) =>
  '$' + n.toFixed(2).replace(/\.00$/, '').replace(/\B(?=(\d{3})+(?!\d))/g, ',');

const discountPct = (d) => Math.round((1 - d.sale / d.usual) * 100);

const byDiscount = (a, b) => discountPct(b) - discountPct(a) || a.sale - b.sale;

const state = {
  q: '',
  category: 'all',
  store: 'all',
  minOff: 0,
  sort: 'discount',
};

const $ = (sel) => document.querySelector(sel);

function verdictClass(v) {
  return v === 'true-low' ? 'verdict-low' : v === 'strong' ? 'verdict-strong' : 'verdict-routine';
}

function cardHTML(d) {
  const pct = discountPct(d);
  const other =
    d.otherStore && d.otherPrice !== undefined
      ? d.otherPrice === d.sale
        ? `<p class="compare">Same price at ${d.otherStore} — no winner, buy where you prefer.</p>`
        : `<p class="compare">Also at ${d.otherStore}: <strong>${money(d.otherPrice)}</strong> — ${d.sale < d.otherPrice ? 'this store wins' : d.otherStore + ' wins'} by ${money(Math.abs(d.otherPrice - d.sale))}.</p>`
      : '';
  return `
  <article class="card" data-id="${d.id}">
    <div class="card-top">
      <span class="tag">${d.category}</span>
      <span class="pct">−${pct}%</span>
    </div>
    <h3><a href="#/deal/${d.id}">${d.name}</a></h3>
    <p class="store">at <strong>${d.store}</strong></p>
    <p class="price"><span class="sale">${money(d.sale)}</span> <span class="usual">${money(d.usual)}</span></p>
    <p class="save">You save ${money(d.usual - d.sale)}</p>
    <p class="verdict ${verdictClass(d.verdict)}">${VERDICT_LABELS[d.verdict]}</p>
    <p class="blurb">${d.blurb}</p>
    ${other}
    <p class="checked">Checked ${CHECKED_LABEL} · Source: ${d.source}</p>
    <a class="cta" href="${d.link}" target="_blank" rel="noopener">View at ${d.store} ↗</a>
  </article>`;
}

function applyFilters() {
  const q = state.q.trim().toLowerCase();
  let list = DEALS.filter((d) => {
    if (state.category !== 'all' && d.category !== state.category) return false;
    if (state.store !== 'all' && d.store !== state.store) return false;
    if (discountPct(d) < state.minOff) return false;
    if (q && !(d.name + ' ' + d.category + ' ' + d.store).toLowerCase().includes(q)) return false;
    return true;
  });
  if (state.sort === 'discount') list.sort(byDiscount);
  else if (state.sort === 'price-asc') list.sort((a, b) => a.sale - b.sale);
  else if (state.sort === 'price-desc') list.sort((a, b) => b.sale - a.sale);
  else if (state.sort === 'name') list.sort((a, b) => a.name.localeCompare(b.name));
  return list;
}

function renderList() {
  const list = applyFilters();
  const grid = $('#grid');
  const count = $('#count');
  count.textContent = list.length === DEALS.length
    ? `${DEALS.length} deals · best first`
    : `${list.length} of ${DEALS.length} deals match`;
  grid.innerHTML = list.length
    ? list.map(cardHTML).join('')
    : `<p class="empty">No deals match those filters. Try clearing the search or lowering the minimum discount.</p>`;
}

function renderDetail(id) {
  const d = DEALS.find((x) => x.id === id);
  const view = $('#detail');
  const listView = $('#list-view');
  if (!d) {
    view.hidden = true;
    listView.hidden = false;
    renderList();
    return;
  }
  const pct = discountPct(d);
  const other =
    d.otherStore && d.otherPrice !== undefined
      ? `<tr><th>${d.otherStore}</th><td>${money(d.otherPrice)}</td><td>${d.otherPrice === d.sale ? 'same price' : d.sale < d.otherPrice ? money(d.otherPrice - d.sale) + ' more' : money(d.sale - d.otherPrice) + ' less'}</td></tr>`
      : '';
  view.innerHTML = `
    <p class="back"><a href="#/">← All ${DEALS.length} deals</a></p>
    <article class="detail-card">
      <div class="card-top"><span class="tag">${d.category}</span><span class="pct">−${pct}%</span></div>
      <h2>${d.name}</h2>
      <p class="store">at <strong>${d.store}</strong></p>
      <p class="price big"><span class="sale">${money(d.sale)}</span> <span class="usual">${money(d.usual)}</span></p>
      <p class="save">You save ${money(d.usual - d.sale)} (${pct}% off the usual price)</p>
      <p class="verdict ${verdictClass(d.verdict)}">${VERDICT_LABELS[d.verdict]}</p>
      <p class="verdict-note">${d.verdictNote}</p>
      <p class="blurb">${d.blurb}</p>
      <table class="compare-table">
        <thead><tr><th>Store</th><th>Price</th><th>Difference</th></tr></thead>
        <tbody>
          <tr><th>${d.store}</th><td><strong>${money(d.sale)}</strong></td><td>best price found</td></tr>
          ${other}
          <tr><th>Usual price</th><td>${money(d.usual)}</td><td>—</td></tr>
        </tbody>
      </table>
      <p class="checked">Price checked ${CHECKED_LABEL}.<br>Source: ${d.source}.<br>${CHECKED_NOTE}</p>
      <a class="cta big" href="${d.link}" target="_blank" rel="noopener">View at ${d.store} ↗</a>
    </article>`;
  view.hidden = false;
  listView.hidden = true;
  window.scrollTo(0, 0);
}

function route() {
  const hash = location.hash || '#/';
  const m = hash.match(/^#\/deal\/([\w-]+)$/);
  if (m) renderDetail(m[1]);
  else {
    $('#detail').hidden = true;
    $('#list-view').hidden = false;
    renderList();
  }
}

function initControls() {
  const cat = $('#filter-category');
  const store = $('#filter-store');
  CATEGORIES.forEach((c) => {
    const o = document.createElement('option');
    o.value = c;
    o.textContent = c;
    cat.appendChild(o);
  });
  STORES.forEach((s) => {
    const o = document.createElement('option');
    o.value = s;
    o.textContent = s;
    store.appendChild(o);
  });
  $('#search').addEventListener('input', (e) => {
    state.q = e.target.value;
    renderList();
  });
  cat.addEventListener('change', (e) => {
    state.category = e.target.value;
    renderList();
  });
  store.addEventListener('change', (e) => {
    state.store = e.target.value;
    renderList();
  });
  $('#filter-discount').addEventListener('change', (e) => {
    state.minOff = Number(e.target.value);
    renderList();
  });
  $('#sort').addEventListener('change', (e) => {
    state.sort = e.target.value;
    renderList();
  });
  $('#reset').addEventListener('click', () => {
    Object.assign(state, { q: '', category: 'all', store: 'all', minOff: 0, sort: 'discount' });
    $('#search').value = '';
    cat.value = 'all';
    store.value = 'all';
    $('#filter-discount').value = '0';
    $('#sort').value = 'discount';
    renderList();
  });
}

function initStats() {
  const best = Math.max(...DEALS.map(discountPct));
  const avg = Math.round(DEALS.reduce((s, d) => s + discountPct(d), 0) / DEALS.length);
  $('#stat-deals').textContent = DEALS.length;
  $('#stat-best').textContent = '−' + best + '%';
  $('#stat-avg').textContent = '−' + avg + '%';
  $('#stat-stores').textContent = STORES.length;
}

function initFromURL() {
  // Shareable filtered views: ?q=lego&category=Toys&store=Amazon&min=40&sort=price-asc
  const p = new URLSearchParams(location.search);
  const q = p.get('q');
  if (q) state.q = q;
  if (CATEGORIES.includes(p.get('category') ?? '')) state.category = p.get('category');
  if (STORES.includes(p.get('store') ?? '')) state.store = p.get('store');
  const min = Number(p.get('min'));
  if ([0, 25, 40, 50].includes(min)) state.minOff = min;
  if (['discount', 'price-asc', 'price-desc', 'name'].includes(p.get('sort') ?? '')) state.sort = p.get('sort');
  $('#search').value = state.q;
  $('#filter-category').value = state.category;
  $('#filter-store').value = state.store;
  $('#filter-discount').value = String(state.minOff);
  $('#sort').value = state.sort;
}

initControls();
initFromURL();
initStats();
window.addEventListener('hashchange', route);
route();
