// Deal Beacon boot: hash routing, filter state, and rendering.
// The list page keeps its filter state in memory while you browse;
// a detail or compare page is one hash away and back again.
import { DEALS, COMPARES } from './data.js';
import { listPage, detailPage, comparePage, missingPage } from './views.js';

const app = document.querySelector('#app');
const state = { q: '', cat: '', store: '', minOff: 0, verdict: '', sort: 'best' };

function render(scroll = true) {
  const hash = location.hash || '#/';
  const parts = hash.slice(2).split('/');
  let html;
  if (parts[0] === '' || parts[0] === undefined) html = listPage(state);
  else if (parts[0] === 'deal') {
    const deal = DEALS.find((d) => d.i === decodeURIComponent(parts[1] || ''));
    html = deal ? detailPage(deal) : missingPage();
  } else if (parts[0] === 'compare') {
    const cmp = COMPARES.find((c) => c.slug === decodeURIComponent(parts[1] || ''));
    html = cmp ? comparePage(cmp) : missingPage();
  } else html = missingPage();
  app.innerHTML = html;
  if (scroll) window.scrollTo(0, 0);
  const form = document.querySelector('#filters');
  if (form) {
    form.addEventListener('input', (event) => {
      const field = event.target.name;
      if (!field) return;
      state[field] = field === 'minOff' ? Number(event.target.value) : event.target.value;
      const keepFocus = event.target;
      render(false);
      const again = document.querySelector(`[name="${field}"]`);
      if (again && keepFocus.tagName === 'INPUT') { again.focus(); again.setSelectionRange(again.value.length, again.value.length); }
    });
    form.addEventListener('submit', (event) => event.preventDefault());
  }
  window.__shotReady = true;
}

window.addEventListener('hashchange', render);
render();
