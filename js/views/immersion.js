import { html, icon, tl, esc } from '../lib/dom.js';
import { store, S, activeCourse, sheet } from '../app.js';
import { COURSES, lookupWord } from '../data/courses/registry.js';
import { hasTTS, speak } from '../core/speech.js';
import { newCard } from '../core/fsrs.js';
import { cardId, addStudyTime, ensureCourse } from '../core/learner.js';
import { comprehensionExercises } from '../core/exercises.js';
import { createRunner } from '../ui/runner.js';
import { recorder } from '../ui/record.js';
import { loadGenerated } from '../data/packs.js';
import { explainWord, meaningOf, entryOf, wordSources } from '../core/own.js';
import { CYRILLIC, cyrillicOf } from '../core/cyrillic.js';
import { latinOf } from '../core/forms.js';

export default function immersion(el, [courseId, kind, id]) {
  const course = COURSES[courseId] || activeCourse();
  if (!course) { el.innerHTML = html`<div class="page narrow"><div class="card empty"><a class="btn primary" href="#/library">Add a language</a></div></div>`; return; }
  if (kind === 'band') return bandReader(el, course, id);
  if (kind === 'lit') return literature(el, course, id);
  if (kind) return reader(el, course, kind, id);
  const items = [...course.texts.map(t => ({ ...t, k: 'text' })), ...course.dialogues.map(d => ({ source: 'Original (LanguageForge)', license: 'Original work', ...d, k: 'dialogue', kind: 'Dialogue' }))];
  const imm = S().profile.immersion || 0;
  el.innerHTML = html`<div class="page">
    <div class="page-head"><div><h1>Immersion</h1><p>Level-appropriate reading and listening. Tap any word for its meaning, pronunciation and grammar, and save it to your reviews in one tap.</p></div></div>
    <div class="card" style="margin-bottom:18px"><div class="setting"><div class="txt"><strong>Progressive interface immersion</strong><small>Gradually replaces navigation and buttons with ${course.name}${course.ui && Object.keys(course.ui).length ? '' : ' (no interface translation authored for this language yet)'}.</small></div>
      <div class="seg">${['Off', 'Navigation', '+ Buttons', 'Maximum'].map((l, i) => html`<button data-imm="${i}" aria-pressed="${imm === i}">${l}</button>`)}</div></div></div>
    ${course.vocab.some(v => v.sentence) ? html`<h2 style="margin:6px 0 12px">Real sentences by level <span class="tag verified">Tatoeba</span></h2><div class="grid auto" style="margin-bottom:22px">${['A1', 'A2', 'B1', 'B2', 'C1'].map(b => { const n = course.vocab.filter(v => v.sentence && v.lvl === b).length; return n ? html`<a class="lang-card" style="--hue:${course.hue};min-height:120px" href="#/immersion/${course.id}/band/${b}"><span class="tag">${b}</span><h3>Read ${b} sentences</h3><div class="meta">${n} human-translated sentences · ${course.vocab.filter(v => v.sentence && v.lvl === b && v.audio).length} with native audio</div></a>` : ''; })}</div>` : ''}
    <a class="card row nowrap" href="#/own/${course.id}" style="margin-bottom:18px;text-decoration:none;color:inherit">${icon('plus')}<div><strong>My own texts</strong><div class="small muted">Add an article, a book or subtitles with sound. Tap any word.</div></div><span class="spacer"></span>${icon('arrow')}</a>
    <div id="lit"></div>
    <div class="callout" style="margin-bottom:18px">${icon('spark')}<div>Ready for authentic text? The <a href="#/advanced/${course.id}">Advanced Lab</a> opens real Wikipedia articles in ${course.name} with tap-to-define.</div></div>
    ${items.length ? html`<div class="grid auto">${items.map(t => html`<a class="lang-card" style="--hue:${course.hue}" href="#/immersion/${course.id}/${t.k}/${t.id}">
      <div class="row"><span class="tag">${t.level}</span><span class="tag">${t.kind}</span></div><h3>${t.title}</h3>
      <div class="meta">${(t.paras || t.lines).length} ${t.k === 'text' ? 'paragraphs' : 'lines'} · ${t.qs?.length || 0} questions</div>
      <div class="tiny faint" style="margin-top:auto">${t.source} · ${t.license}</div></a>`)}</div>`
    : html`<div class="card empty"><p>No reading or listening texts have been authored for ${course.name} yet.</p></div>`}
    <div class="card" id="native-media" style="margin-top:22px"><h2 style="margin:0 0 6px">Native-speaker videos</h2><p class="small muted">Searches on YouTube written in ${course.name}, so the results are real native content. They open on YouTube; nothing is downloaded, and nothing about you is sent except the search words.</p><div class="grid auto" id="media-links"></div></div>
    <div class="callout" style="margin-top:20px">${icon('info')}<div>Every text lists its source and licence. Only original, public-domain or openly licensed material is included. News, podcasts, audiobooks and songs require licensed sources and are not bundled; integrating openly licensed corpora (e.g. Tatoeba sentences, CC BY 2.0 FR) is on the roadmap.</div></div>
  </div>`;
  el.onclick = e => { const b = e.target.closest('[data-imm]'); if (b) { store.update(s => { s.profile.immersion = Number(b.dataset.imm); }); location.reload(); } };
  loadGenerated('literature', course.catalogId || course.id).then(d => { const box = el.querySelector('#lit'); if (d && box) box.innerHTML = html`<h2 style="margin:6px 0 4px">Literature, read aloud</h2><p class="small muted">Whole works by well-known authors, each with a recording by a volunteer reader.</p><div class="grid auto" style="margin-bottom:22px">${d.texts.map(t => html`<a class="lang-card" style="--hue:${course.hue}" href="#/immersion/${course.id}/lit/${t.id}"><div class="row"><span class="tag">${t.level}</span>${S().courses[course.id]?.seen?.[t.id] ? html`<span class="tag">Read</span>` : ''}</div><h3>${tl(t.name, course)}</h3><div class="meta">${t.title} · ${t.author}</div><div class="tiny faint" style="margin-top:auto">${t.words.toLocaleString('en')} words · ${Math.round(t.audio.sec / 60)} min recording</div></a>`)}</div>`.toString(); });
  Promise.all([import('../data/packs.js'), import('../core/web.js')]).then(async ([P, W]) => {
    const dict = await P.loadDict(course.dictId || course.id);
    const box = el.querySelector('#media-links'); if (!box) return;
    box.innerHTML = W.nativeMediaLinks(course, dict, P.lookupEnglish).map(m => html`<a class="lang-card" style="--hue:${course.hue}" href="${m.url}" target="_blank" rel="noopener"><h3>${m.label}${m.word ? html` · ${tl(m.word, course)}` : ''}</h3><div class="meta">${m.why}</div><div class="tiny faint" style="margin-top:auto">Opens a YouTube search</div></a>`).join('');
  });
}

function tokens(text) { return text.split(/(\s+|[.,!?;:¡¿«»"“”()·،؛؟]+)/u).filter(x => x !== ''); }

/** A whole work of literature with its LibriVox recording: read, check, then talk about it. The text has no English beside it; words open as usual. */
async function literature(el, course, id) {
  const d = await loadGenerated('literature', course.catalogId || course.id), item = d?.texts.find(t => t.id === id);
  if (!item) { el.innerHTML = '<div class="page narrow"><p>Text not found.</p></div>'; return; }
  const t0 = Date.now(), answers = {}, word = tok => (/^\s+$/.test(tok) || /^[.,!?;:¡¿«»"“”()·،؛؟—–-]+$/u.test(tok) ? tok : html`<span class="w" data-w="${tok}" tabindex="0">${tok}</span>`);
  const right = () => item.qs.filter((q, i) => answers[i] === q.a).length;
  const quiz = () => html`<h2>What did you understand?</h2>${item.qs.map((q, i) => html`<div class="card flat stack" style="margin-top:10px"><strong>${tl(q.q, course)}</strong>${q.options.map((o, k) => html`<button class="btn" data-q="${i}" data-k="${k}" ${answers[i] != null ? 'disabled' : ''} style="justify-content:flex-start;text-align:start;white-space:normal;height:auto">${answers[i] != null && k === q.a ? '✓ ' : answers[i] === k ? '✗ ' : ''}${tl(o, course)}</button>`)}</div>`)}
    ${Object.keys(answers).length === item.qs.length ? html`<p style="margin-top:12px"><strong>${right()} of ${item.qs.length} right.</strong> ${right() < item.qs.length ? 'Go back to the passages behind the ones you missed.' : ''}</p>` : ''}`;
  el.innerHTML = html`<div class="page narrow"><a class="btn ghost sm" href="#/immersion">${icon('back', 16)} Immersion</a>
    <div class="row" style="margin-top:12px"><span class="tag">${item.level}</span><span class="tag">${item.words.toLocaleString('en')} words</span></div>
    <h1 style="margin:8px 0 4px">${tl(item.name, course)}</h1><p class="muted">${item.author} · ${item.title}</p><p>${item.intro}</p>
    <audio controls preload="none" src="${item.audio.url}" style="width:100%;margin:10px 0"></audio><p class="tiny faint">Read by ${item.audio.by} for <a href="${item.page}" target="_blank" rel="noopener">LibriVox</a>, streamed from the Internet Archive. Text: <a href="${item.text}" target="_blank" rel="noopener">${/wikisource/.test(item.text) ? 'Wikisource' : 'Project Gutenberg'}</a>. ${item.license}. The reader may follow a slightly different edition.</p>
    <details class="disc"><summary>Words to know first</summary><ul class="small">${item.notes.map(([w, g]) => html`<li>${tl(w, course)}: ${g}</li>`)}</ul></details>
    <article class="reader card" dir="${course.dir}" lang="${course.bcp47}" style="margin-top:14px">${item.paras.map(p => html`<p><span class="${`script-${course.script}`}">${tokens(p).map(word)}</span></p>`)}</article>
    <div id="quiz" style="margin-top:18px">${quiz()}</div>
    <div class="card stack" style="margin-top:18px"><h2>Now talk about it</h2><p class="small muted">Two minutes each, aloud, without notes. Use at least two words from the text.</p><ol>${item.talk.map(q => html`<li style="margin:6px 0">${tl(q, course)}</li>`)}</ol><a class="btn" href="#/speaking/${course.id}">${icon('mic', 16)} Speaking Studio</a></div>
    <p class="tiny faint">${d.review}.</p></div>`.toString();
  el.onclick = e => {
    const w = e.target.closest('[data-w]'); if (w) return wordSheet(course, w.dataset.w);
    const b = e.target.closest('[data-q]'); if (!b || answers[b.dataset.q] != null) return;
    answers[b.dataset.q] = +b.dataset.k; el.querySelector('#quiz').innerHTML = quiz().toString();
    if (Object.keys(answers).length === item.qs.length) store.update(s => { ensureCourse(s, course.id); addStudyTime(s, course.id, Math.min(90, (Date.now() - t0) / 60000)); s.courses[course.id].seen[item.id] = (s.courses[course.id].seen[item.id] || 0) + 1; s.log.push({ t: Date.now(), c: course.id, type: 'reading-done', ok: right() === item.qs.length ? 1 : 0 }); });
  };
  el.onkeydown = e => { const w = e.target.closest('[data-w]'); if (w && e.key === 'Enter') wordSheet(course, w.dataset.w); };
}

function reader(el, course, kind, id) {
  const item = kind === 'text' ? course.texts.find(t => t.id === id) : course.dialogues.find(d => d.id === id);
  if (!item) { el.innerHTML = '<div class="page narrow"><p>Text not found.</p></div>'; return; }
  const t0 = Date.now();
  const rows = kind === 'text' ? item.paras.map(([t, g]) => ({ t, g })) : item.lines.map(([sp, t, g]) => ({ sp, t, g }));
  const tts = hasTTS(course);
  const known = w => { const v = entryOf(course, w); return v && S().cards[cardId(course.id, 'v', v.id)]; };
  let showTr = false, cyr = false; const shown = t => (cyr ? cyrillicOf(t) : t);
  const draw = () => {
    el.innerHTML = html`<div class="page narrow">
      <a class="btn ghost sm" href="#/immersion">${icon('back', 16)} Immersion</a>
      <div class="row" style="margin-top:12px"><span class="tag">${item.level}</span><span class="tag">${kind === 'text' ? item.kind : 'Dialogue'}</span></div>
      <h1 style="margin:8px 0 4px">${item.title}</h1><p class="tiny faint">${item.source || 'Original (LanguageForge)'} · ${item.license || 'Original work'}</p>
      <div class="row" style="margin:14px 0">${tts ? html`<button class="btn sm" data-a="all">${icon('play', 16)} Read aloud</button>` : html`<span class="tiny faint">No ${course.name} voice on this device.</span>`}
        <button class="btn sm" data-a="tr">${showTr ? 'Hide' : 'Show'} translations</button>${CYRILLIC.includes(course.id) ? html`<button class="btn sm" data-a="cyr" aria-pressed="${cyr}">${cyr ? 'Latin letters' : 'Cyrillic letters'}</button>` : ''}<span class="tiny faint">Tap a word. Dotted = already in your reviews.</span></div>
      <article class="reader card" dir="${course.dir}" lang="${course.bcp47}">
        ${rows.map((r, i) => html`<p>${r.sp ? html`<strong>${shown(r.sp)}: </strong>` : ''}<span class="${`script-${course.script}`}">${tokens(shown(r.t)).map(tok => /^\s+$/.test(tok) || /^[.,!?;:¡¿«»"“”()·،؛؟]+$/u.test(tok) ? tok : html`<span class="w ${known(tok) ? 'known' : ''}" data-w="${tok}" tabindex="0">${tok}</span>`)}</span>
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
    if (a === 'cyr') { cyr = !cyr; draw(); }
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

/** `from`: { ctx, src } — the sentence and the title of the text the word was met in, kept with a personal entry. */
export function wordSheet(course, word, onChange, from = {}) {
  const v = entryOf(course, word), entryFor = (t, g) => ({ t, form: word, g, added: Date.now(), ...(from.ctx ? { ctx: from.ctx } : {}), ...(from.src ? { src: from.src } : {}) });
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
    : html`<div id="cw-dict"><p class="muted">Looking in the dictionary…</p></div>
      <form id="cw" class="stack" style="margin-top:10px"><div class="field"><label>Add it to your personal vault with your own meaning</label><input class="input" id="cw-g" placeholder="Meaning (from a dictionary you trust)"></div><button class="btn">Save personal entry</button></form>
      <p class="tiny faint" style="margin-top:8px">Try the tutor’s reference search or a dictionary such as ${course.sources[0]?.title || 'a standard dictionary'}.</p>`}`.toString(), { label: 'Word details' });
  const box = el.querySelector('#cw-dict');
  if (box) wordSources(course).then(sources => {
    const x = explainWord(course, word, sources) || {}, dict = sources.dict, hits = x.hits || [], inp = el.querySelector('#cw-g');
    if (!x.hits && !x.bases && sources.offline) { box.innerHTML = '<p class="muted">The dictionary could not be loaded. Connect to the internet and tap the word again.</p>'; return; }
    if (x.v) x.bases = [{ base: x.v.t, v: x.v }];
    if (x.bases) {   // the word it is a form of, or contains; several are possibilities, and only the sentence decides
      const many = x.bases.length > 1, had = b => b.v && S().cards[cardId(course.id, 'v', b.v.id)];
      box.innerHTML = html`<p>${many ? 'This word can come from:' : html`“${tl(word, course)}” ${x.bases[0].guess ? 'may contain' : x.bases[0].part ? 'contains' : 'is a form of'}:`}</p>
        ${x.bases.map((b, i) => html`<div class="card flat stack" style="margin-top:8px"><div><strong>${tl(b.v ? b.v.t : b.base, course)}</strong>${many && b.part ? html` <span class="small faint">as a part of it</span>` : ''}<br>${meaningOf(b)}</div>
          <div class="row"><button class="btn sm" data-base="${i}" ${had(b) ? 'disabled' : ''}>${had(b) ? 'In your reviews' : 'Save to reviews'}</button></div></div>`)}
        <p class="tiny faint" style="margin-top:8px">${[sources.forms?.source, x.bases.some(b => b.hits) && dict?.source].filter(Boolean).join(' · ')} · CC BY-SA 4.0</p>`.toString();
      box.onclick = e => {
        const k = e.target.closest('[data-base]'); if (!k) return; const b = x.bases[+k.dataset.base];
        store.update(s => { if (b.v) s.cards[cardId(course.id, 'v', b.v.id)] ||= { ...newCard(), courseId: course.id, kind: 'v', ref: b.v.id, saved: true }; else (s.custom[`${course.id}:words`] ||= []).push(entryFor(latinOf(course.id, b.base), meaningOf(b))); });
        close(); onChange?.();
      };
      return;
    }
    box.innerHTML = (hits.length ? html`<ul class="small" style="padding-left:18px">${hits.map(h => html`<li><strong>${h.en}</strong> <span class="faint">${[h.pos, h.sense].filter(Boolean).join(' · ')}</span></li>`)}</ul><p class="tiny faint">${dict.source} · ${dict.license}</p>`
      : html`<p class="muted">This form is in neither the course glossary nor the dictionary. LanguageForge won’t guess a translation.</p>`).toString();
  });
  el.querySelector('[data-a=say]')?.addEventListener('click', () => speak(v.t, course));
  el.querySelector('[data-a=save]')?.addEventListener('click', () => { store.update(s => { s.cards[id] = { ...newCard(), courseId: course.id, kind: 'v', ref: v.id, saved: true }; }); close(); onChange?.(); });
  el.querySelector('#cw')?.addEventListener('submit', e => { e.preventDefault(); const g = el.querySelector('#cw-g').value.trim(); if (!g) return; store.update(s => { const k = `${course.id}:words`; (s.custom[k] = s.custom[k] || []).push(entryFor(latinOf(course.id, word), g)); }); close(); onChange?.(); });
}

function bandReader(el, course, band) {
  const all = course.vocab.filter(v => v.sentence && !v.reserved && v.lvl === band);
  let page = 0; const per = 25; let shown = new Set();
  const draw = () => {
    const rows = all.slice(page * per, page * per + per);
    el.innerHTML = html`<div class="page narrow"><a class="btn ghost sm" href="#/immersion">${icon('back', 16)} Immersion</a>
      <h1 style="margin:10px 0 4px">${course.name} · ${band} sentences</h1><p class="small muted">Read each sentence, guess its meaning, then reveal. The source and licence are shown under each sentence. Level is an automatic estimate.</p>
      <div class="card" style="margin-top:14px">${rows.map(v => html`<div class="list-item" style="align-items:flex-start;flex-direction:column;gap:4px">
        <div class="row nowrap" style="width:100%">${v.audio || hasTTS(course) ? html`<button class="btn ghost icon sm" data-play="${v.id}" aria-label="Play">${icon('volume', 16)}</button>` : ''}<span class="${`script-${course.script}`}" dir="${course.dir}" style="font-size:1.15rem;flex:1">${v.t}</span><button class="btn sm ghost" data-rev="${v.id}">${shown.has(v.id) ? 'Hide' : 'Meaning'}</button></div>
        ${shown.has(v.id) ? html`<div class="small muted" style="padding-left:44px">${v.en.join(' · ')}</div>` : ''}<div class="tiny faint" style="padding-left:44px">${v.src ? v.src : `Tatoeba #${v.tatoeba} · CC BY 2.0 FR`}${v.audio ? ` · Audio: ${v.audio[1]} (${v.audio[2]})` : ''}</div></div>`)}</div>
      <div class="row" style="margin-top:14px"><button class="btn" data-pg="-1" ${page ? '' : 'disabled'}>Previous</button><span class="small faint">${page * per + 1}–${Math.min(all.length, page * per + per)} of ${all.length}</span><button class="btn" data-pg="1" ${(page + 1) * per >= all.length ? 'disabled' : ''}>Next</button><span class="spacer"></span><a class="btn primary" href="#/practice/${course.id}/vocab">Practise these</a></div></div>`;
  };
  el.onclick = e => {
    const r = e.target.closest('[data-rev]'); if (r) { shown.has(r.dataset.rev) ? shown.delete(r.dataset.rev) : shown.add(r.dataset.rev); draw(); return; }
    const p = e.target.closest('[data-play]'); if (p) { const v = course.byVocabId[p.dataset.play]; if (v.audio) new Audio(`https://tatoeba.org/audio/download/${v.audio[0]}`).play().catch(() => speak(v.t, course)); else speak(v.t, course); return; }
    const g = e.target.closest('[data-pg]'); if (g) { page += Number(g.dataset.pg); draw(); window.scrollTo(0, 0); }
  };
  draw();
}
