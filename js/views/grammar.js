import { html, raw, icon, tl } from '../lib/dom.js';
import { S, activeCourse, md } from '../app.js';
import { COURSES, LEVELS } from '../data/courses/registry.js';
import { grammarExercises, errorFixExercises, conjugationExercise } from '../core/exercises.js';
import { masteryStage } from '../core/fsrs.js';
import { hasTTS, speak } from '../core/speech.js';
import { createRunner } from '../ui/runner.js';
import { recorder } from '../ui/record.js';
import { byId } from '../data/catalog.js';

function mastery(state, course, g) {
  const ids = [...grammarExercises(course, g), ...errorFixExercises(course, g)].map(e => e.cardId);
  if (!ids.length) return null;
  const st = ids.map(id => masteryStage(state.cards[id]));
  return { pct: st.filter(x => x >= 2).length / ids.length, seen: st.filter(x => x > 0).length, n: ids.length };
}

export default function grammar(el, [courseId, gid]) {
  const course = COURSES[courseId] || activeCourse();
  if (!course) { el.innerHTML = html`<div class="page narrow"><div class="card empty"><a class="btn primary" href="#/library">Add a language</a></div></div>`; return; }
  if (gid) return topic(el, course, course.grammar.find(g => g.id === gid));
  const s = S();
  const byLevel = LEVELS.map(L => [L, course.grammar.filter(g => g.level === L && !g.intro)]).filter(([, list]) => list.length);
  // explanation lessons of generated units (patterns, topics, situations, reading strategy) are listed apart, collapsed
  const intros = LEVELS.map(L => [L, course.grammar.filter(g => g.level === L && g.intro)]).filter(([, list]) => list.length);
  el.innerHTML = html`<div class="page">
    <div class="page-head"><div><h1>Grammar Academy</h1><p>Every topic is open — no locked lessons. Each has a clear explanation, examples, common mistakes, exceptions, comparisons with languages you know, and practice.</p></div><span class="small muted">${course.name}</span></div>
    ${byLevel.length ? byLevel.map(([L, list]) => html`<div class="section-title"><h2>${L}</h2><span class="small muted">${list.length} topic${list.length > 1 ? 's' : ''}</span></div>
      <div class="grid auto">${list.map(g => { const m = mastery(s, course, g); return html`<a class="card" style="text-decoration:none;color:inherit" href="#/grammar/${course.id}/${g.id}">
        <h3>${g.title}</h3><p class="small muted" style="margin-top:6px">${g.summary}</p>
        ${m ? html`<div class="row" style="margin-top:10px"><div class="bar good" style="flex:1"><i style="width:${Math.round(m.pct * 100)}%"></i></div><span class="tiny faint">${m.seen}/${m.n} practised</span></div>` : ''}</a>`; })}</div>`)
      : html`<div class="callout">${icon('info')}<div>No grammar lessons have been authored for ${course.name} yet. Below is the English Wikipedia reference article on its grammar (CC BY-SA 4.0) — a real description by many contributors, not generated text. Practise with the real-sentence drills, and ask the tutor about anything unclear.</div></div><div id="gref" style="margin-top:14px"><p class="muted">Loading reference…</p></div>`}
    ${intros.length ? html`<div class="section-title" style="margin-top:24px"><h2>Unit explanations</h2><span class="small muted">${intros.reduce((n, [, l]) => n + l.length, 0)} generated from verified data</span></div><p class="small muted">Each generated unit (patterns, word sets, everyday situations, reading passages) opens with one of these: the construction or word set, the language’s documented features from WALS, and worked examples. Awaiting native-speaker review.</p>
      ${intros.map(([L, list]) => html`<details style="margin-top:8px"><summary>${L} · ${list.length}</summary><div class="grid auto" style="margin-top:8px">${list.map(g => html`<a class="card" style="text-decoration:none;color:inherit" href="#/grammar/${course.id}/${g.id}"><h3>${g.title}</h3><p class="small muted" style="margin-top:6px">${g.summary}</p></a>`)}</div></details>`)}` : ''}
  </div>`;
  if (!byLevel.length) loadReference(el.querySelector('#gref'), course);
}

async function loadReference(box, course) {
  try {
    const { grammarReference } = await import('../core/web.js');
    const ref = await grammarReference(course.name);
    if (!ref) { box.innerHTML = '<p class="muted">No reference article found.</p>'; return; }
    box.innerHTML = html`<div class="card"><div class="row between"><h2>${ref.title}</h2><a class="small" href="${ref.url}" target="_blank" rel="noopener">Wikipedia · CC BY-SA 4.0</a></div>
      ${ref.sections.map((sec, i) => html`<details class="disc" style="margin-top:10px" ${i === 0 ? 'open' : ''}><summary>${sec.title}</summary>${sec.paras.map(p => html`<p class="small">${p}</p>`)}</details>`)}</div>`.toString();
  } catch (e) { box.innerHTML = html`<div class="callout warn">${icon('info')}<div>Couldn’t load the reference (${e.message}). It needs a connection.</div></div>`.toString(); }
}

function verbTable(course, verb, tense) {
  const forms = verb.tenses[tense];
  return html`<div class="table-wrap"><table class="t"><thead><tr><th colspan="2">${tl(verb.inf, course)} — ${verb.gloss} · ${tense}</th></tr></thead><tbody>
    ${forms.map((f, i) => { const [main, alt] = f.split('/'); return html`<tr><td class="muted">${course.persons[i] || ''}</td><td><button class="btn ghost sm" data-say="${main}" style="padding:0 6px">${tl(main, course)}</button>${alt && course.translit ? html` <span class="faint small">${alt}</span>` : alt ? html` <span class="faint small">/ ${alt}</span>` : ''}</td></tr>`; })}</tbody></table></div>`;
}

function topic(el, course, g) {
  if (!g) { el.innerHTML = '<div class="page narrow"><p>Topic not found.</p></div>'; return; }
  const s = S();
  const knownIds = new Set(s.profile.known.map(k => k.id).concat(Object.keys(s.courses)));
  const compares = Object.entries(g.compare || {}).sort(([a], [b]) => (knownIds.has(b) ? 1 : 0) - (knownIds.has(a) ? 1 : 0));
  const verbs = (g.verbTable || []).map(inf => course.verbs.find(v => v.inf === inf)).filter(v => v && v.tenses[g.tense]);
  const tts = hasTTS(course);
  const label = k => byId[k]?.name || COURSES[k]?.name || ({ en: 'English', MSA: 'Modern Standard Arabic', Levantine: 'Levantine Arabic', Egyptian: 'Egyptian Arabic' })[k] || k;
  el.innerHTML = html`<div class="page narrow">
    <a class="btn ghost sm" href="#/grammar">${icon('back', 16)} Grammar Academy</a>
    <div class="row" style="margin-top:12px"><span class="tag">${g.level}</span><span class="tag verified">Course content</span></div>
    <h1 style="margin:8px 0 6px">${g.title}</h1><p class="muted" style="font-size:1.08rem">${g.summary}</p>
    <div class="card md" style="margin-top:16px">${(g.body || []).map(p => html`<p>${raw(md(p))}</p>`)}</div>
    ${g.table ? html`<h3 style="margin:22px 0 10px">${g.table.title}</h3><div class="table-wrap"><table class="t"><thead><tr>${g.table.cols.map(c => html`<th>${c}</th>`)}</tr></thead><tbody>${g.table.rows.map(r => html`<tr>${r.map((c, i) => html`<td>${i === 0 && g.table.cols[0] !== '' && g.table.cols[0] !== 'possessor' ? tl(c, course) : tl(c, course)}</td>`)}</tr>`)}</tbody></table></div>` : ''}
    ${verbs.length ? html`<h3 style="margin:22px 0 10px">Conjugation ${tts ? html`<span class="tiny faint">(tap a form to hear it)</span>` : ''}</h3><div class="grid ${verbs.length > 1 ? 'g2' : ''}">${verbs.map(v => verbTable(course, v, g.tense))}</div>` : ''}
    ${g.examples?.length ? html`<h3 style="margin:22px 0 10px">Examples</h3><div class="stack">${g.examples.map(([t, e]) => html`<div class="card flat row nowrap">${tts ? html`<button class="btn ghost icon sm" data-say="${t}" aria-label="Play">${icon('volume', 16)}</button>` : ''}<div><div style="font-size:1.1rem">${tl(t, course)}</div><div class="small muted">${e}</div></div></div>`)}</div>` : ''}
    ${g.mistakes?.length ? html`<h3 style="margin:22px 0 10px">Common mistakes</h3><div class="stack">${g.mistakes.map(m => html`<div class="card flat"><div><span style="color:var(--bad)">✗</span> <s>${tl(m.wrong, course)}</s></div><div><span style="color:var(--good)">✓</span> ${tl(m.right, course)}</div><div class="small muted">${m.why}</div></div>`)}</div>` : ''}
    ${g.exceptions?.length ? html`<h3 style="margin:22px 0 10px">Exceptions</h3><ul>${g.exceptions.map(x => html`<li>${x}</li>`)}</ul>` : ''}
    ${compares.length ? html`<h3 style="margin:22px 0 10px">Compared with other languages</h3><div class="stack">${compares.map(([k, t]) => html`<div class="callout">${icon('compare')}<div><strong>${label(k)}${knownIds.has(k) ? ' (you know this)' : ''}:</strong> ${t}</div></div>`)}</div>` : ''}
    <div class="card" style="margin-top:24px"><h3>Practice</h3><p class="small muted">Guided practice shows hints and explanations; independent practice and the mastery check do not. Results feed your spaced-repetition schedule.</p>
      <div class="row" style="margin-top:10px"><button class="btn" data-run="guided">Guided practice</button><button class="btn" data-run="independent">Independent practice</button><button class="btn primary" data-run="mastery">Mastery check</button></div></div>
    <div id="run" style="margin-top:16px"></div></div>`;
  el.onclick = e => {
    const sb = e.target.closest('[data-say]'); if (sb) { speak(sb.dataset.say, course); return; }
    const r = e.target.closest('[data-run]')?.dataset.run; if (!r) return;
    const base = [...grammarExercises(course, g), ...errorFixExercises(course, g), ...verbs.flatMap(v => v.tenses[g.tense].map((_, p) => conjugationExercise(course, v, g.tense, p)))];
    if (!base.length) { el.querySelector('#run').innerHTML = '<p class="muted">No drills for this topic yet.</p>'; return; }
    const items = (r === 'guided' ? base.map(x => ({ ...x, sub: x.sub || x.explain })) : r === 'mastery' ? base.map(x => ({ ...x, hint: null })) : base.map(x => ({ ...x, hint: null }))).sort(() => Math.random() - 0.5);
    const host = el.querySelector('#run'); const rec = recorder();
    createRunner(host, { course, items, onAnswer: rec.onAnswer, onOverride: rec.onOverride, onFinish: sm => {
      const pct = sm.total ? sm.correct / sm.total : 0;
      host.innerHTML = html`<div class="card"><h3>${r === 'mastery' ? (pct >= 0.9 ? 'Mastery demonstrated' : 'Not yet mastered') : 'Practice complete'}: ${sm.correct}/${sm.total}</h3>
        <p class="small muted">${r === 'mastery' ? (pct >= 0.9 ? 'You can now rely on spaced review to maintain this topic.' : 'Revisit the explanation and common mistakes, then try guided practice.') : 'These items will return in your reviews.'}</p></div>`.toString();
    } });
    host.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };
}
