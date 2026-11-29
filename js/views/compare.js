import { html, icon, tl } from '../lib/dom.js';
import { S } from '../app.js';
import { COURSES } from '../data/courses/index.js';
import { PAIRS, pairById } from '../data/comparisons.js';
import { dialectExercise } from '../core/exercises.js';
import { createRunner } from '../ui/runner.js';

const nameOf = (id, fallback) => COURSES[id]?.name || fallback || id;

export default function compare(el, [pairId]) {
  if (pairId && pairById[pairId]) return detail(el, pairById[pairId]);
  const known = new Set([...S().profile.known.map(k => k.id), ...Object.keys(S().courses)]);
  el.innerHTML = html`<div class="page">
    <div class="page-head"><div><h1>Language Comparison</h1><p>Side-by-side differences in vocabulary, grammar, pronunciation and writing — plus what genuinely transfers and the false friends that don’t.</p></div></div>
    <div class="grid auto">${PAIRS.map(p => { const rel = known.has(p.a) || known.has(p.b); return html`<a class="lang-card" style="--hue:${COURSES[p.a]?.hue}" href="#/compare/${p.id}">
      ${rel ? html`<span class="tag verified">Relevant to you</span>` : ''}<h3>${p.title}</h3>
      <div class="meta">${p.vocab().length} vocabulary pairs · ${p.grammar.length} grammar contrasts · ${p.falseFriends.length} false friends</div></a>`; })}</div>
  </div>`;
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
