import { html, icon, tl } from '../lib/dom.js';
import { S } from '../app.js';
import { COURSES, loadCourse } from '../data/courses/registry.js';
import { PAIRS, pairById } from '../data/comparisons.js';
import { dialectExercise } from '../core/exercises.js';
import { PACKS, packByCode } from '../data/pack-index.js';
import { CATALOG } from '../data/catalog.js';
import { loadPackData } from '../data/packs.js';
import { createRunner } from '../ui/runner.js';

const nameOf = (id, fallback) => COURSES[id]?.name || fallback || id;

export default async function compare(el, [pairId, a, b]) {
  if (pairId === 'parallel') return parallel(el, a, b);
  await Promise.all(PAIRS.map(p => loadCourse(p.a)));   // the word lists come from these courses
  if (pairId && pairById[pairId]) return detail(el, pairById[pairId]);
  const known = new Set([...S().profile.known.map(k => k.id), ...Object.keys(S().courses)]);
  const packLangs = PACKS.map(p => ({ code: p.code, name: CATALOG.find(l => l.pack === p.code)?.name || p.name })).sort((x, y) => x.name.localeCompare(y.name));
  el.innerHTML = html`<div class="page">
    <div class="page-head"><div><h1>Language Comparison</h1><p>Side-by-side differences in vocabulary, grammar, pronunciation and writing — plus what genuinely transfers and the false friends that don’t.</p></div></div>
    <div class="card" style="margin-bottom:18px"><h3>Compare any two languages</h3><p class="small muted" style="margin-top:4px">Shows the same sentence in both languages wherever Tatoeba volunteers translated the same English sentence into each — real parallel data for ${PACKS.length} languages.</p>
      <form id="par" class="row" style="margin-top:10px"><select class="input" id="pa" style="max-width:240px">${packLangs.map(l => html`<option value="${l.code}" ${l.code === 'arz' ? 'selected' : ''}>${l.name}</option>`)}</select><span class="faint">vs</span><select class="input" id="pb" style="max-width:240px">${packLangs.map(l => html`<option value="${l.code}" ${l.code === 'ara' ? 'selected' : ''}>${l.name}</option>`)}</select><button class="btn primary">Compare</button></form></div>
    <h2 style="margin-bottom:12px">Curated comparisons</h2>
    <div class="grid auto">${PAIRS.map(p => { const rel = known.has(p.a) || known.has(p.b); return html`<a class="lang-card" style="--hue:${COURSES[p.a]?.hue}" href="#/compare/${p.id}">
      ${rel ? html`<span class="tag verified">Relevant to you</span>` : ''}<h3>${p.title}</h3>
      <div class="meta">${p.vocab().length} vocabulary pairs · ${p.grammar.length} grammar contrasts · ${p.falseFriends.length} false friends</div></a>`; })}</div>
  </div>`;
  el.querySelector('#par').onsubmit = e => { e.preventDefault(); location.hash = `#/compare/parallel/${el.querySelector('#pa').value}/${el.querySelector('#pb').value}`; };
}

async function parallel(el, a, b) {
  el.innerHTML = '<div class="page"><p class="muted">Loading both sentence packs…</p></div>';
  const nameOf2 = c => CATALOG.find(l => l.pack === c)?.name || packByCode[c]?.name || c;
  try {
    const [pa, pb] = await Promise.all([loadPackData(a), loadPackData(b)]);
    const mapB = new Map(); for (const r of pb.s) for (const en of r[2]) if (!mapB.has(en)) mapB.set(en, r);
    const rows = [];
    for (const r of pa.s) for (const en of r[2]) { const m = mapB.get(en); if (m) { rows.push({ en, a: r, b: m }); break; } }
    rows.sort((x, y) => x.en.length - y.en.length);
    const dirA = pa.dir, dirB = pb.dir;
    el.innerHTML = html`<div class="page"><a class="btn ghost sm" href="#/compare">${icon('back', 16)} Comparisons</a>
      <h1 style="margin:12px 0 6px">${nameOf2(a)} vs ${nameOf2(b)}</h1>
      <p class="muted">${rows.length} parallel sentences found in the two packs (same English source sentence). Sentences: Tatoeba contributors, CC BY 2.0 FR.</p>
      ${rows.length ? html`<div class="table-wrap" style="margin-top:14px"><table class="t"><thead><tr><th>English</th><th>${nameOf2(a)}</th><th>${nameOf2(b)}</th></tr></thead><tbody>
        ${rows.slice(0, 150).map(r => html`<tr><td class="small muted">${r.en}</td><td><bdi dir="${dirA}" class="${`script-${pa.script}`}">${r.a[1]}</bdi></td><td><bdi dir="${dirB}" class="${`script-${pb.script}`}">${r.b[1]}</bdi></td></tr>`)}</tbody></table></div>`
      : html`<div class="card empty"><p>No shared sentences between these two packs. Try a language with a larger pack.</p></div>`}</div>`.toString();
  } catch (e) { el.innerHTML = html`<div class="page"><div class="callout warn">${e.message}</div></div>`.toString(); }
}

function table(cols, rows, course) {
  return html`<div class="table-wrap"><table class="t"><thead><tr>${cols.map(c => html`<th>${c}</th>`)}</tr></thead><tbody>${rows.map(r => html`<tr>${r.map((c, i) => html`<td>${i === 0 ? c : course ? tl(c, course) : c}</td>`)}</tr>`)}</tbody></table></div>`;
}

function detail(el, p) {
  const A = nameOf(p.a), B = nameOf(p.b, p.bName);
  const ca = COURSES[p.a];
  const vocab = p.vocab();
  const knows = S().profile.known.find(k => k.id === p.a || k.id === p.b) || (S().courses[p.a] || S().courses[p.b] ? { id: S().courses[p.a] ? p.a : p.b } : null);
  el.innerHTML = html`<div class="page">
    <a class="btn ghost sm" href="#/compare">${icon('back', 16)} All comparisons</a>
    <h1 style="margin:12px 0 6px">${p.title}</h1>
    ${p.note ? html`<div class="callout warn" style="margin:10px 0">${icon('info')}<div>${p.note}</div></div>` : ''}
    ${knows ? html`<div class="callout" style="margin:10px 0">${icon('bulb')}<div>You know or study <strong>${nameOf(knows.id)}</strong>. Transfer notes below show what carries over.</div></div>` : ''}
    ${vocab.length ? html`<div class="section-title"><h2>Vocabulary</h2>${p.b ? html`<button class="btn sm primary" data-a="quiz">${icon('practice', 16)} Dialect identification quiz</button>` : ''}</div>
      <div id="quiz"></div>
      ${table(['Meaning', A, B], vocab.map(v => [v.gloss, `${v.a}${v.aTr ? `  (${v.aTr})` : ''}`, v.b]), ca)}
      <p class="tiny faint" style="margin-top:6px">Derived from the verified course entries’ dialect fields.</p>` : ''}
    <div class="section-title"><h2>Grammar & sentence structure</h2></div>${table(['Feature', A, B], p.grammar)}
    <div class="section-title"><h2>Pronunciation</h2></div>${table(['Sound / feature', A, B], p.pronunciation)}
    <div class="grid g2" style="margin-top:22px"><div class="card"><h3>Writing systems</h3><p class="small muted" style="margin-top:6px">${p.writing}</p></div>
      <div class="card"><h3>Historical development</h3><p class="small muted" style="margin-top:6px">${p.history}</p></div></div>
    ${p.expressions.length ? html`<div class="section-title"><h2>Expressions</h2></div>${table([A, 'Meaning', B], p.expressions)}` : ''}
    <div class="grid g2" style="margin-top:22px">
      <div class="card"><h3>What transfers</h3><ul class="small">${p.transfer.map(t => html`<li>${t}</li>`)}</ul></div>
      <div class="card"><h3>False friends & misleading similarities</h3>${p.falseFriends.length ? table(['Word', `Meaning (${A})`, `Meaning (${B})`], p.falseFriends) : html`<p class="small muted">None catalogued yet.</p>`}</div>
    </div></div>`;
  el.querySelector('[data-a=quiz]')?.addEventListener('click', () => {
    const items = vocab.slice().sort(() => Math.random() - 0.5).slice(0, 12).map(r => dialectExercise(p, r, A, B));
    const host = el.querySelector('#quiz');
    createRunner(host, { course: ca, items, onFinish: sm => { host.innerHTML = html`<div class="card" style="margin-bottom:14px"><h3>Dialect identification: ${sm.correct}/${sm.total}</h3></div>`.toString(); } });
    host.scrollIntoView({ behavior: 'smooth' });
  });
}
