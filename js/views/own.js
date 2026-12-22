import { html, icon, tl } from '../lib/dom.js';
import { store, S, activeCourse, go } from '../app.js';
import { COURSES } from '../data/courses/registry.js';
import { addStudyTime } from '../core/learner.js';
import { parseOwn, pieces, coverage, saveOwn, getOwn, deleteOwn, listOwn } from '../core/own.js';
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
      <div class="field"><label for="own-file">Or choose a text or subtitle file (.txt, .srt, .vtt)</label><input class="input" type="file" id="own-file" accept=".txt,.srt,.vtt,text/plain,text/vtt"></div>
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
    if (f && f.size > 8e6) return msg('That file is larger than 8 MB. Split it into parts.');
    const cues = parseOwn(f ? await f.text() : el.querySelector('#own-text').value);
    if (!cues.length) return msg('There is no text yet.');
    const title = el.querySelector('#own-title').value.trim() || f?.name.replace(/\.\w+$/, '') || cues[0].t.slice(0, 50), id = Date.now().toString(36);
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
      <article class="reader card" dir="${course.dir}" lang="${course.bcp47}" style="margin-top:12px">${item.cues.slice(page * PAGE, (page + 1) * PAGE).map((q, i) => html`<p class="own-line">${url && q.start != null ? html`<button class="btn ghost icon sm" data-line="${page * PAGE + i}" aria-label="Play this line">${icon('volume', 16)}</button>` : ''}<span class="${`script-${course.script}`}">${text(q.t)}</span></p>`)}</article>
      <div class="row" style="margin-top:14px"><button class="btn" data-pg="-1" ${page ? '' : 'disabled'}>Previous</button><span class="small faint">Page ${page + 1} of ${n}</span><button class="btn" data-pg="1" ${page + 1 < n ? '' : 'disabled'}>Next</button></div>`.toString();
  };
  el.innerHTML = html`<div class="page narrow"><a class="btn ghost sm" href="#/own/${course.id}">${icon('back', 16)} My texts</a><h1 style="margin:10px 0 6px" id="own-h"></h1><div id="own-audio-box"></div><div id="own-body"><p class="muted">Opening…</p></div></div>`.toString();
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
  const open = w => wordSheet(course, w.dataset.w, () => draw());
  el.onclick = e => {
    const w = e.target.closest('[data-w]'); if (w) return open(w);
    const l = e.target.closest('[data-line]'); if (l && audio) { const q = item.cues[+l.dataset.line]; audio.currentTime = q.start; stopAt = q.end; audio.play().catch(() => {}); return; }
    const p = e.target.closest('[data-pg]'); if (p && item) { page += +p.dataset.pg; item.page = page; saveOwn(item).catch(() => {}); draw(); scrollTo(0, 0); }
  };
  el.onkeydown = e => { const w = e.target.closest('[data-w]'); if (w && e.key === 'Enter') open(w); };
  return () => { gone = true; audio?.pause(); if (url) URL.revokeObjectURL(url); if (item) store.update(s => addStudyTime(s, course.id, Math.min(60, (Date.now() - t0) / 60000))); };
}
