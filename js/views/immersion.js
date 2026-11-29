import { html, icon, tl, esc } from '../lib/dom.js';
import { store, S, activeCourse, sheet } from '../app.js';
import { COURSES, lookupWord } from '../data/courses/index.js';
import { hasTTS, speak } from '../core/speech.js';
import { newCard } from '../core/fsrs.js';
import { cardId, addStudyTime, ensureCourse } from '../core/learner.js';
import { comprehensionExercises } from '../core/exercises.js';
import { createRunner } from '../ui/runner.js';
import { recorder } from '../ui/record.js';

export default function immersion(el, [courseId, kind, id]) {
  const course = COURSES[courseId] || activeCourse();
  if (!course) { el.innerHTML = html`<div class="page narrow"><div class="card empty"><a class="btn primary" href="#/languages">Add a language</a></div></div>`; return; }
  if (kind) return reader(el, course, kind, id);
  const items = [...course.texts.map(t => ({ ...t, k: 'text' })), ...course.dialogues.map(d => ({ ...d, k: 'dialogue', kind: 'Dialogue', source: 'Original (LanguageForge)', license: 'Original work' }))];
  const imm = S().profile.immersion || 0;
  el.innerHTML = html`<div class="page">
    <div class="page-head"><div><h1>Immersion</h1><p>Level-appropriate reading and listening. Tap any word for its meaning, pronunciation and grammar, and save it to your reviews in one tap.</p></div></div>
    <div class="card" style="margin-bottom:18px"><div class="setting"><div class="txt"><strong>Progressive interface immersion</strong><small>Gradually replaces navigation and buttons with ${course.name}${course.ui && Object.keys(course.ui).length ? '' : ' (no interface translation authored for this language yet)'}.</small></div>
      <div class="seg">${['Off', 'Navigation', '+ Buttons', 'Maximum'].map((l, i) => html`<button data-imm="${i}" aria-pressed="${imm === i}">${l}</button>`)}</div></div></div>
    ${items.length ? html`<div class="grid auto">${items.map(t => html`<a class="lang-card" style="--hue:${course.hue}" href="#/immersion/${course.id}/${t.k}/${t.id}">
      <div class="row"><span class="tag">${t.level}</span><span class="tag">${t.kind}</span></div><h3>${t.title}</h3>
      <div class="meta">${(t.paras || t.lines).length} ${t.k === 'text' ? 'paragraphs' : 'lines'} · ${t.qs?.length || 0} questions</div>
      <div class="tiny faint" style="margin-top:auto">${t.source} · ${t.license}</div></a>`)}</div>`
    : html`<div class="card empty"><p>No reading or listening texts have been authored for ${course.name} yet.</p></div>`}
    <div class="callout" style="margin-top:20px">${icon('info')}<div>Every text lists its source and licence. Only original, public-domain or openly licensed material is included. News, podcasts, audiobooks and songs require licensed sources and are not bundled; integrating openly licensed corpora (e.g. Tatoeba sentences, CC BY 2.0 FR) is on the roadmap.</div></div>
  </div>`;
  el.onclick = e => { const b = e.target.closest('[data-imm]'); if (b) { store.update(s => { s.profile.immersion = Number(b.dataset.imm); }); location.reload(); } };
}

function tokens(text) { return text.split(/(\s+|[.,!?;:¡¿«»"“”()·،؛؟]+)/u).filter(x => x !== ''); }

function reader(el, course, kind, id) {
  const item = kind === 'text' ? course.texts.find(t => t.id === id) : course.dialogues.find(d => d.id === id);
  if (!item) { el.innerHTML = '<div class="page narrow"><p>Text not found.</p></div>'; return; }
  const t0 = Date.now();
  const rows = kind === 'text' ? item.paras.map(([t, g]) => ({ t, g })) : item.lines.map(([sp, t, g]) => ({ sp, t, g }));
  const tts = hasTTS(course);
  const known = w => { const v = lookupWord(course, w); return v && S().cards[cardId(course.id, 'v', v.id)]; };
  let showTr = false;
  const draw = () => {
    el.innerHTML = html`<div class="page narrow">
      <a class="btn ghost sm" href="#/immersion">${icon('back', 16)} Immersion</a>
      <div class="row" style="margin-top:12px"><span class="tag">${item.level}</span><span class="tag">${kind === 'text' ? item.kind : 'Dialogue'}</span></div>
      <h1 style="margin:8px 0 4px">${item.title}</h1><p class="tiny faint">${item.source || 'Original (LanguageForge)'} · ${item.license || 'Original work'}</p>
      <div class="row" style="margin:14px 0">${tts ? html`<button class="btn sm" data-a="all">${icon('play', 16)} Read aloud</button>` : html`<span class="tiny faint">No ${course.name} voice on this device.</span>`}
        <button class="btn sm" data-a="tr">${showTr ? 'Hide' : 'Show'} translations</button><span class="tiny faint">Tap a word. Dotted = already in your reviews.</span></div>
      <article class="reader card" dir="${course.dir}" lang="${course.bcp47}">
        ${rows.map((r, i) => html`<p>${r.sp ? html`<strong>${r.sp}: </strong>` : ''}<span class="${`script-${course.script}`}">${tokens(r.t).map(tok => /^\s+$/.test(tok) || /^[.,!?;:¡¿«»"“”()·،؛؟]+$/u.test(tok) ? tok : html`<span class="w ${known(tok) ? 'known' : ''}" data-w="${tok}" tabindex="0">${tok}</span>`)}</span>
          ${tts ? html` <button class="btn ghost icon sm" data-line="${i}" aria-label="Play line">${icon('volume', 16)}</button>` : ''}</p>${showTr ? html`<span class="tr" dir="ltr">${r.g}</span>` : ''}`)}
      </article>
      ${item.qs?.length ? html`<div class="row" style="margin-top:16px"><span class="spacer"></span><button class="btn primary lg" data-a="quiz">Check comprehension ${icon('arrow')}</button></div>` : ''}
      <div id="quiz"></div></div>`;
  };
  el.onclick = e => {
    const w = e.target.closest('[data-w]'); if (w) return wordSheet(course, w.dataset.w, () => draw());
    const ln = e.target.closest('[data-line]'); if (ln) return speak(rows[Number(ln.dataset.line)].t, course);
    const a = e.target.closest('[data-a]')?.dataset.a;
    if (a === 'tr') { showTr = !showTr; draw(); }
    if (a === 'all') (async () => { for (const r of rows) if (!(await speak(r.t, course, { rate: 0.92 }))) break; })();
    if (a === 'quiz') {
      store.update(s => { ensureCourse(s, course.id); addStudyTime(s, course.id, (Date.now() - t0) / 60000); s.courses[course.id].seen[item.id] = (s.courses[course.id].seen[item.id] || 0) + 1; });
      const host = el.querySelector('#quiz'); const rec = recorder();
      createRunner(host, { course, items: comprehensionExercises(course, item, kind).map(x => ({ ...x, context: null })), onAnswer: rec.onAnswer, onOverride: rec.onOverride,
        onFinish: sm => { store.update(s => s.log.push({ t: Date.now(), c: course.id, type: 'reading-done', ok: sm.correct === sm.total ? 1 : 0 })); host.innerHTML = html`<div class="card" style="margin-top:14px"><h3>${sm.correct}/${sm.total} correct</h3><p class="muted small">Re-read with translations hidden in a few days — repeated reading of the same text builds fluency.</p></div>`.toString(); } });
      host.scrollIntoView({ behavior: 'smooth' });
    }
  };
  el.onkeydown = e => { const w = e.target.closest('[data-w]'); if (w && e.key === 'Enter') wordSheet(course, w.dataset.w, () => draw()); };
  draw();
}

export function wordSheet(course, word, onChange) {
  const v = lookupWord(course, word);
  const id = v ? cardId(course.id, 'v', v.id) : null;
  const saved = id && S().cards[id];
  const related = v ? course.vocab.filter(x => x.cat === v.cat && x.id !== v.id).slice(0, 6) : [];
  const { el, close } = sheet(html`
    <div class="row between"><h2>${tl(v ? v.t : word, course)}</h2><button class="btn ghost icon sm" data-close aria-label="Close">${icon('x')}</button></div>
    ${v ? html`
      ${v.tr ? html`<p class="muted">${v.tr}</p>` : ''}
      <p style="font-size:1.15rem;margin-top:6px"><strong>${v.g}</strong></p>
      <p class="small muted">${[v.pos, v.gen && `gender: ${v.gen}`, v.reg, `level ${v.lvl}`, v.cat].filter(Boolean).join(' · ')}${v.t !== word ? ` · “${word}” is a form of this entry` : ''}</p>
      ${v.ex ? html`<div class="card flat" style="margin-top:10px">${tl(v.ex[0], course)}<div class="small muted">${v.ex[1]}</div></div>` : ''}
      ${v.note ? html`<p class="small" style="margin-top:10px">${v.note}</p>` : ''}
      ${v.dial ? html`<h3 style="margin-top:14px">Other varieties</h3><ul class="small">${Object.entries(v.dial).map(([k, x]) => html`<li><strong>${k}</strong>: ${tl(x, course)}</li>`)}</ul>` : ''}
      ${related.length ? html`<h3 style="margin-top:14px">Related (${v.cat})</h3><div class="row">${related.map(r => html`<span class="chip">${tl(r.t, course)} · ${r.g}</span>`)}</div>` : ''}
      <span class="tag verified" style="margin-top:12px">Course glossary</span>
      <div class="row" style="margin-top:16px">${hasTTS(course) ? html`<button class="btn" data-a="say">${icon('volume')} Pronounce</button>` : ''}
        <button class="btn primary" data-a="save" ${saved ? 'disabled' : ''}>${saved ? 'In your reviews' : 'Save to reviews'}</button></div>`
    : html`<p class="muted">This form isn’t in the verified glossary yet. LanguageForge won’t guess a translation.</p>
      <form id="cw" class="stack" style="margin-top:10px"><div class="field"><label>Add it to your personal vault with your own meaning</label><input class="input" id="cw-g" placeholder="Meaning (from a dictionary you trust)"></div><button class="btn">Save personal entry</button></form>
      <p class="tiny faint" style="margin-top:8px">Try the tutor’s reference search or a dictionary such as ${course.sources[0]?.title || 'a standard dictionary'}.</p>`}`.toString(), { label: 'Word details' });
  el.querySelector('[data-a=say]')?.addEventListener('click', () => speak(v.t, course));
  el.querySelector('[data-a=save]')?.addEventListener('click', () => { store.update(s => { s.cards[id] = { ...newCard(), courseId: course.id, kind: 'v', ref: v.id, saved: true }; }); close(); onChange?.(); });
  el.querySelector('#cw')?.addEventListener('submit', e => { e.preventDefault(); const g = el.querySelector('#cw-g').value.trim(); if (!g) return; store.update(s => { const k = `${course.id}:words`; (s.custom[k] = s.custom[k] || []).push({ t: word, g, added: Date.now() }); }); close(); });
}
