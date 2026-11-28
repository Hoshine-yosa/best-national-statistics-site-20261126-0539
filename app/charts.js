// Tiny SVG chart helpers: one bar chart and one line chart, drawn from
// plain arrays. No library, no network — the site renders offline.

export function barChart({ values, labels, height = 180, color = '#0b5fa5' }) {
  const w = 560, pad = 34, max = Math.max(...values) * 1.08;
  const bw = (w - pad * 2) / values.length;
  let bars = '', ticks = '';
  values.forEach((v, i) => {
    const h = (v / max) * (height - pad - 18);
    const x = pad + i * bw + 3, y = height - 18 - h;
    bars += `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${(bw - 6).toFixed(1)}" height="${h.toFixed(1)}" rx="3" fill="${color}"><title>${labels[i]}: ${v}</title></rect>`;
    ticks += `<text x="${(x + bw / 2 - 3).toFixed(1)}" y="${height - 4}" font-size="10" fill="#5b6b7a" text-anchor="middle">${labels[i]}</text>`;
  });
  return `<svg viewBox="0 0 ${w} ${height}" role="img" aria-label="Bar chart" style="width:100%;height:auto">${bars}${ticks}</svg>`;
}

export function lineChart({ values, labels, height = 180, color = '#c2410c' }) {
  const w = 560, pad = 34, max = Math.max(...values) * 1.08, min = Math.min(...values) * 0.9;
  const xs = i => pad + i * ((w - pad * 2) / (values.length - 1));
  const ys = v => height - 18 - ((v - min) / (max - min)) * (height - pad - 18);
  const pts = values.map((v, i) => `${xs(i).toFixed(1)},${ys(v).toFixed(1)}`).join(' ');
  const dots = values.map((v, i) => `<circle cx="${xs(i).toFixed(1)}" cy="${ys(v).toFixed(1)}" r="3.5" fill="${color}"><title>${labels[i]}: ${v}</title></circle>`).join('');
  const ticks = labels.map((l, i) => `<text x="${xs(i).toFixed(1)}" y="${height - 4}" font-size="10" fill="#5b6b7a" text-anchor="middle">${l}</text>`).join('');
  return `<svg viewBox="0 0 ${w} ${height}" role="img" aria-label="Line chart" style="width:100%;height:auto"><polyline points="${pts}" fill="none" stroke="${color}" stroke-width="2.5"/>${dots}${ticks}</svg>`;
}
