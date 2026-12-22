// Hands-free audio lesson player (#/audio/<course>/<lesson id>). Engine: js/core/audio.js.
import { html, icon, tl, toast } from '../lib/dom.js';
import { store, S, go } from '../app.js';
import { COURSES } from '../data/courses/registry.js';
import { addStudyTime } from '../core/learner.js';
import { lessonById, markLessonDone } from '../core/lessons.js';
import { audioItems, audioSteps, audioMinutes, audioAvailable } from '../core/audio.js';
import { speak, voiceFor } from '../core/speech.js';

const wait = ms => new Promise(r => setTimeout(r, ms));

function sayEnglish(text) {
  return new Promise(resolve => {
    if (typeof speechSynthesis === 'undefined') return resolve(false);
    const u = new SpeechSynthesisUtterance(text);
    const v = speechSynthesis.getVoices().find(x => /^en[-_]/i.test(x.lang));
    if (v) u.voice = v;
    u.lang = v?.lang || 'en-US';
    u.onend = () => resolve(true); u.onerror = () => resolve(false);
    speechSynthesis.cancel(); speechSynthesis.speak(u);
  });
}
let current = null;
function playUrl(url) {
  return new Promise(resolve => { const a = current = new Audio(url); a.onended = () => resolve(true); a.onerror = () => resolve(false); a.onpause = () => resolve(true); a.play().catch(() => resolve(false)); });
}
function silence() { try { speechSynthesis.cancel(); } catch { /* none */ } try { current?.pause(); } catch { /* none */ } }

export default async function audio(el, [courseId, lessonId]) {
  const course = COURSES[courseId];
  const lesson = course && lessonById(course, lessonId);
  if (!lesson) { go(`#/course/${courseId || ''}`); return; }
  // Voices often load a moment after the page (Safari, Chrome): wait up to a second for them.
  if (typeof speechSynthesis !== 'undefined' && !speechSynthesis.getVoices().length) await new Promise(r => { speechSynthesis.addEventListener?.('voiceschanged', r, { once: true }); setTimeout(r, 1000); });
  const unit = course.units.find(u => u.n === lesson.unit);
  const hasVoice = !!voiceFor(course);
  const items = audioItems(course, unit);
  const { steps, items: used } = audioSteps(items, { hasVoice });
  let i = 0, playing = false, showText = true, stopped = false, t0 = 0, spent = 0, runId = 0;
  let wakeLock = null;

  const render = () => {
    const st = steps[Math.min(i, steps.length - 1)];
    const cur = st && st.i != null ? used[st.i] : null;
    el.innerHTML = html`<div class="page narrow">
      <div class="eyebrow">${course.name} · ${unit.title}</div><h1 style="margin-top:6px">Audio lesson</h1>
      <p class="muted">About ${audioMinutes(steps)} minutes, ${used.length} sentences. Speak out loud in every pause. Keep the screen on: phones stop speech when they lock.</p>
      ${!audioAvailable(items, hasVoice) ? html`<div class="callout warn" style="margin-top:12px">${icon('info')}<div>This device has no voice for ${course.name} and these sentences have no recordings, so there is nothing to play. Try another device or browser, or use the Listening and Speaking lessons.</div></div>` : html`
      <div class="card pad-lg" style="margin-top:16px;text-align:center">
        <div class="tiny faint">${st?.kind === 'label' ? '' : `${Math.min(i + 1, steps.length)} / ${steps.length}`}</div>
        <div style="min-height:110px;margin-top:10px">
          ${st?.kind === 'label' ? html`<p><strong>${st.text}</strong></p>` : cur ? html`${showText ? html`<div style="font-size:1.5rem">${tl(cur.t, course)}</div><div class="muted" style="margin-top:6px">${cur.en}</div>` : html`<div class="muted">Text hidden: listen only</div>`}
            ${st?.kind === 'pause' ? html`<div class="tag" style="margin-top:10px">${st.cue}…</div>` : ''}${cur.credit ? html`<div class="tiny faint" style="margin-top:6px">Recording: ${cur.credit}</div>` : ''}` : ''}
        </div>
        <div class="bar" style="margin-top:12px"><i style="width:${Math.round((i / Math.max(1, steps.length)) * 100)}%"></i></div>
        <div class="row" style="justify-content:center;margin-top:16px;gap:10px">
          <button class="btn" data-a="back" aria-label="Previous sentence">${icon('back', 18)}</button>
          <button class="btn primary lg" data-a="play">${playing ? 'Pause' : i ? 'Resume' : 'Play'}</button>
          <button class="btn" data-a="next" aria-label="Next sentence">${icon('arrow', 18)}</button>
        </div>
        <label class="small row" style="justify-content:center;margin-top:12px;gap:6px"><input type="checkbox" data-a="text" ${showText ? 'checked' : ''}> Show the text</label>
      </div>`}
      <div class="row" style="margin-top:16px"><a class="btn ghost" href="#/course/${course.id}">Course map</a><span class="spacer"></span>${i >= steps.length ? html`<a class="btn primary" href="#/course/${course.id}">Done</a>` : ''}</div>
    </div>`;
  };

  async function run() {
    const my = ++runId;
    playing = true; t0 = Date.now(); render();
    try { wakeLock = await navigator.wakeLock?.request('screen'); } catch { wakeLock = null; }
    while (playing && my === runId && i < steps.length && !stopped) {
      const st = steps[i];
      if (st.kind === 'target') { if (!(st.url && await playUrl(st.url))) await speak(st.text, course, { rate: st.rate || 1 }); }
      else if (st.kind === 'en') await sayEnglish(st.text);
      else if (st.kind === 'pause') await wait(st.ms);
      else if (st.kind === 'label') { render(); await wait(1800); }
      if (!playing || stopped || my !== runId) break;
      i++; render();
    }
    if (my !== runId) return;
    spent += Date.now() - t0;
    playing = false;
    try { await wakeLock?.release(); } catch { /* already released */ }
    if (i >= steps.length && !stopped) finish(); else render();
  }
  function finish() {
    store.update(s => { addStudyTime(s, course.id, spent / 60000); markLessonDone(s, course.id, lesson.id, 1); });
    toast('Audio lesson done');
    render();
  }
  const jump = dir => {
    const cur = steps[i]?.i;
    let j = i + dir;
    while (j > 0 && j < steps.length && (steps[j].i === cur || steps[j].kind !== 'target' && steps[j].kind !== 'en')) j += dir;
    i = Math.max(0, Math.min(steps.length - 1, j));
  };
  render();
  el.onclick = e => {
    const a = e.target.closest('[data-a]')?.dataset.a;
    if (a === 'play') { if (playing) { playing = false; spent += Date.now() - t0; runId++; silence(); render(); } else run(); }
    else if (a === 'next' || a === 'back') { const was = playing; if (was) spent += Date.now() - t0; playing = false; runId++; silence(); jump(a === 'next' ? 1 : -1); render(); if (was) setTimeout(run, 50); }
    else if (a === 'text') { showText = e.target.checked; render(); }
  };
  return () => { stopped = true; playing = false; runId++; silence(); };
}
