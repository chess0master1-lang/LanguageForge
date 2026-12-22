import { html, icon, tl } from '../lib/dom.js';
import { store, S, activeCourse, sheet } from '../app.js';
import { COURSES } from '../data/courses/registry.js';
import { masteryStage, STAGE_LABEL, currentR } from '../core/fsrs.js';
import { cardId } from '../core/learner.js';
import { FACETS } from '../core/facets.js';
import { vocabExercise } from '../core/exercises.js';
import { hasTTS, speak } from '../core/speech.js';
import { createRunner } from '../ui/runner.js';
import { recorder } from '../ui/record.js';

export default function vault(el, [courseId]) {
  const course = COURSES[courseId] || activeCourse();
  if (!course) { el.innerHTML = html`<div class="page narrow"><div class="card empty"><a class="btn primary" href="#/library">Add a language</a></div></div>`; return; }
  const f = { q: '', cat: '', stage: '', scope: 'learned', sel: new Set() };
  const cats = [...new Set(course.vocab.map(v => v.cat))].sort();
  const draw = () => {
    const s = S();
    const card = v => s.cards[cardId(course.id, 'v', v.id)];
    const list = course.vocab.filter(v => {
      if (v.reserved) return false;   // kept unseen for examinations
      const c = card(v); const st = masteryStage(c);
      if (f.scope === 'learned' && (!c || c.state === 'new')) return false;
      if (f.cat && v.cat !== f.cat) return false;
      if (f.stage !== '' && String(st) !== f.stage) return false;
      const q = f.q.toLowerCase();
      return !q || v.t.toLowerCase().includes(q) || v.g.toLowerCase().includes(q) || (v.tr || '').toLowerCase().includes(q);
    });
    const learned = course.vocab.filter(v => card(v) && card(v).state !== 'new').length;
    const decks = Object.entries(s.decks).filter(([, d]) => d.courseId === course.id);
    const personal = s.custom[`${course.id}:words`] || [];
    el.innerHTML = html`<div class="page">
      <div class="page-head"><div><h1>Vocabulary Vault</h1><p>Everything you’ve learned in ${course.name}, with its memory state and next review. ${learned} of ${course.vocab.length} course entries learned.</p></div>
        <div class="row"><button class="btn sm primary" data-a="dict">${icon('search', 16)} Dictionary</button>${course.words?.length ? html`<button class="btn sm" data-a="freq">Frequency list</button>` : ''}<button class="btn sm" data-a="csv">${icon('download', 16)} Export CSV</button></div></div>
      <div class="card flat stack" style="margin-bottom:14px">
        <div class="row nowrap"><span class="faint">${icon('search')}</span><input class="input" id="q" placeholder="Search words, meanings, transliteration…" value="${f.q}"></div>
        <div class="row"><div class="seg"><button data-scope="learned" aria-pressed="${f.scope === 'learned'}">Learned</button><button data-scope="all" aria-pressed="${f.scope === 'all'}">Whole course glossary</button></div>
          <select class="input" id="cat" style="max-width:200px"><option value="">All categories</option>${cats.map(c => html`<option ${f.cat === c ? 'selected' : ''}>${c}</option>`)}</select>
          <select class="input" id="stage" style="max-width:200px"><option value="">Any mastery</option>${STAGE_LABEL.map((l, i) => html`<option value="${i}" ${f.stage === String(i) ? 'selected' : ''}>${l}</option>`)}</select></div>
      </div>
      ${f.sel.size ? html`<div class="callout" style="margin-bottom:12px"><span>${f.sel.size} selected</span><span class="spacer"></span><button class="btn sm primary" data-a="deck">Create deck</button><button class="btn sm" data-a="study-sel">Study now</button><button class="btn sm ghost" data-a="clear">Clear</button></div>` : ''}
      ${list.length ? html`<div class="table-wrap"><table class="t"><thead><tr><th></th><th>Word</th><th>Meaning</th><th>Category</th><th>Mastery</th><th>Recall now</th><th>Next review</th></tr></thead><tbody>
        ${list.map(v => { const c = card(v); const st = masteryStage(c); const r = currentR(c); return html`<tr>
          <td><input type="checkbox" data-sel="${v.id}" ${f.sel.has(v.id) ? 'checked' : ''} aria-label="Select ${v.g}"></td>
          <td><button class="btn ghost sm" data-word="${v.id}" style="padding:0 6px;font-size:1rem">${tl(v.t, course)}</button>${v.tr ? html`<div class="tiny faint">${v.tr}</div>` : ''}</td>
          <td>${v.g}${v.gen ? html` <span class="tiny faint">(${v.gen})</span>` : ''}</td><td class="small muted">${v.cat}</td>
          <td><span class="tag ${st >= 3 ? 'verified' : st >= 1 ? 'starter' : ''}">${STAGE_LABEL[st]}</span></td>
          <td class="small">${r == null ? '—' : `${Math.round(r * 100)}%`}</td>
          <td class="small muted">${!c || c.state === 'new' ? '—' : c.due <= Date.now() ? 'due now' : new Date(c.due).toLocaleDateString()}</td></tr>`; })}</tbody></table></div>`
      : html`<div class="card empty"><p>${f.scope === 'learned' ? 'Nothing learned yet with these filters. Start a lesson, or switch to the whole glossary.' : 'No entries match.'}</p></div>`}
      <div class="grid g2" style="margin-top:22px">
        <div class="card"><h3>Your decks</h3>${decks.length ? html`<div class="list">${decks.map(([id, d]) => html`<div class="list-item"><strong style="flex:1">${d.name}</strong><span class="tiny faint">${d.ids.length} words</span><button class="btn sm" data-study="${id}">Study</button><button class="btn sm ghost" data-deldeck="${id}" aria-label="Delete deck">${icon('x', 16)}</button></div>`)}</div>` : html`<p class="small muted">Select words in the table to build a custom deck.</p>`}</div>
        <div class="card"><h3>Personal entries</h3>${personal.length ? html`<div class="list">${personal.map((w, i) => html`<div class="list-item"><span style="flex:1">${tl(w.t, course)} — ${w.g}</span><span class="tag">your entry</span><button class="btn sm ghost" data-delp="${i}" aria-label="Remove">${icon('x', 16)}</button></div>`)}</div>` : html`<p class="small muted">Words you add from Immersion that aren’t in the verified glossary appear here, labelled as your own entries.</p>`}</div>
      </div></div>`;
    const q = el.querySelector('#q'); q.oninput = () => { f.q = q.value; const p = q.selectionStart; draw(); const n = el.querySelector('#q'); n.focus(); n.setSelectionRange(p, p); };
  };
  el.onchange = e => {
    if (e.target.id === 'cat') { f.cat = e.target.value; draw(); }
    if (e.target.id === 'stage') { f.stage = e.target.value; draw(); }
    if (e.target.dataset.sel) { e.target.checked ? f.sel.add(e.target.dataset.sel) : f.sel.delete(e.target.dataset.sel); draw(); }
  };
  el.onclick = e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.scope) { f.scope = b.dataset.scope; draw(); }
    if (b.dataset.word) detail(course, course.byVocabId[b.dataset.word]);
    if (b.dataset.a === 'clear') { f.sel.clear(); draw(); }
    if (b.dataset.a === 'deck') { const name = prompt('Deck name', `Deck ${Object.keys(S().decks).length + 1}`); if (name) { store.update(s => { s.decks[`d${Date.now()}`] = { name, courseId: course.id, ids: [...f.sel] }; }); f.sel.clear(); draw(); } }
    if (b.dataset.a === 'study-sel') study(el, course, [...f.sel]);
    if (b.dataset.study) study(el, course, S().decks[b.dataset.study].ids);
    if (b.dataset.deldeck && confirm('Delete this deck? Words stay in your vault.')) { store.update(s => { delete s.decks[b.dataset.deldeck]; }); draw(); }
    if (b.dataset.delp) { store.update(s => { s.custom[`${course.id}:words`].splice(Number(b.dataset.delp), 1); }); draw(); }
    if (b.dataset.a === 'csv') exportCSV(course);
    if (b.dataset.a === 'freq') freqList(el, course);
    if (b.dataset.a === 'dict') dictionary(el, course);
  };
  draw();
}

/** Two-way dictionary: English → the language (bundled, data/dict/<id>.json) and the language → English (the course's words,
 *  with a live Wiktionary look-up for anything else). */
function dictionary(el, course) {
  let q = '', dict = null, status = 'Loading the dictionary…';
  import('../data/packs.js').then(async P => {
    dict = await P.loadDict(course.dictId || course.id);
    status = dict ? `${dict.n.toLocaleString()} English entries · ${dict.source} · ${dict.license}` : 'No English → ' + course.name + ' dictionary file for this course yet; the search below still covers the course’s own words.';
    draw(P);
  });
  const draw = P => {
    const en = P && dict ? P.lookupEnglish(dict, q) : [];
    const tgt = P && q ? P.lookupTarget(course, q) : [];
    el.innerHTML = html`<div class="page narrow"><button class="btn ghost sm" data-back>${icon('back', 16)} Vault</button>
      <h1 style="margin:10px 0 4px">${course.name} dictionary</h1>
      <p class="muted small">Type an English word to find it in ${course.name}, or a ${course.name} word to find its meaning.</p>
      <div class="row nowrap" style="margin:12px 0"><span class="faint">${icon('search')}</span><input class="input" id="dq" placeholder="e.g. house, to eat, beautiful" value="${q}" autocomplete="off"></div>
      ${q ? html`
        <h3>English → ${course.name}</h3>
        ${en.length ? html`<div class="stack">${en.map(x => html`<div class="card flat"><strong>${x.en}</strong><div class="row" style="margin-top:6px">${x.rows.map(([w, pos, sense, rom]) => html`<button class="btn sm ghost" data-def="${w}" title="${sense || pos || ''}">${tl(w, course)}${rom ? html` <span class="tiny faint">${rom}</span>` : ''}${pos ? html` <span class="tiny faint">${pos}</span>` : ''}</button>`)}</div></div>`)}</div>` : html`<p class="small muted">No English entry starts with “${q}”.</p>`}
        <h3 style="margin-top:16px">${course.name} → English</h3>
        ${tgt.length ? html`<div class="stack">${tgt.map(v => html`<div class="card flat"><strong>${tl(v.t, course)}</strong>${v.tr ? html` <span class="tiny faint">${v.tr}</span>` : ''}<div class="small">${v.g}</div></div>`)}</div>` : ''}
        <button class="btn sm" data-def="${q}">Look up “${q}” on Wiktionary</button>` : ''}
      <p class="tiny faint" style="margin-top:16px">${status} Tap a word to see its full Wiktionary entry.</p></div>`.toString();
    const inp = el.querySelector('#dq');
    inp.oninput = () => { q = inp.value; const p = inp.selectionStart; draw(P); const n = el.querySelector('#dq'); n.focus(); n.setSelectionRange(p, p); };
    if (document.activeElement === document.body) inp.focus();
  };
  el.onclick = async e => {
    if (e.target.closest('[data-back]')) { vault(el, [course.id]); return; }
    const d = e.target.closest('[data-def]'); if (!d) return;
    const { wiktionary, wiktionaryCodes } = await import('../core/web.js');
    const { el: sh } = sheet(html`<div class="row between"><h2>${tl(d.dataset.def, course)}</h2><button class="btn ghost icon sm" data-close>${icon('x')}</button></div><div id="def" class="small"><p class="muted">Looking up Wiktionary…</p></div>`.toString(), { label: 'Definition' });
    const res = await wiktionary(d.dataset.def, wiktionaryCodes(course));
    sh.querySelector('#def').innerHTML = res ? html`${res.entries.map(en => html`<p><span class="tag">${en.pos}</span></p><ol>${en.defs.map(x => html`<li>${x}</li>`)}</ol>`)}<p class="tiny faint">Wiktionary · CC BY-SA · <a href="${res.url}" target="_blank" rel="noopener">open</a></p>`.toString() : '<p class="muted">No Wiktionary entry found for this form.</p>';
  };
  draw(null);
}

function detail(course, v) {
  const c = S().cards[cardId(course.id, 'v', v.id)];
  const { el } = sheet(html`<div class="row between"><h2>${tl(v.t, course)}</h2><button class="btn ghost icon sm" data-close>${icon('x')}</button></div>
    ${v.tr ? html`<p class="muted">${v.tr}</p>` : ''}<p style="font-size:1.12rem"><strong>${v.g}</strong></p>
    <p class="small muted">${[v.pos, v.gen && `gender ${v.gen}`, v.reg, v.lvl, v.cat].filter(Boolean).join(' · ')}</p>
    ${v.ex ? html`<div class="card flat" style="margin-top:10px">${tl(v.ex[0], course)}<div class="small muted">${v.ex[1]}</div></div>` : ''}
    ${v.forms?.length ? html`<p class="small" style="margin-top:10px"><strong>Forms:</strong> ${v.forms.map(x => html`${tl(x, course)} `)}</p>` : ''}
    ${v.note ? html`<p class="small">${v.note}</p>` : ''}
    ${v.dial ? html`<h3 style="margin-top:12px">Dialect differences</h3><ul class="small">${Object.entries(v.dial).map(([k, x]) => html`<li><strong>${k}</strong>: ${x}</li>`)}</ul>` : ''}
    <h3 style="margin-top:12px">Memory</h3><p class="small muted">${c && c.state !== 'new' ? `Stage: ${STAGE_LABEL[masteryStage(c)]} · stability ${c.s.toFixed(1)} days · difficulty ${c.d.toFixed(1)}/10 · ${c.reps} reviews, ${c.lapses} lapses · next ${new Date(c.due).toLocaleString()}` : 'Not learned yet.'}</p>
    ${c?.f ? html`<div class="facets">${Object.entries(FACETS).map(([k, l]) => { const x = c.f[k]; return html`<div><span>${l}</span><span class="bar"><i style="width:${x ? Math.round(x[1] * 100) : 0}%"></i></span><span class="tiny faint">${x ? `${x[0]} answer${x[0] === 1 ? '' : 's'}` : 'not tried'}</span></div>`; })}</div>` : ''}
    ${hasTTS(course) ? html`<button class="btn" data-a="say">${icon('volume')} Pronounce</button>` : ''}`.toString(), { label: 'Word' });
  el.querySelector('[data-a=say]')?.addEventListener('click', () => speak(v.t, course));
}

function study(el, course, ids) {
  const items = ids.map(id => course.byVocabId[id]).filter(Boolean).flatMap(v => [vocabExercise(course, v, S().cards[cardId(course.id, 'v', v.id)], { forceType: 'recall' })]).sort(() => Math.random() - 0.5);
  const host = document.createElement('div'); host.className = 'page'; el.innerHTML = ''; el.append(host);
  const rec = recorder();
  createRunner(host, { course, items, exitHref: '#/vault', onAnswer: rec.onAnswer, onOverride: rec.onOverride, onFinish: sm => { host.innerHTML = html`<div class="runner"><div class="card"><h2>${sm.correct}/${sm.total}</h2><a class="btn" href="#/vault">Back to vault</a></div></div>`.toString(); } });
}

function exportCSV(course) {
  const s = S();
  const q = x => `"${String(x ?? '').replace(/"/g, '""')}"`;
  const rows = [['term', 'transliteration', 'meaning', 'pos', 'gender', 'category', 'level', 'stage', 'stability_days', 'next_review']];
  for (const v of course.vocab) { const c = s.cards[cardId(course.id, 'v', v.id)]; if (!c || c.state === 'new') continue; rows.push([v.t, v.tr, v.g, v.pos, v.gen, v.cat, v.lvl, STAGE_LABEL[masteryStage(c)], c.s.toFixed(2), new Date(c.due).toISOString()]); }
  const blob = new Blob(['﻿' + rows.map(r => r.map(q).join(',')).join('\n')], { type: 'text/csv' });
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = `languageforge-${course.id}-vault.csv`; a.click();
}

/** Most frequent words in the language's corpus, with Wiktionary look-up and a real example sentence. */
function freqList(el, course) {
  const words = course.words || [];
  const sentences = course.vocab.filter(v => v.sentence);
  const known = new Set(sentences.filter(v => { const c = S().cards[cardId(course.id, 'v', v.id)]; return c && c.state === 'review'; }).flatMap(v => v.t.toLowerCase().split(/[\s.,!?;:¿¡"“”«»]+/)));
  let page = 0; const per = 50;
  const draw = () => {
    const rows = words.slice(page * per, page * per + per);
    el.innerHTML = html`<div class="page"><button class="btn ghost sm" data-back>${icon('back', 16)} Vault</button>
      <h1 style="margin:10px 0 4px">${course.name}: most frequent words</h1>
      <p class="muted small">Ranked by frequency in the course corpus (${course.packCode?.startsWith('cop_') ? 'Coptic SCRIPTORIUM lemmas' : 'Tatoeba sentences'}). A small set of very frequent words covers most of everyday text — learn these first. ✓ = appears in a sentence you have in long-term review.</p>
      <div class="table-wrap" style="margin-top:12px"><table class="t"><thead><tr><th>#</th><th>Word</th><th>Example</th><th></th></tr></thead><tbody>
      ${rows.map(([w, c, ex], i) => { const exv = typeof ex === 'number' && !sentences[ex]?.reserved ? sentences[ex] : null; return html`<tr><td class="faint">${page * per + i + 1}</td><td><strong>${tl(w, course)}</strong> ${known.has(w.toLowerCase()) ? '✓' : ''}${typeof ex === 'string' ? html` <span class="tag">${ex}</span>` : ''}</td><td class="small">${exv ? html`${tl(exv.t, course)}<div class="faint">${exv.en[0]}</div>` : ''}</td><td class="row nowrap"><button class="btn sm ghost" data-def="${w}">Define</button><button class="btn sm ghost" data-kwic="${w}">Examples</button></td></tr>`; })}</tbody></table></div>
      <div class="row" style="margin-top:12px"><button class="btn" data-pg="-1" ${page ? '' : 'disabled'}>Previous</button><span class="small faint">${page * per + 1}–${Math.min(words.length, page * per + per)} of ${words.length}</span><button class="btn" data-pg="1" ${(page + 1) * per >= words.length ? 'disabled' : ''}>Next</button></div></div>`.toString();
  };
  el.onclick = async e => {
    if (e.target.closest('[data-back]')) { vault(el, [course.id]); return; }
    const g = e.target.closest('[data-pg]'); if (g) { page += Number(g.dataset.pg); draw(); window.scrollTo(0, 0); return; }
    const k = e.target.closest('[data-kwic]');
    if (k) {
      const w = k.dataset.kwic.toLowerCase();
      const esc = w.replace(/[.*+?^${}()|[\]\\]/g, ch => '\\' + ch);
      const re = course.charTokens ? null : new RegExp('(^|[^\\p{L}])' + esc + '([^\\p{L}]|$)', 'iu');
      const hits = sentences.filter(v => !v.reserved && (re ? re.test(v.t) : v.t.includes(w))).slice(0, 25);
      sheet(html`<div class="row between"><h2>“${tl(k.dataset.kwic, course)}” in context</h2><button class="btn ghost icon sm" data-close>${icon('x')}</button></div>
        <p class="tiny faint">${hits.length} real sentence${hits.length === 1 ? '' : 's'} from the course corpus.</p>
        <div class="stack" style="margin-top:8px">${hits.map(v => html`<div class="card flat"><div>${tl(v.t, course)}</div><div class="small muted">${v.en[0]}</div>${v.audio ? html`<button class="btn sm ghost" data-au="${v.audio[0]}">${icon('volume', 14)} Native audio</button>` : ''}</div>`)}</div>`.toString(), { label: 'Examples' }).el.addEventListener('click', ev => { const au = ev.target.closest('[data-au]'); if (au) new Audio(`https://tatoeba.org/audio/download/${au.dataset.au}`).play().catch(() => {}); });
      return;
    }
    const d = e.target.closest('[data-def]'); if (!d) return;
    const { wiktionary, wiktionaryCodes } = await import('../core/web.js');
    const { el: sh } = sheet(html`<div class="row between"><h2>${tl(d.dataset.def, course)}</h2><button class="btn ghost icon sm" data-close>${icon('x')}</button></div><div id="def" class="small"><p class="muted">Looking up Wiktionary…</p></div>`.toString(), { label: 'Definition' });
    const res = await wiktionary(d.dataset.def, wiktionaryCodes(course));
    sh.querySelector('#def').innerHTML = res ? html`${res.entries.map(en => html`<p><span class="tag">${en.pos}</span></p><ol>${en.defs.map(x => html`<li>${x}</li>`)}</ol>`)}<p class="tiny faint">Wiktionary · CC BY-SA · <a href="${res.url}" target="_blank" rel="noopener">open</a></p>`.toString() : '<p class="muted">No Wiktionary entry found for this form.</p>';
  };
  draw();
}
