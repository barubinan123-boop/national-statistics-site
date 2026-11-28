// NusaData — pembuat grafik SVG dari data.js. Tanpa library: semua digambar
// sebagai SVG inline, jadi grafik ikut tercetak di screenshot dan tidak
// butuh satu pun request jaringan.

const NS = 'http://www.w3.org/2000/svg';

function svgEl(tag, attrs) {
  const el = document.createElementNS(NS, tag);
  for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, String(v));
  return el;
}

function niceMax(values) {
  const max = Math.max(...values.map((v) => Math.abs(v)), 0);
  if (max <= 0) return 1;
  const step = 10 ** Math.floor(Math.log10(max));
  return Math.ceil(max / step) * step;
}

function fmtNum(v, decimals = 2) {
  return v.toLocaleString('id-ID', { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
}

// Grafik batang vertikal. points: [{label, value}], highlightIndex menandai
// batang tahun terakhir dengan warna aksen.
export function barChart(points, { width = 640, height = 300, unit = '%', highlightLast = true } = {}) {
  const padL = 44, padR = 10, padT = 26, padB = 30;
  const innerW = width - padL - padR;
  const innerH = height - padT - padB;
  const max = niceMax(points.map((p) => p.value));
  const min = Math.min(0, ...points.map((p) => p.value));
  const span = max - min;
  const zeroY = padT + (max / span) * innerH;
  const slot = innerW / points.length;
  const barW = Math.min(46, slot * 0.62);

  const svg = svgEl('svg', { class: 'chart', viewBox: `0 0 ${width} ${height}`, role: 'img', 'aria-label': 'Grafik batang' });
  for (let g = 0; g <= 4; g++) {
    const v = min + (span * g) / 4;
    const y = padT + innerH - ((v - min) / span) * innerH;
    svg.appendChild(svgEl('line', { class: 'gridline', x1: padL, y1: y, x2: width - padR, y2: y }));
    const t = svgEl('text', { class: 'tick-label', x: padL - 6, y: y + 4, 'text-anchor': 'end' });
    t.textContent = fmtNum(v, 0) + unit;
    svg.appendChild(t);
  }
  svg.appendChild(svgEl('line', { class: 'axis', x1: padL, y1: zeroY, x2: width - padR, y2: zeroY }));

  points.forEach((p, i) => {
    const cx = padL + slot * i + slot / 2;
    const yTop = padT + ((max - Math.max(p.value, 0)) / span) * innerH;
    const yBot = padT + ((max - Math.min(p.value, 0)) / span) * innerH;
    const bar = svgEl('rect', {
      class: 'bar' + (p.value < 0 ? ' neg' : '') + (highlightLast && i === points.length - 1 ? ' hl' : ''),
      x: cx - barW / 2, y: yTop, width: barW, height: Math.max(1, yBot - yTop), rx: 3,
    });
    svg.appendChild(bar);
    const val = svgEl('text', { class: 'value-label', x: cx, y: (p.value < 0 ? yBot + 15 : yTop - 7), 'text-anchor': 'middle' });
    val.textContent = fmtNum(p.value) + unit;
    svg.appendChild(val);
    const lab = svgEl('text', { class: 'tick-label', x: cx, y: height - 10, 'text-anchor': 'middle' });
    lab.textContent = p.label;
    svg.appendChild(lab);
  });
  return svg;
}

// Grafik garis dengan area di bawahnya. points: [{label, value}].
export function lineChart(points, { width = 640, height = 300, unit = '%', decimals = 2 } = {}) {
  const padL = 44, padR = 16, padT = 26, padB = 30;
  const innerW = width - padL - padR;
  const innerH = height - padT - padB;
  const values = points.map((p) => p.value);
  let max = Math.max(...values);
  let min = Math.min(...values);
  const pad = (max - min) * 0.15 || 1;
  max += pad; min -= pad;
  const span = max - min;
  const x = (i) => padL + (innerW * i) / (points.length - 1);
  const y = (v) => padT + ((max - v) / span) * innerH;

  const svg = svgEl('svg', { class: 'chart', viewBox: `0 0 ${width} ${height}`, role: 'img', 'aria-label': 'Grafik garis' });
  for (let g = 0; g <= 4; g++) {
    const v = min + (span * g) / 4;
    const gy = y(v);
    svg.appendChild(svgEl('line', { class: 'gridline', x1: padL, y1: gy, x2: width - padR, y2: gy }));
    const t = svgEl('text', { class: 'tick-label', x: padL - 6, y: gy + 4, 'text-anchor': 'end' });
    t.textContent = fmtNum(v, decimals) + unit;
    svg.appendChild(t);
  }
  const area = 'M' + points.map((p, i) => `${x(i)},${y(p.value)}`).join(' L')
    + ` L${x(points.length - 1)},${padT + innerH} L${x(0)},${padT + innerH} Z`;
  svg.appendChild(svgEl('path', { class: 'area-path', d: area }));
  const line = 'M' + points.map((p, i) => `${x(i)},${y(p.value)}`).join(' L');
  svg.appendChild(svgEl('path', { class: 'line-path', d: line }));

  points.forEach((p, i) => {
    svg.appendChild(svgEl('circle', { class: 'dot', cx: x(i), cy: y(p.value), r: 5 }));
    const val = svgEl('text', { class: 'value-label', x: x(i), y: y(p.value) - 10, 'text-anchor': 'middle' });
    val.textContent = fmtNum(p.value, decimals) + unit;
    svg.appendChild(val);
    const lab = svgEl('text', { class: 'tick-label', x: x(i), y: height - 10, 'text-anchor': 'middle' });
    lab.textContent = p.label;
    svg.appendChild(lab);
  });
  return svg;
}

// Donat sederhana untuk pangsa (mis. formal vs informal). parts: [{label, value, color}].
export function donutChart(parts, { size = 220 } = {}) {
  const svg = svgEl('svg', { class: 'chart', viewBox: `0 0 ${size} ${size}`, role: 'img', 'aria-label': 'Grafik donat' });
  const cx = size / 2, cy = size / 2, r = size / 2 - 14;
  const total = parts.reduce((s, p) => s + p.value, 0);
  let start = -Math.PI / 2;
  parts.forEach((p) => {
    const frac = p.value / total;
    const end = start + frac * Math.PI * 2;
    const large = frac > 0.5 ? 1 : 0;
    const x1 = cx + r * Math.cos(start), y1 = cy + r * Math.sin(start);
    const x2 = cx + r * Math.cos(end), y2 = cy + r * Math.sin(end);
    svg.appendChild(svgEl('path', {
      d: `M${cx},${cy} L${x1},${y1} A${r},${r} 0 ${large} 1 ${x2},${y2} Z`,
      fill: p.color, stroke: '#fffdf7', 'stroke-width': 2,
    }));
    start = end;
  });
  const hole = svgEl('circle', { cx, cy, r: r * 0.58, fill: '#fffdf7' });
  svg.appendChild(hole);
  const mid = svgEl('text', { class: 'value-label', x: cx, y: cy - 2, 'text-anchor': 'middle', 'font-size': 17 });
  mid.textContent = fmtNum(parts[0].value, 2) + '%';
  svg.appendChild(mid);
  const mid2 = svgEl('text', { class: 'tick-label', x: cx, y: cy + 16, 'text-anchor': 'middle' });
  mid2.textContent = parts[0].label;
  svg.appendChild(mid2);
  return svg;
}
