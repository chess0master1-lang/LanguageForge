// Small dependency-free SVG charts. All values come from logged data.
import { html, raw, dayKey } from '../lib/dom.js';

export function rangeBar(est, range, n) {
  const lo = Math.max(0, est - range), hi = Math.min(6, est + range);
  const pct = x => `${(x / 6) * 100}%`;
  return html`<div class="range-bar" role="img" aria-label="Estimate ${est.toFixed(1)} of 6, range ${lo.toFixed(1)}–${hi.toFixed(1)}">
    ${n > 0 ? html`<div class="rg" style="left:${pct(lo)};width:${pct(hi - lo)}"></div><div class="pt" style="left:${pct(est)}"></div>` : ''}</div>`;
}

export function ticks(labels) { return html`<div class="ticks">${labels.map(l => html`<span>${l}</span>`)}</div>`; }

export function weekBars(values, { labels = null, unit = 'min' } = {}) {
  const max = Math.max(...values, 1);
  const w = 32, gap = 10, h = 120;
  const W = values.length * (w + gap);
  return html`<div class="chart"><svg viewBox="0 0 ${W} ${h + 24}" role="img" aria-label="Weekly study minutes: ${values.join(', ')}">
    ${values.map((v, i) => { const bh = Math.max(2, (v / max) * h); const x = i * (w + gap); return raw(`<g><rect x="${x}" y="${h - bh}" width="${w}" height="${bh}" rx="7" fill="${i === values.length - 1 ? 'var(--accent)' : 'color-mix(in srgb, var(--accent) 38%, var(--surface-3))'}"/><text x="${x + w / 2}" y="${h - bh - 6}" text-anchor="middle" font-size="11" fill="var(--ink-2)">${v || ''}</text><text x="${x + w / 2}" y="${h + 18}" text-anchor="middle" font-size="10.5" fill="var(--ink-3)">${labels ? labels[i] : (i === values.length - 1 ? 'now' : `-${values.length - 1 - i}w`)}</text></g>`); })}
  </svg></div>`;
}

export function heatmap(days, { weeks = 26, restDays = [], courseId = null } = {}) {
  const cells = [];
  const end = new Date(); const start = new Date(end); start.setDate(end.getDate() - (weeks * 7 - 1) - end.getDay());
  for (let d = new Date(start); d <= end; d.setDate(d.getDate() + 1)) {
    const k = dayKey(d); const day = days[k];
    const m = day ? (courseId ? day.courses?.[courseId] || 0 : day.minutes) : 0;
    const l = m <= 0 ? 0 : m < 10 ? 1 : m < 25 ? 2 : m < 50 ? 3 : 4;
    cells.push(raw(`<i data-l="${l}" class="${restDays.includes(d.getDay()) ? 'rest' : ''}" title="${k}: ${Math.round(m)} min"></i>`));
  }
  return html`<div class="heat" role="img" aria-label="Study calendar for the last ${weeks} weeks">${cells}</div>`;
}

export function radar(values, labels) {
  const n = values.length, R = 92, cx = 120, cy = 112;
  const pt = (i, r) => { const a = -Math.PI / 2 + (i * 2 * Math.PI) / n; return [cx + r * Math.cos(a), cy + r * Math.sin(a)]; };
  const ring = f => values.map((_, i) => pt(i, R * f).join(',')).join(' ');
  const poly = values.map((v, i) => pt(i, R * Math.max(0.02, v / 6)).join(',')).join(' ');
  return html`<div class="chart"><svg viewBox="0 0 240 230" role="img" aria-label="Skill profile">
    ${[1 / 3, 2 / 3, 1].map(f => raw(`<polygon points="${ring(f)}" fill="none" stroke="var(--line-2)" stroke-width="1"/>`))}
    ${values.map((_, i) => { const [x, y] = pt(i, R); return raw(`<line x1="${cx}" y1="${cy}" x2="${x}" y2="${y}" stroke="var(--line)" />`); })}
    ${raw(`<polygon points="${poly}" fill="color-mix(in srgb, var(--accent) 22%, transparent)" stroke="var(--accent)" stroke-width="2" stroke-linejoin="round"/>`)}
    ${labels.map((l, i) => { const [x, y] = pt(i, R + 16); return raw(`<text x="${x}" y="${y + 4}" text-anchor="middle" font-size="10.5" fill="var(--ink-2)">${l}</text>`); })}
  </svg></div>`;
}

export function ring(pct, label = '', size = 64) {
  const r = 26, c = 2 * Math.PI * r, p = Math.max(0, Math.min(1, pct));
  return raw(`<svg width="${size}" height="${size}" viewBox="0 0 64 64" role="img" aria-label="${Math.round(p * 100)}% ${label}"><circle cx="32" cy="32" r="${r}" fill="none" stroke="var(--surface-3)" stroke-width="7"/><circle cx="32" cy="32" r="${r}" fill="none" stroke="var(--accent)" stroke-width="7" stroke-linecap="round" stroke-dasharray="${c}" stroke-dashoffset="${c * (1 - p)}" transform="rotate(-90 32 32)"/><text x="32" y="37" text-anchor="middle" font-size="14" font-weight="700" fill="var(--ink)">${Math.round(p * 100)}%</text></svg>`);
}
