import { html, icon, tl, shuffle } from '../lib/dom.js';
import { store, S, go, activeCourse } from '../app.js';
import { COURSES, levelLabel } from '../data/courses/registry.js';
import { practiceGenerator } from '../core/session.js';
import { addStudyTime, ensureCourse } from '../core/learner.js';
import { hasTTS, hasSR, speak, canRecord, startRecording, recognize, pauseStats } from '../core/speech.js';
import { createRunner } from '../ui/runner.js';
import { recorder } from '../ui/record.js';
import { PAIRS } from '../data/comparisons.js';
import { scriptOf, drillGlyph } from '../data/scripts.js';
import { comprehensionExercises, audioUrlOf, pairSounds } from '../core/exercises.js';
import { mountTrace } from '../ui/trace.js';

const GROUPS = [
  ['Vocabulary', [['mixed', 'Mixed review'], ['vocab', 'Vocabulary drills'], ['recall', 'Active recall (English → target)'], ['recognize', 'Recognition'], ['cloze', 'Fill in the blank']]],
  ['Grammar & sentences', [['grammar', 'Grammar exercises'], ['conj', 'Verb conjugation'], ['order', 'Word order'], ['translate', 'Translation'], ['errorfix', 'Error correction']]],
  ['Listening & speaking', [['listen', 'Listening'], ['dictation', 'Dictation'], ['minimal', 'Minimal pairs'], ['speak', 'Speaking'], ['shadow', 'Shadowing'], ['timed', 'Timed speaking']]],
  ['Reading & writing', [['comprehension', 'Story / dialogue comprehension'], ['speed', 'Speed reading'], ['freewrite', 'Free writing'], ['picture', 'Picture description'], ['letter', 'Alphabet practice'], ['trace', 'Handwriting']]],
  ['Register & variety', [['idiom', 'Idioms'], ['slang', 'Slang'], ['formal', 'Formal speech'], ['informal', 'Informal speech'], ['dialect', 'Dialect identification']]],
];

export default function practice(el, [courseId, type]) {
  const course = COURSES[courseId] || activeCourse();
  if (!course) { el.innerHTML = html`<div class="page narrow"><div class="card empty"><p>Add a language first.</p><a class="btn primary" href="#/library">Open the Language Library</a></div></div>`; return; }
  if (type) return runPractice(el, course, type, {});
  const tts = hasTTS(course), sr = hasSR(course);
  const native = course.vocab.some(v => v.audio);
  const opt = { cat: '', grammarId: '', level: '', length: '20' };
  const cats = [...new Set(course.vocab.map(v => v.cat))].sort();
  const regs = new Set(course.vocab.map(v => v.reg).filter(Boolean));
  const pairs = PAIRS.filter(p => (p.a === course.id || p.b === course.id) && p.b && p.vocab().length);
  const avail = k => ({
    listen: tts || native, dictation: tts || native, minimal: pairSounds(course).some(s => tts || s.wiktionary), shadow: tts || native, speak: course.vocab.length > 0,
    letter: course.script !== 'latin' && scriptOf(course)?.letters.length, trace: scriptOf(course)?.letters.length && course.script !== 'latin',
    conj: course.verbs.length, grammar: course.grammar.some(g => g.drills?.length), errorfix: course.grammar.some(g => g.mistakes?.length),
    comprehension: course.dialogues.length + course.texts.length, speed: course.texts.length, idiom: course.vocab.some(v => v.cat === 'idiom' || v.reg === 'idiom'),
    slang: course.vocab.some(v => v.cat === 'slang' || v.reg === 'slang'), formal: regs.has('formal'), informal: regs.has('informal'), dialect: pairs.length,
    freewrite: course.framework !== 'textual', picture: course.framework !== 'textual', timed: canRecord() && course.framework !== 'textual',
  })[k] ?? true;
  const why = k => ({ listen: 'needs a device voice', dictation: 'needs a device voice', minimal: 'no sound pairs yet', shadow: 'needs a device voice', dialect: 'no comparison data', letter: 'Latin script' })[k] || 'no content yet';
  el.innerHTML = html`<div class="page">
    <div class="page-head"><div><h1>Practice</h1><p>Study anything, for as long as you like. Exercises are generated from verified course content, so every answer has a source.</p></div>
      <div class="row small muted">${course.name} · <a href="#/languages">change</a></div></div>
    <div class="card stack" style="margin-bottom:18px">
      <div class="grid g4">
        <div class="field"><label for="p-cat">Topic</label><select id="p-cat" class="input"><option value="">All topics</option>${cats.map(c => html`<option>${c}</option>`)}</select></div>
        <div class="field"><label for="p-g">Grammar concept</label><select id="p-g" class="input"><option value="">All grammar</option>${course.grammar.map(g => html`<option value="${g.id}">${g.title}</option>`)}</select></div>
        <div class="field"><label for="p-l">Difficulty (max level)</label><select id="p-l" class="input"><option value="">Any</option>${[1, 2, 3, 4, 5].map(i => html`<option value="${i}">${levelLabel(course, i)}</option>`)}</select></div>
        <div class="field"><label for="p-n">Session length</label><select id="p-n" class="input"><option value="10">10 items</option><option value="20" selected>20 items</option><option value="50">50 items</option><option value="0">Unlimited</option></select></div>
      </div>
      ${!tts ? html`<p class="tiny faint">No ${course.name} voice on this device — listening-based exercises are unavailable. ${course.ttsNote || 'On iPhone: Settings → Accessibility → Spoken Content → Voices to add one.'}</p>` : ''}
      ${!sr ? html`<p class="tiny faint">Speech recognition isn’t available for ${course.name} here; speaking exercises use recording + honest self-rating.</p>` : ''}
    </div>
    ${GROUPS.map(([g, list]) => html`<h3 style="margin:20px 0 10px">${g}</h3><div class="optgrid">${list.map(([k, label]) => avail(k)
      ? html`<button class="opt" data-type="${k}"><strong>${label}</strong></button>`
      : html`<button class="opt" disabled style="opacity:.5"><strong>${label}</strong><span>Unavailable: ${why(k)}</span></button>`)}</div>`)}
  </div>`;
  let leave = null;   // stops the microphone, the timer and the sound of the activity being left
  el.onclick = e => {
    const b = e.target.closest('[data-type]'); if (!b) return;
    const o = { cat: el.querySelector('#p-cat').value, grammarId: el.querySelector('#p-g').value, level: el.querySelector('#p-l').value, length: el.querySelector('#p-n').value };
    leave = runPractice(el, course, b.dataset.type, o);
  };
  return () => leave?.();
}

function runPractice(el, course, type, o) {
  const tts = hasTTS(course), sr = hasSR(course);
  store.update(s => ensureCourse(s, course.id));
  if (type === 'shadow') return shadow(el, course);
  if (type === 'speed') return speedRead(el, course);
  if (type === 'timed') return timedSpeak(el, course);
  if (type === 'trace') return handwriting(el, course);
  const regMap = { idiom: 'idiom', slang: 'slang', formal: 'formal', informal: 'informal' };
  const pairBase = PAIRS.find(p => (p.a === course.id || p.b === course.id) && p.b && p.vocab().length);
  const pair = pairBase ? { ...pairBase, aName: COURSES[pairBase.a]?.name, bName: COURSES[pairBase.b]?.name || pairBase.bName } : null;
  const gen = practiceGenerator(S(), course, { type: regMap[type] ? 'vocab' : type, cat: o.cat, grammarId: o.grammarId, level: o.level ? Number(o.level) : null, reg: regMap[type] || '', tts, sr, pair });
  const limit = Number(o.length ?? 20);
  let n = 0;
  const rec = recorder();
  const host = document.createElement('div'); host.className = 'page';
  el.innerHTML = ''; el.append(host);
  let pending = 0;
  const runner = createRunner(host, {
    course, exitHref: '#/practice',
    next: () => (limit && n++ >= limit ? null : gen()),
    onAnswer: (ex, r) => { pending += Math.min(r.ms || 0, 180000); return ex.type === 'dialect' ? null : rec.onAnswer(ex, r); }, onOverride: rec.onOverride,
    onFinish: sm => {
      pending = 0;
      store.update(s => addStudyTime(s, course.id, sm.ms / 60000));
      host.innerHTML = html`<div class="runner"><div class="card pad-lg"><h2>${sm.total ? `${sm.correct}/${sm.total} correct` : 'No items available'}</h2>
        <p class="muted">${sm.total ? 'Missed items are scheduled for review automatically.' : 'There is not enough verified content for this combination yet. Try different filters.'}</p>
        <div class="row" style="margin-top:14px"><a class="btn" href="#/practice">Choose another</a><button class="btn primary" id="again">Keep going ${icon('arrow')}</button></div></div></div>`;
      host.querySelector('#again').onclick = () => runPractice(el, course, type, o);
    },
  });
  return () => { runner.stop(); if (pending) store.update(s => addStudyTime(s, course.id, pending / 60000)); };
}

function shadow(el, course) {
  const nativeV = shuffle(course.vocab.filter(v => v.audio && !v.reserved)).slice(0, 12);
  const urls = Object.fromEntries(nativeV.map(v => [v.t, audioUrlOf(v)]));
  const lines = nativeV.length ? nativeV.map(v => v.t) : shuffle([...course.dialogues.flatMap(d => d.lines.map(l => l[1])), ...course.vocab.filter(v => v.ex).map(v => v.ex[0])]).slice(0, 12);
  const say = (t, rate = 1) => { if (urls[t]) { const a = new Audio(urls[t]); a.playbackRate = rate; return a.play().catch(() => speak(t, course, { rate })); } return speak(t, course, { rate }); };
  let i = 0, ctl = null;
  const draw = () => {
    const t = lines[i];
    el.innerHTML = html`<div class="page narrow"><a class="btn ghost sm" href="#/practice">${icon('back', 16)} Practice</a>
      <h1 style="margin:10px 0 6px">Shadowing</h1><p class="muted">Listen, then speak along with the model as closely as you can — rhythm and melody first, then sounds. Evidence for shadowing is promising but limited (see Learning Science).</p>
      <div class="ex" style="margin-top:16px"><div class="ex-instr">Sentence ${i + 1} of ${lines.length}</div><div class="ex-prompt">${tl(t, course)}</div>
        <div class="row" style="margin-top:14px"><button class="btn primary" data-a="play">${icon('volume')} Play</button><button class="btn" data-a="slow">0.7×</button><button class="btn" data-a="rec">${icon('mic')} Record</button></div>
        <div id="out" style="margin-top:12px"></div>
        <div class="ex-actions"><span class="spacer"></span><button class="btn primary" data-a="next">Next ${icon('arrow')}</button></div></div></div>`;
  };
  el.onclick = async e => {
    const a = e.target.closest('[data-a]')?.dataset.a; if (!a) return;
    if (a === 'play') say(lines[i]); if (a === 'slow') say(lines[i], 0.7);
    if (a === 'rec') {
      const b = el.querySelector('[data-a=rec]');
      if (!ctl) { try { say(lines[i]); ctl = await startRecording(); b.innerHTML = `${icon('stop')} Stop`; } catch { el.querySelector('#out').textContent = 'Microphone unavailable.'; } }
      else { const r = await ctl.stop(); ctl = null; b.innerHTML = `${icon('mic')} Record again`; el.querySelector('#out').innerHTML = html`<audio controls src="${r.url}"></audio> <span class="tiny faint">${r.duration.toFixed(1)} s</span>`; store.update(s => addStudyTime(s, course.id, r.duration / 60 + 0.2)); }
    }
    if (a === 'next') { i = (i + 1) % lines.length; draw(); }
  };
  draw();
  return () => { ctl?.stop(); };
}

function speedRead(el, course) {
  const texts = course.texts;
  let t0 = 0;
  const pick = texts[Math.floor(Math.random() * texts.length)];
  const words = pick.paras.map(p => p[0]).join(' ').split(/\s+/).length;
  el.innerHTML = html`<div class="page narrow"><a class="btn ghost sm" href="#/practice">${icon('back', 16)} Practice</a>
    <h1 style="margin:10px 0 6px">Speed reading</h1><p class="muted">Read for meaning at a comfortable fast pace. Your speed (words per minute) is measured, then comprehension is checked.</p>
    <div class="card" style="margin-top:14px"><h3>${pick.title}</h3><p class="tiny faint">${words} words · ${pick.source}</p>
      <div id="txt" class="reader" style="filter:blur(6px);user-select:none;margin-top:10px">${pick.paras.map(([t]) => html`<p>${tl(t, course)}</p>`)}</div>
      <div class="row" style="margin-top:14px"><button class="btn primary" id="go">Start reading</button></div></div></div>`;
  el.querySelector('#go').onclick = e => {
    const b = e.currentTarget;
    if (!t0) { t0 = performance.now(); el.querySelector('#txt').style.filter = 'none'; b.textContent = 'Done — check comprehension'; return; }
    const mins = (performance.now() - t0) / 60000;
    const wpm = Math.round(words / mins);
    store.update(s => { addStudyTime(s, course.id, mins); s.log.push({ t: Date.now(), c: course.id, type: 'speed', skill: 'reading', ok: 1, wpm }); });
    const host = document.createElement('div'); host.className = 'page';
    el.innerHTML = html`<div class="page narrow"><div class="card"><h2>${wpm} words per minute</h2><p class="muted small">For reference, fluent adult reading in a first language is often in the 200–300 wpm range; second-language reading is typically much slower, and that’s fine.</p></div></div>`;
    el.append(host);
    const rec = recorder();
    createRunner(host, { course, items: comprehensionExercises(course, pick, 'text').map(x => ({ ...x, context: null })), onAnswer: rec.onAnswer, onOverride: rec.onOverride,
      onFinish: sm => { store.update(s => s.log.push({ t: Date.now(), c: course.id, type: 'reading-done', ok: sm.correct === sm.total ? 1 : 0 })); host.innerHTML = html`<div class="runner"><div class="card"><h3>Comprehension: ${sm.correct}/${sm.total}</h3><a class="btn" href="#/practice">Back</a></div></div>`; } });
  };
}

function timedSpeak(el, course) {
  const prompts = ['Introduce yourself for one minute.', 'Describe your home.', 'Talk about what you did yesterday.', 'Describe your favourite food and how it is made.', 'Talk about a place you would like to visit and why.'];
  const p = prompts[Math.floor(Math.random() * prompts.length)];
  let ctl = null, timer = null, left = 60, recog = null;
  el.innerHTML = html`<div class="page narrow"><a class="btn ghost sm" href="#/practice">${icon('back', 16)} Practice</a>
    <h1 style="margin:10px 0 6px">Timed speaking</h1><p class="muted">Speak continuously in ${course.name} for 60 seconds. Don’t stop to correct yourself — this builds fluency.</p>
    <div class="ex" style="margin-top:14px"><div class="ex-instr">Prompt</div><div class="ex-prompt" style="font-size:1.4rem">${p}</div>
      <div class="row" style="margin-top:14px"><button class="btn primary lg" id="go">${icon('mic')} Start (60 s)</button><span id="clock" class="stat"><span class="v">60</span></span></div>
      <div id="out" style="margin-top:14px"></div></div></div>`;
  const stop = async () => {
    clearInterval(timer);
    const r = await ctl.stop(); ctl = null;
    const ps = pauseStats(r.envelope);
    let tr = '';
    try { tr = recog ? (await recog)?.transcript || '' : ''; } catch { tr = ''; }
    const wpm = tr ? Math.round(tr.split(/\s+/).filter(Boolean).length / (r.duration / 60)) : null;
    store.update(s => { addStudyTime(s, course.id, r.duration / 60); s.log.push({ t: Date.now(), c: course.id, type: 'timed', skill: 'speaking', ok: 1, dur: r.duration, pauses: ps.pauses, wpm }); });
    el.querySelector('#out').innerHTML = html`<div class="card flat"><audio controls src="${r.url}"></audio>
      <p class="small" style="margin-top:8px">Duration ${r.duration.toFixed(0)} s · voiced ${Math.round(r.voicedRatio * 100)}% of the time · ${ps.pauses} pauses over 350 ms (longest ${ps.longest} ms)${wpm ? ` · ≈${wpm} words/min (from recognised words)` : ''}.</p>
      <p class="tiny faint">These are signal measurements of fluency (speech vs silence), not a judgement of accuracy. ${tr ? `Recognised: “${tr}”` : 'Word-level recognition is unavailable here.'}</p></div>`;
    el.querySelector('#go').disabled = false;
  };
  el.querySelector('#go').onclick = async e => {
    e.currentTarget.disabled = true;
    try { ctl = await startRecording(); } catch { el.querySelector('#out').textContent = 'Microphone unavailable.'; return; }
    if (hasSR(course)) recog = recognize(course, { timeout: 61000 }).catch(() => null);
    left = 60;
    timer = setInterval(() => { left--; el.querySelector('#clock .v').textContent = left; if (left <= 0) stop(); }, 1000);
  };
  return () => { clearInterval(timer); ctl?.stop(); };
}

function handwriting(el, course) {
  const sc = scriptOf(course);
  let i = 0;
  const draw = () => {
    const L = sc.letters[i];
    el.innerHTML = html`<div class="page narrow"><a class="btn ghost sm" href="#/practice">${icon('back', 16)} Practice</a>
      <h1 style="margin:10px 0 6px">Handwriting: ${sc.name}</h1>
      <p class="muted small">Trace the letter with your finger, Apple Pencil or mouse. LanguageForge measures how much of your ink lies on the letter shape and how much of the shape you covered. Stroke order is not checked yet (it needs licensed stroke data).</p>
      <div class="row between" style="margin:14px 0"><div><strong class="${`script-${course.script}`}">${L.g}</strong> · ${L.n} · ${L.t}</div><div class="row"><button class="btn sm" id="prev">${icon('back', 16)}</button><button class="btn sm" id="nxt">${icon('arrow', 16)}</button></div></div>
      <div id="trace"></div>
      <div class="row" style="margin-top:12px;justify-content:center"><button class="btn" id="clear">Clear</button><button class="btn" id="guide">Toggle guide</button><button class="btn primary" id="check">Check</button></div>
      <p id="res" class="small" style="text-align:center;margin-top:10px"></p></div>`;
    const t = mountTrace(el.querySelector('#trace'), drillGlyph(L), course);
    el.querySelector('#clear').onclick = () => { t.clear(); el.querySelector('#res').textContent = ''; };
    el.querySelector('#guide').onclick = () => t.toggleGuide();
    el.querySelector('#check').onclick = () => {
      const r = t.score();
      el.querySelector('#res').textContent = r.ink < 30 ? 'Draw the letter first.' : `On-shape ink: ${Math.round(r.precision * 100)}% · shape covered: ${Math.round(r.recall * 100)}%. ${r.precision > 0.7 && r.recall > 0.45 ? 'Good tracing — now try with the guide hidden.' : 'Try to follow the shape more closely.'}`;
      store.update(s => addStudyTime(s, course.id, 0.3));
    };
    el.querySelector('#prev').onclick = () => { i = (i - 1 + sc.letters.length) % sc.letters.length; draw(); };
    el.querySelector('#nxt').onclick = () => { i = (i + 1) % sc.letters.length; draw(); };
  };
  draw();
}
