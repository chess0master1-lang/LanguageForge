import { html, icon, tl } from '../lib/dom.js';
import { store, S, activeCourse, go } from '../app.js';
import { COURSES } from '../data/courses/registry.js';
import { addStudyTime } from '../core/learner.js';
import { readEpub } from '../core/epub.js';
import { createRunner } from '../ui/runner.js';
import { recorder } from '../ui/record.js';
import { vocabExercise, personalExercise } from '../core/exercises.js';
import { cardId } from '../core/learner.js';
import { newCard } from '../core/fsrs.js';
import { parseOwn, pieces, coverage, newWords, wordSources, saveOwn, getOwn, deleteOwn, listOwn } from '../core/own.js';
import { wordSheet } from './immersion.js';

const PAGE = 30;

/** #/own/<course>: the learner's own texts · #/own/<course>/<id>: read one, tap words, play its sound line by line. */
export default function own(el, [courseId, id]) {
  const course = COURSES[courseId] || activeCourse();
  if (!course) { go('#/library'); return; }
  return id ? reader(el, course, id) : shelf(el, course);
}

function shelf(el, course) {
  el.innerHTML = html`<div class="page narrow"><a class="btn ghost sm" href="#/immersion">${icon('back', 16)} Immersion</a>
    <h1 style="margin:10px 0 4px">My ${course.name} texts</h1>
    <p class="muted">Add an article, a book or the subtitles of a film you have. Every word opens on tap and can go to your reviews. Your files stay in this browser: they are not uploaded and not part of your backup.</p>
    <form class="card stack" id="add" style="margin-top:16px">
      <div class="field"><label for="own-title">Title</label><input class="input" id="own-title" maxlength="120"></div>
      <div class="field"><label for="own-text">Paste the text</label><textarea class="input" id="own-text" rows="5" lang="${course.bcp47}" dir="${course.dir}"></textarea></div>
      <div class="field"><label for="own-file">Or choose a file: a text, subtitles (.srt, .vtt) or an EPUB book without copy protection</label><input class="input" type="file" id="own-file" accept=".txt,.srt,.vtt,.epub,text/plain,text/vtt,application/epub+zip"></div>
      <div class="field"><label for="own-audio">Sound file, optional. With subtitles, each line plays its own part.</label><input class="input" type="file" id="own-audio" accept="audio/*"></div>
      <div class="row"><button class="btn primary">Add</button><span class="small" id="own-msg" role="status"></span></div></form>
    <div id="list" class="stack" style="margin-top:18px"></div></div>`.toString();
  const msg = t => { const m = el.querySelector('#own-msg'); if (m) m.textContent = t; };
  const draw = async () => {
    const items = await listOwn(course.id).catch(() => null), box = el.querySelector('#list'); if (!box) return;
    if (!items) { box.innerHTML = '<p class="muted">This browser does not allow saving files here (private windows often do not).</p>'; return; }
    box.innerHTML = items.map(x => html`<div class="card row nowrap"><a href="#/own/${course.id}/${x.id}" style="flex:1;min-width:0;text-decoration:none;color:inherit"><strong>${x.title}</strong><div class="small muted">${x.words.toLocaleString()} words${x.audio ? ' · with sound' : ''}${x.page ? ` · page ${x.page + 1} of ${Math.ceil(x.cues.length / PAGE)}` : ''}</div></a><button class="btn ghost sm" data-del="${x.id}">Delete</button></div>`.toString()).join('');
  };
  el.querySelector('#add').onsubmit = async e => {
    e.preventDefault();
    const f = el.querySelector('#own-file').files[0], a = el.querySelector('#own-audio').files[0];
    const isBook = f && /\.epub$/i.test(f.name);
    if (f && f.size > (isBook ? 80e6 : 8e6)) return msg(`That file is larger than ${isBook ? 80 : 8} MB.${isBook ? '' : ' Split it into parts.'}`);
    let book = null;
    if (isBook) { msg('Opening the book…'); try { book = await readEpub(new Uint8Array(await f.arrayBuffer())); } catch (err) { return msg(err.say || 'This book could not be read: the file is damaged.'); } }
    const cues = parseOwn(book ? book.text : f ? await f.text() : el.querySelector('#own-text').value);
    if (!cues.length) return msg('There is no text yet.');
    const title = el.querySelector('#own-title').value.trim() || book?.title.slice(0, 120) || f?.name.replace(/\.\w+$/, '') || cues[0].t.slice(0, 50), id = Date.now().toString(36);
    try { await saveOwn({ id, courseId: course.id, title, cues, audio: a || null, words: coverage(S(), course, cues).words, added: Date.now(), page: 0 }); go(`#/own/${course.id}/${id}`); }
    catch { msg('Not saved: this browser has too little space for it.'); }
  };
  el.onclick = async e => {
    const d = e.target.closest('[data-del]'); if (!d) return;
    if (!d.dataset.sure) { d.dataset.sure = 1; d.textContent = 'Delete for good?'; return; }
    await deleteOwn(d.dataset.del); draw();
  };
  draw();
}

function reader(el, course, id) {
  let item = null, page = 0, url = null, audio = null, stopAt = null, gone = false;
  const t0 = Date.now(), text = t => html`${pieces(course, t).map(p => (p.word ? html`<span class="w" data-w="${p.s}" tabindex="0" role="button">${p.s}</span>` : p.s))}`;
  const draw = () => {
    const n = Math.ceil(item.cues.length / PAGE), c = coverage(S(), course, item.cues.slice(page * PAGE, (page + 1) * PAGE)), pct = k => Math.round(100 * k / Math.max(1, c.words));
    el.querySelector('#own-body').innerHTML = html`<p class="small muted">On this page: ${c.words} words, ${pct(c.known)}% learned, ${pct(c.explained)}% in the course glossary. The rest are looked up in the dictionary.</p>
      <button class="btn" data-new style="margin-top:8px">New words on this page</button>
      <article class="reader card" dir="${course.dir}" lang="${course.bcp47}" style="margin-top:12px">${item.cues.slice(page * PAGE, (page + 1) * PAGE).map((q, i) => html`<p class="own-line">${url && q.start != null ? html`<button class="btn ghost icon sm" data-line="${page * PAGE + i}" aria-label="Play this line">${icon('volume', 16)}</button>` : ''}<span class="${`script-${course.script}`}">${text(q.t)}</span></p>`)}</article>
      <div class="row" style="margin-top:14px"><button class="btn" data-pg="-1" ${page ? '' : 'disabled'}>Previous</button><span class="small faint">Page ${page + 1} of ${n}</span><button class="btn" data-pg="1" ${page + 1 < n ? '' : 'disabled'}>Next</button></div>`.toString();
  };
  el.innerHTML = html`<div class="page narrow"><a class="btn ghost sm" href="#/own/${course.id}">${icon('back', 16)} My texts</a><h1 style="margin:10px 0 6px" id="own-h"></h1><div id="own-audio-box"></div><div id="own-words"></div><div id="own-body"><p class="muted">Opening…</p></div></div>`.toString();
  getOwn(id).catch(() => null).then(x => {
    if (gone) return;
    if (!x) { el.querySelector('#own-body').innerHTML = '<p class="muted">This text is not on this device.</p>'; return; }
    item = x; page = Math.min(x.page || 0, Math.ceil(x.cues.length / PAGE) - 1);
    el.querySelector('#own-h').textContent = x.title;
    if (x.audio) {
      url = URL.createObjectURL(x.audio);
      el.querySelector('#own-audio-box').innerHTML = html`<audio controls src="${url}" style="width:100%;margin-bottom:10px"></audio>`.toString();
      audio = el.querySelector('audio');
      audio.ontimeupdate = () => { if (stopAt != null && audio.currentTime >= stopAt) { audio.pause(); stopAt = null; } };
    }
    draw();
  });
  const open = w => wordSheet(course, w.dataset.w, () => draw(), { ctx: w.closest('.own-line')?.innerText.trim().length <= 240 ? w.closest('.own-line').innerText.trim() : null, src: item.title });
  // The page's new words as a set: chosen here, then in the reviews, and practised at once if wanted.
  const panel = () => el.querySelector('#own-words'), shut = () => { panel().innerHTML = ''; el.querySelector('#own-body').hidden = false; };
  async function wordSet(btn) {
    btn.disabled = true; btn.textContent = 'Looking up the words…';
    const at = page, sources = await wordSources(course), r = newWords(S(), course, item.cues.slice(at * PAGE, (at + 1) * PAGE), sources); if (gone || at !== page) return;
    btn.disabled = false; btn.textContent = 'New words on this page';
    el.querySelector('#own-body').hidden = true;
    panel().innerHTML = html`<form class="card stack"><h2>New words on this page</h2>
      ${r.words.length ? html`<p class="small muted">The most frequent first. Untick what you know. ${r.more ? `${r.more} more appear once these are saved.` : ''}</p>
      <ul class="own-set">${r.words.map((w, i) => html`<li><label><input type="checkbox" name="w" value="${i}" checked> <span><strong>${tl(w.t, course)}</strong>${w.form.toLowerCase() !== w.t.toLowerCase() ? html` <span class="small faint">in the text: ${tl(w.form, course)}</span>` : ''}<br><span class="small muted">${w.g.length > 110 ? `${w.g.slice(0, 110)}…` : w.g}</span></span></label></li>`)}</ul>` : html`<p>${sources.offline ? 'No new course words on this page.' : 'You already have every word on this page that LanguageForge can explain for certain.'}</p>`}
      ${sources.offline ? html`<p class="small">The dictionary could not be loaded, so only words of the course are here. Connect to the internet and open this again for the rest.</p>` : ''}
      ${r.unsure ? html`<p class="tiny faint">${r.unsure} word${r.unsure === 1 ? ' is' : 's are'} not certain: more than one explanation is possible. Tap ${r.unsure === 1 ? 'it' : 'them'} in the text to see and choose.</p>` : ''}
      ${r.unknown && !sources.offline ? html`<p class="tiny faint">${r.unknown} other word${r.unknown === 1 ? ' is' : 's are'} not in the glossary, the dictionary or its form tables (often names), so no meaning is shown.</p>` : ''}
      <div class="row">${r.words.length ? html`<button class="btn primary">Add to my reviews</button>` : ''}<button type="button" class="btn ghost" data-shut>Back to the text</button></div></form>`.toString();
    scrollTo(0, 0);
    panel().querySelector('form').onsubmit = e => {
      e.preventDefault(); const pick = [...new FormData(e.target).getAll('w')].map(i => r.words[+i]); if (!pick.length) return shut();
      store.update(s => { const own = (s.custom[`${course.id}:words`] ||= []); for (const w of pick) if (w.v) s.cards[cardId(course.id, 'v', w.v.id)] ||= { ...newCard(), courseId: course.id, kind: 'v', ref: w.v.id, saved: true }; else own.push({ t: w.t, form: w.form, g: w.g, ctx: w.ctx, src: item.title, added: Date.now() }); });
      panel().innerHTML = html`<div class="card stack"><p role="status">${pick.length} word${pick.length === 1 ? '' : 's'} added. They come up in your daily lessons from now on.</p><div class="row"><button class="btn primary" data-go>Practise them now</button><button class="btn ghost" data-shut>Back to the text</button></div></div>`.toString(); draw();
      panel().querySelector('[data-go]').onclick = () => {
        const all = [...pick.map(w => (w.v ? w.v : w)), ...course.vocab.filter(v => !v.sentence).slice(0, 300)], rec = recorder(), one = (w, type) => (w.v ? vocabExercise(course, w.v, S().cards[cardId(course.id, 'v', w.v.id)], { forceType: type }) : personalExercise(course, { ...w, src: item.title }, type, all));
        const items = [...pick.map(w => one(w, 'choose')), ...pick.map(w => one(w, 'recall'))].filter(Boolean); panel().innerHTML = '';
        createRunner(panel(), { course, items, onAnswer: rec.onAnswer, onOverride: rec.onOverride, onFinish: sm => { panel().innerHTML = html`<div class="card stack"><h2>${sm.correct}/${sm.total}</h2><button class="btn primary" data-shut>Back to the text</button></div>`.toString(); } });
      };
    };
  }
  el.onclick = e => {
    if (e.target.closest('[data-shut]')) return shut();
    const nw = e.target.closest('[data-new]'); if (nw && item) return wordSet(nw);
    const w = e.target.closest('#own-body [data-w]'); if (w) return open(w);
    const l = e.target.closest('[data-line]'); if (l && audio) { const q = item.cues[+l.dataset.line]; audio.currentTime = q.start; stopAt = q.end; audio.play().catch(() => {}); return; }
    const p = e.target.closest('[data-pg]'); if (p && item) { page += +p.dataset.pg; item.page = page; saveOwn(item).catch(() => {}); draw(); scrollTo(0, 0); }
  };
  el.onkeydown = e => { const w = e.target.closest('#own-body [data-w]'); if (w && e.key === 'Enter') open(w); };
  return () => { gone = true; audio?.pause(); if (url) URL.revokeObjectURL(url); if (item) store.update(s => addStudyTime(s, course.id, Math.min(60, (Date.now() - t0) / 60000))); };
}
