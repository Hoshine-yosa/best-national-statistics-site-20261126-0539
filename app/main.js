// Router: hash routes (#/economy, #/people, #/trade, #/regions, #/about),
// live indicator search, bar/line chart switching. No network anywhere.
import { VIEWS } from './views.js';
import { SERIES, YEARS } from './data.js';
import { barChart, lineChart } from './charts.js';

const app = document.getElementById('app');
const labels = YEARS.map(String);

function route() {
  const raw = location.hash.replace(/^#\/?/, '');
  const [path, query] = raw.split('?');
  const params = new URLSearchParams(query || '');
  const view = VIEWS[path] || VIEWS[''];
  app.innerHTML = view(path === 'regions' ? params.get('sort') || 'gdp' : '');
  document.querySelectorAll('nav a').forEach(a => {
    a.setAttribute('aria-current', a.getAttribute('href') === '#/' + path ? 'page' : 'false');
  });
  const q = document.getElementById('q');
  if (q) q.addEventListener('input', () => {
    const v = q.value, pos = q.selectionStart;
    app.innerHTML = VIEWS[''](v);
    const nq = document.getElementById('q');
    nq.focus(); nq.setSelectionRange(pos, pos);
  });
  window.scrollTo(0, 0);
}

app.addEventListener('click', e => {
  const b = e.target.closest('button[data-chart]');
  if (!b) return;
  const s = SERIES[b.dataset.chart];
  const box = document.getElementById('chart-' + b.dataset.chart);
  box.innerHTML = b.dataset.kind === 'line'
    ? lineChart({ values: s.values, labels }) : barChart({ values: s.values, labels });
  b.parentElement.querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b));
});

addEventListener('hashchange', route);
route();
