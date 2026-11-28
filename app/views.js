// Views: one render function per hash route. Each view is plain HTML
// built from data.js, with working controls (search, sort, chart picker).
import { INDICATORS, SERIES, PROVINCES, GROUPS, YEARS } from './data.js';
import { barChart, lineChart } from './charts.js';

const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

export function card(i) {
  return `<article class="card"><h3>${esc(i.name)}</h3><p class="big">${esc(i.value)}</p>
  <p class="delta">${esc(i.change)} · ${i.year}</p><p class="src">Source: ${esc(i.source)}</p></article>`;
}

function chartBlock(key) {
  const s = SERIES[key];
  const labels = YEARS.map(String);
  return `<div class="chartbox"><h3>${esc(s.label)} (${YEARS[0]}–${YEARS.at(-1)})</h3>
  <div class="chartbtns" role="group" aria-label="Chart type">
  <button data-chart="${key}" data-kind="bar" class="on">Bars</button>
  <button data-chart="${key}" data-kind="line">Line</button></div>
  <div id="chart-${key}">${barChart({ values: s.values, labels })}</div>
  <p class="src">Source: NBS annual data, ${YEARS[0]}–${YEARS.at(-1)}</p></div>`;
}

export function homeView(q = '') {
  const list = INDICATORS.filter(i => !q || (i.name + i.group).toLowerCase().includes(q.toLowerCase()));
  return `<section class="hero"><h1>China in numbers</h1>
  <p>Key national statistics for China, with the year and source on every figure.
  Figures are from the National Bureau of Statistics and the customs administration.</p>
  <p><a class="btn" href="#/economy">Explore the economy</a>
  <a class="btn ghost" href="#/people">People &amp; living standards</a></p></section>
  <section><h2>At a glance — 2024</h2>
  <label class="search">Search indicators <input id="q" type="search" placeholder="e.g. GDP, prices, income" value="${esc(q)}"></label>
  <div class="grid">${list.map(card).join('') || '<p>No indicator matches that search.</p>'}</div></section>
  ${chartBlock('gdp')}
  ${chartBlock('pop')}
  <p class="src">All figures checked against the NBS Statistical Communiqué 2024, published 28 February 2025.</p>
  <section><h2>Browse by topic</h2><ul class="topics">
  <li><a href="#/economy">Economy — GDP, prices, investment</a></li>
  <li><a href="#/people">People — population, income, jobs</a></li>
  <li><a href="#/trade">Trade — exports, imports, partners</a></li>
  <li><a href="#/regions">Regions — provinces compared</a></li>
  <li><a href="#/about">About &amp; sources</a></li></ul></section>`;
}

export function economyView() {
  const rows = INDICATORS.filter(i => i.group === 'economy');
  return `<h1>Economy</h1><p class="lede">Output, prices, investment and industry — the latest published year for each figure.</p>
  <div class="grid">${rows.map(card).join('')}</div>${chartBlock('gdp')}${chartBlock('cpi')}
  <h2>Ten years of GDP</h2><table><thead><tr><th>Year</th><th>GDP (¥tn)</th><th>CPI (%)</th><th>Income per capita (¥)</th></tr></thead><tbody>
  ${YEARS.map((y, i) => `<tr><td>${y}</td><td>${SERIES.gdp.values[i]}</td><td>${SERIES.cpi.values[i]}</td><td>${SERIES.income.values[i].toLocaleString()}</td></tr>`).join('')}
  </tbody></table><p class="src">Source: NBS Statistical Communiqués 2015–2024.</p>`;
}

export function peopleView() {
  const rows = INDICATORS.filter(i => i.group === 'people');
  return `<h1>People</h1><p class="lede">Population, jobs, income and how people live.</p>
  <div class="grid">${rows.map(card).join('')}</div>${chartBlock('pop')}${chartBlock('income')}
  <h2>Population, 2015–2024 (million)</h2>
  <table><thead><tr><th>Year</th><th>Population</th><th>Change on previous year</th></tr></thead><tbody>
  ${YEARS.map((y, i) => `<tr><td>${y}</td><td>${SERIES.pop.values[i]}</td><td>${i ? (SERIES.pop.values[i] - SERIES.pop.values[i - 1]).toFixed(1) : '—'}</td></tr>`).join('')}
  </tbody></table><p class="src">Source: NBS Statistical Communiqués 2015–2024.</p>`;
}

export function tradeView() {
  const rows = INDICATORS.filter(i => i.group === 'trade');
  return `<h1>Trade</h1><p class="lede">China's trade in goods with the world.</p>
  <div class="grid">${rows.map(card).join('')}</div>
  <div class="card"><h3>Trade balance, 2024</h3><p class="big">$992.1 billion surplus</p>
  <p class="delta">Exports $3.58tn minus imports $2.59tn</p>
  <p class="src">Source: General Administration of Customs, 2024</p></div>
  <h2>What the numbers mean</h2><p>Exports grew 5.9% in 2024 while imports grew 1.1%.
  Mechanical and electrical products are the largest export category; integrated circuits,
  crude oil and iron ore are among the largest imports. Figures are in US dollars as
  published by customs.</p>`;
}

export function regionsView(sort = 'gdp') {
  const list = [...PROVINCES].sort((a, b) => sort === 'pop' ? b.pop - a.pop : sort === 'name' ? a.name.localeCompare(b.name) : b.gdp - a.gdp);
  return `<h1>Regions</h1><p class="lede">The ten largest provincial economies by GDP, 2024. Click a column heading to sort.</p>
  <table><thead><tr><th><a href="#/regions?sort=name">Province</a></th>
  <th><a href="#/regions?sort=gdp">GDP 2024 (¥tn)</a></th>
  <th><a href="#/regions?sort=pop">Population (m)</a></th><th>Capital</th></tr></thead><tbody>
  ${list.map(p => `<tr><td>${p.name}</td><td>${p.gdp.toFixed(2)}</td><td>${p.pop}</td><td>${p.capital}</td></tr>`).join('')}
  </tbody></table><p class="src">Source: provincial statistical communiqués, 2024; populations are year-end resident figures.</p>
  <p>Guangdong has led provincial GDP for over three decades; Jiangsu is second.
  Together the top ten provinces account for well over half of national GDP.</p>`;
}

export function aboutView() {
  return `<h1>About &amp; sources</h1>
  <p class="lede">China in Numbers is an independent statistics atlas. It is not affiliated with
  any government body; figures are quoted from the publishers named below.</p>
  <h2>Sources</h2><ul><li>National Bureau of Statistics of China — Statistical Communiqué of the
  People's Republic of China on National Economic and Social Development, 2015–2024.</li>
  <li>General Administration of Customs — annual trade in goods, 2024.</li>
  <li>Provincial bureaus of statistics — 2024 provincial communiqués.</li></ul>
  <h2>Methods &amp; notes</h2><ul><li>GDP and income are in current yuan unless a growth rate is given;
  growth rates are in constant prices.</li><li>Population is the year-end resident (常住) population.</li>
  <li>Where a figure was later revised, the latest published value is used.</li>
  <li>All pages work offline: every figure, chart and style ships with the site.</li></ul>
  <p><a href="#/">Back to the dashboard</a></p>`;
}

export const VIEWS = { '': homeView, economy: economyView, people: peopleView, trade: tradeView, regions: regionsView, about: aboutView };
export { GROUPS };
