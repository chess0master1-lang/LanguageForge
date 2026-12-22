// Exercise runner: renders one exercise at a time, grades input, shows feedback, and reports results.
import { html, raw, esc, icon, tl, shuffle, toast } from '../lib/dom.js';
import { aiReady } from '../core/tutor.js';
import { grade, normalize, compareTranscript, unspaced } from '../core/grading.js';
import { smartGrade, checkResponse } from '../core/checker.js';
import { explainMistake, explainParts } from '../core/feedback.js';
import { speak, hasTTS, hasSR, recognize, recognizeLong, canRecord, startRecording, pauseStats, voiceFor } from '../core/speech.js';
import { usedTargets, TYPES, sentTokens } from '../core/exercises.js';
import { scriptOf, drillGlyph } from '../data/scripts.js';
import { L, S, store } from '../app.js';
import { openTutor } from './tutor-panel.js';

// Short self-check descriptions per level (paraphrased summaries of CEFR spoken-production expectations).
const TALK_RUBRIC = {
  2: ['I spoke in simple connected sentences (and, but, because).', 'I described familiar things: routine, family, places.', 'Pauses were frequent but I kept going.'],
  3: ['I kept talking with some pauses to plan or repair.', 'I told a story or described an experience in order.', 'I gave simple reasons and explanations for opinions.'],
  4: ['I spoke fairly fluently with few long pauses.', 'I gave a clear argument with advantages and disadvantages.', 'I used varied linking words and some complex sentences.'],
  5: ['I spoke fluently and spontaneously, almost without searching for words.', 'My argument was well structured, with a clear conclusion.', 'I used a broad vocabulary and varied structures precisely.'],
};

const EXTRA_CHARS = {
  es: 'á é í ó ú ü ñ ¿ ¡', fr: 'é è ê ë à â ç î ï ô û ù œ', it: 'à è é ì ò ù', pt: 'á â ã à ç é ê í ó ô õ ú',
};
// Letters that Persian, Urdu and Pashto add to the Arabic alphabet.
const ARABIC_SCRIPT_EXTRA = {
  fa: 'پ چ ژ گ ی ک',
  tg: '',
  ur: 'پ چ ژ گ ٹ ڈ ڑ ں ھ ے ی ک',
  ps: 'پ چ ژ گ ټ ډ ړ ښ ږ ځ څ ڼ ۍ ې ی ک',
  pa: '',
  ckb: 'پ چ ژ گ ڤ ڕ ڵ ۆ ێ ە ی ک ھ',
  ug: 'ە ې ى ۆ ۈ ۇ ڭ ۋ ئ گ پ چ ژ ك ھ',
};
export function charsFor(course) {
  if (EXTRA_CHARS[course.id]) return EXTRA_CHARS[course.id].split(' ');
  const sc = scriptOf(course);
  if (!sc || !sc.letters.length || course.script === 'hangul') return [];
  const base = [...sc.letters.filter(l => !l.combo).map(drillGlyph), ...(sc.signs || [])];
  const extra = course.script === 'arabic' ? ['ء', 'أ', 'إ', 'آ', 'ة', 'ى', 'ئ', 'ؤ', 'ّ', ...(ARABIC_SCRIPT_EXTRA[course.id] || '').split(' ').filter(Boolean)] : course.script === 'hebrew' ? ['ך', 'ם', 'ן', 'ף', 'ץ', ...(course.id === 'yi' ? 'אַ אָ פּ פֿ בֿ כּ תּ שׂ ײַ ױ װ ײ ִ'.split(' ') : [])] : course.script === 'greek' ? ['ς', 'ά', 'έ', 'ή', 'ί', 'ό', 'ύ', 'ώ'] : course.script === 'coptic' ? ['̀', '̄'] : [];
  return [...new Set([...base, ...extra])];
}

/**
 * @param {HTMLElement} el
 * @param {object} o { course, items?: [], next?: () => ex, title, onAnswer(ex, result), onFinish(summary), endless, exitHref }
 */
export function createRunner(el, o) {
  const course = o.course;
  const results = [];
  let last = {};
  let idx = 0, ex = null, answered = false, itemStart = 0, hinted = false, current = null, recCtl = null, wrongStreak = 0;
  const items = o.items ? o.items.slice() : null;
  const tts = hasTTS(course);
  const total = () => (items ? items.length : null);

  // “Can’t speak / can’t listen now”: skip those items for an hour (like being on a bus), without penalty.
  const paused = kind => { const p = S().profile; return (kind === 'speak' ? p.noSpeakUntil : p.noAudioUntil) > Date.now(); };
  const needsAudio = e => !e.prompt && (e.audio || e.audioUrl) || e.type === 'listen' || e.type === 'dictation' || !!e.listenPassage;
  const skippable = e => e && ((e.input === 'speak' && paused('speak')) || (needsAudio(e) && paused('audio')));
  let trace = null, traceTries = 0;   // the handwriting pad of the open exercise
  let extra = null, parts = null;   // “Try a similar one”: asked between two items, outside the score
  const advance = () => { if (!ex?.follow) idx++; show(); };
  // The words of a sentence, each one opening its entry when tapped.
  const tappable = text => html`<bdi dir="${course.dir}" lang="${course.bcp47}" class="${`script-${course.script}`}">${raw(sentTokens(course, text).map(w => (/\p{L}/u.test(w) ? html`<span class="w" data-w="${w.replace(/^[\p{P}\p{S}]+|[\p{P}\p{S}]+$/gu, '')}" tabindex="0" role="button">${w}</span>` : esc(w)).toString()).join(unspaced(course) ? '' : ' '))}</bdi>`;
  function nextItem() {
    if (extra) { const e = extra; extra = null; return e; }
    if (items) { while (skippable(items[idx])) idx++; return items[idx] || null; }
    for (let i = 0; i < 20; i++) { const e = o.next(); if (!skippable(e)) return e; }
    return o.next();
  }

  function finish() {
    const s = summary();
    o.onFinish?.(s);
  }

  function summary() {
    return {
      total: results.length,
      correct: results.filter(r => r.ok).length,
      mistakes: results.filter(r => !r.ok).map(r => ({ prompt: r.ex.prompt ?? (r.ex.audio ? `(audio) ${r.ex.instruction}` : r.ex.instruction), expected: r.expected, given: r.given, explain: r.ex.explain, type: r.ex.type })),
      newWords: results.filter(r => r.ex.type === 'choose' && r.ex.item).map(r => r.ex.item),
      ms: results.reduce((a, r) => a + Math.min(r.ms, 60000), 0),
      results,
    };
  }

  function show() {
    ex = nextItem();
    if (!ex) return finish();
    answered = false; hinted = false; itemStart = performance.now(); current = { given: '' };
    render();
  }

  const typeLabel = e => TYPES[e.type]?.label || e.type;
  const promptHTML = e => {
    if (e.prompt == null) return '';
    const cls = `ex-prompt ${e.big ? 'big' : ''}`;
    // A word of the question opens its entry, which counts as a hint. Not in tests, and not when that word is the question.
    if (e.promptTl && e.type !== 'letter' && !isTest(e) && !/_{2,}|—/.test(e.prompt) && sentTokens(course, e.prompt).length >= 3) return html`<div class="${cls}">${tappable(e.prompt)}</div>`;
    return e.promptTl ? html`<div class="${cls}">${tl(e.prompt, course)}</div>` : html`<div class="${cls}">${e.prompt}</div>`;
  };

  const isTest = e => !!(o.exam || e?.test || e?.diag);   // no help and no second tries: the result must be the learner's own
  function render() {
    const n = total();
    const pct = n ? Math.round((idx / n) * 100) : null;
    const audioAvail = !!ex.audioUrl || (ex.audio && tts);
    const vf = voiceFor(course);
    el.innerHTML = html`
      <div class="runner">
        <div class="runner-top">
          ${o.exitHref ? html`<a class="btn ghost icon sm" href="${o.exitHref}" aria-label="Exit">${icon('x')}</a>` : ''}
          ${n ? html`<div class="bar" role="progressbar" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100"><i style="width:${pct}%"></i></div><span class="tiny faint">${idx + 1}/${n}</span>` : html`<div class="spacer"></div><span class="tiny faint">${results.length} done · ${results.filter(r => r.ok).length} correct</span>`}
          ${isTest(ex) ? '' : html`<button class="btn ghost sm" data-act="ask" title="Ask the tutor about this exercise">${icon('bulb', 18)} Ask</button>`}
        </div>
        ${o.header ? raw(o.header(ex)) : ''}
        <section class="ex" aria-live="polite">
          <div class="ex-instr"><span>${ex.instruction || typeLabel(ex)}</span>${ex.fluency ? html`<span class="tag">Fluency</span>` : ''}${ex.diag ? html`<span class="tag">Assessment</span>` : ''}</div>
          ${ex.scene ? html`<div style="font-size:3.4rem;letter-spacing:.2em;margin:4px 0 8px" aria-hidden="true">${ex.scene}</div>` : ''}
          ${ex.context && ex.contextKind ? contextHTML(ex) : ''}
          <div class="row nowrap" style="align-items:flex-start;gap:16px">
            ${audioAvail ? html`<button class="audio-btn ${ex.prompt ? 'sm' : ''}" data-act="play" aria-label="Play audio">${icon('volume', ex.prompt ? 20 : 28)}</button>` : ''}
            <div style="min-width:0;flex:1">${promptHTML(ex)}${ex.sub ? html`<div class="ex-sub">${ex.sub}</div>` : ''}</div>
          </div>
          ${ex.audio && !tts && !ex.audioUrl && !ex.prompt ? html`<div class="callout warn">${icon('info')}<div>No ${course.name} voice is installed on this device, so this listening item can’t play. ${course.ttsNote || ''} <button class="btn sm" data-act="skip">Skip</button></div></div>` : ''}
          ${ex.credit ? html`<p class="tiny faint">${ex.credit}</p>` : ''}
          ${audioAvail && !ex.audioUrl && vf && !vf.exact && course.ttsNote ? html`<p class="tiny faint">Voice: ${vf.voice.name} (${vf.lang}). ${course.ttsNote}</p>` : ''}
          ${audioAvail ? html`<div class="row" style="margin-top:6px"><button class="btn ghost sm" data-act="slow">${icon('volume', 16)} Slower</button></div>` : ''}
          <div class="ex-body">${inputHTML(ex)}</div>
          <div id="fb"></div>
          <div class="ex-actions" id="acts">${actionsHTML()}</div>
        </section>
      </div>`;
    trace = null; traceTries = 0;
    wire();
    if (ex.input === 'trace') { const host = el.querySelector('#trace'); import('./trace.js').then(m => { if (host.isConnected) trace = m.mountTrace(host, ex.glyph, course); }); }
    if (ex.autoplay && audioAvail) { const mine = ex; setTimeout(() => { if (ex === mine && !answered) play(1); }, 250); }
    const inp = el.querySelector('.answer-input');
    if (!matchMedia('(hover: none)').matches) (inp || el).focus({ preventScroll: true });   // number keys work at once
    // Adaptive support: after two misses in a row, open the hint straight away.
    if (wrongStreak >= 2 && ex.hint && !isTest(ex)) { hinted = true; const h = el.querySelector('#hint'); if (h) h.textContent = ex.hint; }
  }

  function contextHTML(e) {
    const item = e.context;
    const lines = e.contextKind === 'dialogue'
      ? item.lines.map(([sp, t]) => html`<p><strong>${sp}:</strong> ${tl(t, course)}</p>`)
      : item.paras.map(([t]) => html`<p>${tl(t, course)}</p>`);
    return html`<details class="disc" ${e.contextKind === 'text' || !tts ? 'open' : ''} style="margin-bottom:14px"><summary>${e.contextKind === 'dialogue' ? 'Dialogue' : 'Text'}: ${item.title}</summary>
      ${e.contextKind === 'dialogue' && tts ? html`<button class="btn sm" data-act="play-ctx">${icon('play', 16)} Play dialogue</button>` : ''}
      <div class="reader" style="font-size:1.05rem;margin-top:10px">${lines}</div></details>`;
  }

  function inputHTML(e) {
    if (e.input === 'choice') {
      return html`<div class="choices" role="group">${e.choices.map((c, i) => html`<button class="choice" data-choice="${i}"><span class="k">${i + 1}</span><span>${e.choicesTl ? tl(c, course) : c}${e.choiceSubs ? html`<small>${e.choiceSubs[i]}</small>` : ''}</span></button>`)}</div>`;
    }
    if (e.input === 'trace') return html`<div id="trace"></div><div class="row" style="justify-content:center;margin-top:10px"><button class="btn sm" data-act="trace-clear">Clear</button><button class="btn sm" data-act="trace-guide">Show or hide the shape</button></div><p id="trace-note" class="small" role="status" style="text-align:center;margin-top:8px"></p>`;
    if (e.input === 'order') {
      return html`<div class="tokens" id="line" aria-label="Your sentence" dir="${course.dir}"></div>
        <div class="tokens bank" id="bank" dir="${course.dir}">${e.tokens.map((t, i) => html`<button class="tok" data-tok="${i}">${tl(t, course)}</button>`)}</div>`;
    }
    if (e.input === 'speak' && e.speakMode === 'talk') {
      const sr = hasSR(course), rec = canRecord();
      return html`<div class="card flat"><p class="small">${e.type === 'question' ? 'Press Start as soon as you have understood the question' : 'Plan for 20 seconds if you like, then press Start'} and keep talking for about ${e.seconds} seconds. ${e.type === 'question' ? '' : 'Aim for connected sentences, not single words.'}${e.connectors?.length ? html` Try to use some of: ${e.connectors.map(c => html`<span class="chip">${tl(c, course)}</span> `)}` : ''}</p>
        <div class="row" style="margin-top:8px">${sr || rec ? html`<button class="btn primary lg" data-act="talk">${icon('mic')} Start</button><span id="talk-timer" class="tiny faint"></span>` : html`<span class="muted small">No microphone here: speak aloud with a timer, then rate yourself.</span>`}</div>
        <div id="speak-out"></div>
        <p class="tiny faint" style="margin-top:6px">${sr ? 'Your speech is transcribed by the browser’s recogniser to measure length, speed, variety and connectors. These are fluency indicators, not a full assessment.' : 'Automatic transcription isn’t available here, so only duration and pauses are measured.'}</p></div>`;
    }
    if (e.input === 'speak') {
      const sr = hasSR(course), rec = canRecord();
      return html`<div class="row">
        ${sr ? html`<button class="btn primary lg" data-act="listen">${icon('mic')} Speak</button>` : ''}
        ${rec ? html`<button class="btn lg" data-act="record">${icon('mic')} ${sr ? 'Record only' : 'Record'}</button>` : ''}
        ${!sr && !rec ? html`<span class="muted small">Microphone not available here. Say it aloud, then rate yourself.</span>` : ''}
        </div><div id="speak-out"></div>
        ${!sr ? html`<p class="tiny faint">Automatic speech checking isn’t available for ${course.name} in this browser, so you’ll compare yourself with the model and rate honestly. No score is invented.</p>` : ''}`;
    }
    if (e.input === 'long') {
      return html`${e.targets?.length ? html`<div class="row small"><span class="faint">Try to use:</span>${e.targets.map(v => html`<span class="chip">${tl(v.t, course)}</span>`)}</div>` : ''}
        <textarea class="input answer-input" id="ans" rows="6" dir="auto" lang="${course.bcp47}" placeholder="Write here…"></textarea>${kbdHTML()}`;
    }
    // text
    return html`<input class="input answer-input" id="ans" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false"
        dir="${e.mode === 'target' ? 'auto' : 'ltr'}" lang="${e.mode === 'target' ? course.bcp47 : 'en'}" placeholder="${e.mode === 'target' ? `Type in ${course.name}${course.translit ? ' (script or transliteration)' : ''}…` : e.type === 'letter' ? 'Letter name or sound…' : 'Type in English…'}" value="${e.prefill || ''}">
      ${e.hint ? html`<div><button class="btn ghost sm" data-act="hint">${icon('bulb', 16)} Hint</button> <span id="hint" class="muted"></span></div>` : ''}
      ${e.mode === 'target' ? kbdHTML() : ''}`;
  }

  function kbdHTML() {
    const chars = charsFor(course);
    if (!chars.length) return '';
    return html`<details class="disc" ${course.script !== 'latin' ? '' : ''}><summary class="small">Special characters</summary><div class="kbd" style="padding-bottom:12px" dir="${course.dir}">${chars.map(c => html`<button type="button" data-ch="${c}" class="${`script-${course.script}`}">${c === '̀' ? '◌̀' : c === '̄' ? '◌̄' : c === 'ّ' ? 'ـّ' : c}</button>`)}</div></details>`;
  }

  function actionsHTML() {
    if (answered) return html`<span class="spacer"></span><button class="btn primary lg" data-act="next" id="next">${L('Continue', 2)} ${icon('arrow')}</button>`;
    if (ex.input === 'choice') return html`<button class="btn ghost" data-act="skip">I don’t know</button>${needsAudio(ex) ? html`<button class="btn ghost sm" data-act="no-audio">Can’t listen now</button>` : ''}`;
    if (ex.input === 'trace') return html`<button class="btn ghost" data-act="skip">Skip</button><span class="spacer"></span><button class="btn primary lg" data-act="check" id="check">${L('Check', 2)}</button>`;
    if (ex.input === 'speak' && !hasSR(course)) return html`<button class="btn ghost sm" data-act="no-speak">Can’t speak now</button><span class="muted small">How did it go?</span>${selfButtons()}`;
    if (ex.input === 'long') return html`<button class="btn ghost" data-act="skip">Skip</button><span class="spacer"></span><button class="btn primary lg" data-act="check">${L('Check', 2)}</button>`;
    if (ex.input === 'speak') return html`<button class="btn ghost" data-act="skip">Skip</button><button class="btn ghost sm" data-act="no-speak">Can’t speak now</button>`;
    if (needsAudio(ex)) return html`<button class="btn ghost" data-act="skip">I don’t know</button><button class="btn ghost sm" data-act="no-audio">Can’t listen now</button><span class="spacer"></span><button class="btn primary lg" data-act="check" id="check">${L('Check', 2)}</button>`;
    return html`<button class="btn ghost" data-act="skip">I don’t know</button><span class="spacer"></span><button class="btn primary lg" data-act="check" id="check">${L('Check', 2)}</button>`;
  }
  const selfButtons = () => html`<button class="btn sm" data-self="1">Couldn’t</button><button class="btn sm" data-self="2">Hard</button><button class="btn sm" data-self="3">Good</button><button class="btn sm" data-self="4">Easy</button>`;

  function wire() {
    const openWord = async w => {
      if (!answered && w.closest('.ex-prompt')) hinted = true;
      const { wordSheet } = await import('../views/immersion.js'); wordSheet(course, w.dataset.w); };
    el.onclick = async e => {
      const w = e.target.closest('[data-w]'); if (w) return openWord(w);
      const t = e.target.closest('button');
      if (!t) return;
      const act = t.dataset.act;
      if (t.dataset.ch) { insertChar(t.dataset.ch); return; }
      if (t.dataset.choice != null && !answered) { pickChoice(Number(t.dataset.choice)); return; }
      if (t.dataset.tok != null && !answered) { moveToken(t); return; }
      if (t.dataset.self && !answered) { selfRate(Number(t.dataset.self)); return; }
      if (act === 'play') play(1);
      if (act === 'slow') play(0.65);
      if (act === 'play-ctx') { for (const [, line] of ex.context.lines) { if (!(await speak(line, course))) break; } }
      if (act === 'hint') { hinted = true; el.querySelector('#hint').textContent = ex.hint; }
      if (act === 'check') check();
      if (act === 'trace-clear') trace?.clear();
      if (act === 'trace-guide') trace?.toggleGuide();
      if (act === 'skip') { if (ex.input === 'speak' || ex.input === 'trace' || (ex.audio && !tts && !ex.audioUrl && !ex.prompt)) { advance(); } else submit({ verdict: 'wrong', given: '' }); }   // no voice or no microphone is not a mistake
      if (act === 'next') { advance(); }
      if (act === 'accept') accept();
      if (act === 'ask') { if (!answered) hinted = true; openTutor({ course, context: answered ? { prompt: ex.prompt || ex.audio, expected: ex.answer?.[0], given: current.given, explain: ex.explain, type: typeLabel(ex) } : { prompt: ex.prompt, type: typeLabel(ex), open: true } }); }
      if (act === 'explain') explain(t);
      if (act === 'follow' && parts?.follow) { idx += ex.follow ? 0 : 1; extra = parts.follow; show(); }
      if (act === 'listen') doListen(t);
      if (act === 'talk') doTalk(t);
      if (act === 'no-speak' || act === 'no-audio') {
        const until = Date.now() + 60 * 60 * 1000;
        store.update(st => { st.profile[act === 'no-speak' ? 'noSpeakUntil' : 'noAudioUntil'] = until; });
        toast(act === 'no-speak' ? 'Speaking items paused for an hour. No penalty.' : 'Listening items paused for an hour. No penalty.');
        advance();
      }
      if (act === 'record') doRecord(t);
      if (act === 'ai-feedback') aiFeedback(t);
      if (act === 'ai-model') aiModel(t);
      if (act === 'redraft') redraft();
      if (act === 'play-target') { if (ex.audioUrl) play(1); else if (ex.nativeUrl) new Audio(ex.nativeUrl).play().catch(() => speak(ex.audioAfter || ex.answer?.[0], course)); else speak(ex.audioAfter || ex.audio || ex.answer?.[0], course); }
    };
    const inp = el.querySelector('#ans');
    if (inp && inp.tagName === 'INPUT') inp.onkeydown = e => { if (e.key === 'Enter' && !e.isComposing) { e.preventDefault(); e.stopPropagation(); answered ? advance() : check(); } };
    el.onkeydown = e => {
      if (e.key === 'Enter' && e.target.closest('[data-w]')) { e.preventDefault(); return openWord(e.target.closest('[data-w]')); }
      if (answered && e.key === 'Enter' && !e.target.closest('textarea, button, a, audio, summary, [data-w]') && el.querySelector('#next')) { e.preventDefault(); advance(); }   // no Continue button yet: a text still has to be rated
      if (!answered && ex.input === 'choice' && /^[1-9]$/.test(e.key)) { const i = Number(e.key) - 1; if (i < ex.choices.length) pickChoice(i); }
    };
    if (!el.hasAttribute('tabindex')) el.setAttribute('tabindex', '-1');
  }

  function explain(btn) {
    const box = el.querySelector('#explain'); if (!box) return;
    if (box.innerHTML) { box.innerHTML = ''; btn.setAttribute('aria-expanded', 'false'); return; }
    parts = explainParts(course, ex, last);
    const p = parts, row = (h, body) => html`<div class="xp"><h4>${h}</h4>${body}</div>`;
    box.innerHTML = html`<div class="explain">
      ${last.given && last.verdict !== 'correct' ? row('Your answer', html`<div>${last.given}</div>`) : ''}
      ${p.also.length ? row('Also accepted', p.also.map(a => html`<div>${ex.mode === 'gloss' ? a : tappable(a)}</div>`)) : ''}
      ${p.words.length ? row('Word by word', html`<ul>${p.words.map(w => html`<li><span class="w" data-w="${w.w}" tabindex="0" role="button">${tl(w.w, course)}</span> ${w.g}${normalize(w.base, course.script) === normalize(w.w, course.script) ? '' : html` <span class="faint">(from ${tl(w.base, course)})</span>`}</li>`)}</ul>`) : ''}
      ${p.grammar ? row('The rule', html`<div><strong>${p.grammar.title}</strong>${p.grammar.summary ? html`: ${p.grammar.summary}` : ''}</div>`) : ''}
      ${p.examples.length ? row('More examples', p.examples.map(x => html`<div style="margin-bottom:6px">${tappable(x.t)}<div class="small muted">${x.en}</div></div>`)) : ''}
      ${!p.words.length && !p.grammar && !p.examples.length && !p.also.length ? html`<p class="small muted">The course has nothing more on this one. The tutor can search it for related words.</p>` : ''}
      <div class="row" style="margin-top:10px">${p.follow ? html`<button class="btn sm" data-act="follow">Try a similar one</button>` : ''}<button class="btn sm ghost" data-act="ask">Ask the tutor</button></div></div>`.toString();
    btn.setAttribute('aria-expanded', 'true');
  }

  function insertChar(ch) {
    const inp = el.querySelector('#ans'); if (!inp) return;
    const s = inp.selectionStart ?? inp.value.length, e2 = inp.selectionEnd ?? s;
    inp.value = inp.value.slice(0, s) + ch + inp.value.slice(e2);
    inp.focus(); inp.setSelectionRange(s + ch.length, s + ch.length);
  }

  let audioEl = null;
  function play(rate) {
    if (!ex) return;
    if (ex.audioUrl) {
      try { audioEl?.pause(); audioEl = new Audio(ex.audioUrl); audioEl.playbackRate = rate; audioEl.play().catch(() => { const t = ex.audio || ex.prompt; if (t && tts) speak(t, course, { rate }); }); } catch { /* */ }
      return;
    }
    const text = ex.audio || ex.prompt; if (text) speak(text, course, { rate });
  }

  function pickChoice(i) {
    const choice = ex.choices[i];
    // two choices may differ only in an accent or tone mark: then the exact one is asked for
    const ok = choice === ex.answer[0] || (!ex.choices.includes(ex.answer[0]) && normalize(choice, course.script) === normalize(ex.answer[0], course.script));
    el.querySelectorAll('.choice').forEach((b, j) => {
      if (ex.choices[j] === ex.answer[0]) b.classList.add('right');
      else if (j === i) b.classList.add('wrong');
      b.disabled = true;
    });
    submit({ verdict: ok ? 'correct' : 'wrong', given: choice });
  }

  function moveToken(t) {
    const line = el.querySelector('#line'), bank = el.querySelector('#bank');
    if (t.parentElement === bank) { const c = t.cloneNode(true); c.dataset.from = t.dataset.tok; delete c.dataset.tok; c.addEventListener('click', ev => { ev.stopPropagation(); bank.querySelector(`[data-tok="${c.dataset.from}"]`).classList.remove('used'); c.remove(); }); line.append(c); t.classList.add('used'); }
  }

  function check() {
    if (answered) return;
    if (ex.input === 'order') {
      const given = [...el.querySelectorAll('#line .tok')].map(b => b.textContent.trim()).join(ex.joiner ?? ' ');
      return submit({ ...smartGrade(given, ex, course), given });
    }
    if (ex.input === 'trace') {
      const r = trace?.score(); if (!r) return;
      const note = el.querySelector('#trace-note'), ok = r.precision > 0.7 && r.recall > 0.45;
      if (r.ink < 30) { note.textContent = 'Draw the letter first.'; return; }
      if (!ok && ++traceTries < 2) { note.textContent = r.recall <= 0.45 ? 'Part of the letter is missing. Try once more.' : 'Your line leaves the shape. Try once more.'; trace.clear(); return; }
      note.textContent = '';
      return submit({ verdict: ok ? 'correct' : r.precision > 0.5 && r.recall > 0.3 ? 'close' : 'wrong', given: '', note: `${Math.round(r.recall * 100)}% of the shape covered, ${Math.round(r.precision * 100)}% of your line on it.` });
    }
    if (ex.input === 'long') return checkLong();
    const given = el.querySelector('#ans')?.value || '';
    if (!given.trim()) { el.querySelector('#ans')?.focus(); return; }
    const r = smartGrade(given, ex, course);
    submit({ ...r, given });
  }

  async function checkLong() {
    const text = el.querySelector('#ans').value.trim(), at = ex;
    if (!text || answered) return;
    answered = true;
    let W; try { W = await import('../core/writing.js'); } catch { if (ex === at) { answered = false; el.querySelector('#fb').innerHTML = '<p class="callout warn">The check could not be loaded. Your text is still here: try again in a moment.</p>'; } return; }
    if (ex !== at) return;
    current.given = text;
    const { words, sentences, small, doubled } = W.mechanics(course, text), [lo, hi] = ex.words || [];
    const used = usedTargets(text, ex.targets || [], s => normalize(s, course.script));
    const ai = S().ai;
    el.querySelector('#ans').readOnly = true;
    el.querySelector('#fb').innerHTML = html`<div class="feedback meh"><div class="body">
      <strong>${words} word${words === 1 ? '' : 's'}${sentences == null ? '' : `, ${sentences} sentence${sentences === 1 ? '' : 's'}`}.</strong> ${lo && words < lo ? `The task asks for at least ${lo} words.` : hi && words > hi * 1.2 ? `The task asks for no more than ${hi} words.` : ''} ${used.length ? html`Target words used: ${used.filter(u => u.used).length}/${used.length} ${used.map(u => html`<span class="tag ${u.used ? 'verified' : ''}">${u.v.t}</span>`)}` : ''}
      <div id="wr" aria-live="polite"></div>
      ${ex.rubric ? html`<details style="margin-top:8px"><summary>${ex.rubricLabel || 'C2 checklist'}: did your text do this?</summary><ul style="margin:6px 0 0;padding-left:18px">${ex.rubric.map(x => html`<li>${x}</li>`)}</ul></details>` : ''}
      ${ex.model ? html`<details style="margin-top:8px"><summary>Model answer (one good version, not the only one)</summary><p lang="${course.bcp47}" dir="${course.dir}" style="margin:6px 0">${ex.model[0]}</p>${ex.model[1] ? html`<p class="small muted">${ex.model[1]}</p>` : ''}</details>` : ''}
      <p class="small" style="margin-top:8px">Grammar, word choice and style are not checked here. ${aiReady(ai) ? 'Get AI feedback below (clearly labelled), or compare with your own knowledge and rate yourself.' : 'Rate yourself honestly — or enable the optional AI tutor in Settings for written corrections.'}</p>
      ${aiReady(ai) ? html`<button class="btn sm" data-act="ai-feedback">${icon('spark', 16)} AI feedback</button>${ex.model ? '' : html` <button class="btn sm" data-act="ai-model">${icon('spark', 16)} Model answer (AI)</button>`}<div id="ai-out" style="margin-top:10px"></div>` : ''}
      <div class="row" style="margin-top:10px">${isTest(ex) ? '' : html`<button class="btn sm" data-act="redraft">Improve my text</button>`}</div>
      <p class="small faint" style="margin:10px 0 4px">How well did you do the task?</p><div class="row">${selfButtons()}</div></div></div>`;
    el.querySelector('#acts').innerHTML = '';
    el.querySelectorAll('[data-self]').forEach(b => b.onclick = () => { if (b.disabled) return; el.querySelectorAll('#fb [data-self], #fb [data-act=redraft]').forEach(x => { x.disabled = true; }); answered = false; selfRate(Number(b.dataset.self), true); });   // one rating a text
    const box = el.querySelector('#wr'), quoted = ws => [...new Set(ws)].map((w, i) => html`${i ? ', ' : ''}“${tl(w, course)}”`), sources = await W.writingSources(course); if (!box.isConnected) return;
    const { slips, unknown } = W.spelling(course, text, sources), now = W.wordsOf(course, text), fixed = (current.slips || []).filter(b => !now.has(b.word)); current.slips = slips;
    box.innerHTML = html`${fixed.length ? html`<p style="margin-top:8px">Changed since the last check: ${quoted(fixed.map(f => f.word))}.</p>` : ''}
      ${slips.length ? html`<div style="margin-top:8px"><strong>Look at the spelling again</strong><ul class="wr-list">${slips.map(s => html`<li>${tl(s.word, course)}: ${s.known ? 'seldom written so. Compare' : s.marks ? 'are the accents right? Compare' : 'did you mean'} <span class="w" data-w="${s.to}" tabindex="0" role="button">${tl(s.to, course)}</span>${s.marks || s.known ? '' : '?'}</li>`)}</ul>${slips.some(s => !s.known) ? html`<p class="tiny faint">Words with “did you mean” are in none of the word lists here. Names and rare words can be right all the same.</p>` : ''}${slips.some(s => s.known) ? html`<p class="tiny faint">“Seldom written so”: texts almost always have the other spelling. A few of these are real words of their own, so check the meaning.</p>` : ''}</div>` : ''}
      ${small.length ? html`<p style="margin-top:8px">A sentence starts with a small letter: ${quoted(small)}.</p>` : ''}
      ${doubled.length ? html`<p style="margin-top:8px">Written twice in a row, on purpose? ${quoted(doubled)}</p>` : ''}
      ${unknown.length ? html`<p class="small" style="margin-top:8px">In none of the word lists here, so not checked: ${quoted(unknown.slice(0, 8))}${unknown.length > 8 ? ` and ${unknown.length - 8} more` : ''}. Look them up if you are not sure.</p>` : ''}
      ${sources.words && !slips.length && !unknown.length ? html`<p class="small" style="margin-top:8px">No misspelled word found. The check does not see everything: a missing accent can pass, and a wrong word that exists looks right to it.</p>` : ''}
      ${sources.words ? '' : html`<p class="small faint" style="margin-top:8px">${sources.offline ? 'The word lists could not be loaded, so spelling was not checked.' : `Spelling is not checked in ${course.name}: the check is not reliable enough there.`}</p>`}`.toString();
  }

  // the same task again with the text as it is: writing gets better by revising, and only the last version is rated
  function redraft() {
    answered = false; const inp = el.querySelector('#ans'); inp.readOnly = false;
    el.querySelector('#fb').innerHTML = ''; el.querySelector('#acts').innerHTML = actionsHTML().toString(); inp.focus();
  }

  // A model answer for a writing task or talk at the task's level, written by the AI in the course language, for
  // courses with no authored model. Labelled AI-generated like every AI answer.
  async function aiModel(btn) {
    btn.disabled = true; btn.textContent = 'Writing…';
    const out = el.querySelector('#ai-out');
    try {
      const { askAI, systemPrompt } = await import('../core/tutor.js');
      const s = S();
      const lvl = ex.rubricLabel ? ex.rubricLabel.split(' ')[0] : 'the learner’s level';
      const kind = ex.speakMode === 'talk' ? `a natural spoken answer of about ${ex.seconds} seconds (as a transcript)` : `a model text${ex.words ? ` of ${ex.words[0]}–${ex.words[1]} words` : ''}`;
      const res = await askAI(s.ai, { system: systemPrompt({ course, levelLabel: lvl, mode: s.profile.tutorMode }), maxTokens: 1500,
        messages: [{ role: 'user', content: `Task: ${ex.prompt}${ex.sub ? `
${ex.sub}` : ''}

Write ${kind} in ${course.name} at CEFR ${lvl}, as a strong learner at that level would, following the plan. Then give an English translation, and list three useful expressions from it with their meaning. Do not write above ${lvl}.` }] });
      out.innerHTML = html`<span class="tag ai">AI-generated — verify</span><div class="ai-note" style="margin-top:6px" lang="${course.bcp47}">${res.text}</div>`;
    } catch (err) { out.innerHTML = html`<div class="callout warn">${err.message}</div>`; }
    btn.remove();
  }

  async function aiFeedback(btn) {
    btn.disabled = true; btn.textContent = 'Asking…';
    const out = el.querySelector('#ai-out');
    try {
      const { askAI, systemPrompt } = await import('../core/tutor.js');
      const s = S();
      const res = await askAI(s.ai, { system: systemPrompt({ course, levelLabel: 'see writing', mode: s.profile.tutorMode }),
        messages: [{ role: 'user', content: `Task: ${ex.prompt}\n\nMy text in ${course.name}:\n${current.given}\n\nCorrect it. Give: 1) corrected version, 2) a short list of errors (spelling, grammar, vocabulary, punctuation, naturalness) with one-line explanations, 3) how a fluent speaker might phrase it${ex.rubric?.length ? `, 4) for each point of this ${ex.rubricLabel || 'checklist'}, whether my text meets it (yes / partly / no, one line each):\n- ${ex.rubric.join('\n- ')}\n5) the CEFR level my text shows now, with one reason, and 6) the two things to practise next to reach ${ex.rubricLabel ? ex.rubricLabel.split(' ')[0] : 'the next level'}` : ''}. Flag anything you are unsure about.` }] });
      out.innerHTML = html`<span class="tag ai">AI-generated — verify</span><div class="ai-note" style="margin-top:6px">${res.text}</div>`;
    } catch (err) { out.innerHTML = html`<div class="callout warn">${err.message}</div>`; }
    btn.remove();
  }

  async function doListen(btn) {
    btn.disabled = true; const label = btn.innerHTML; btn.textContent = 'Listening…';
    const out = el.querySelector('#speak-out');
    if (ex.speakMode === 'produce' || ex.speakMode === 'respond') {
      try {
        const r = await recognize(course, { timeout: 12000 });
        const heardAll = (r.alternatives.length ? r.alternatives.map(a => a.transcript) : [r.transcript]).filter(Boolean);
        if (!heardAll.length) { out.innerHTML = html`<div class="callout warn">${icon('info')}<div>Nothing was recognised. Check the microphone and try again.</div></div>`.toString(); btn.disabled = false; btn.innerHTML = label; return; }
        const rank = { correct: 0, accent: 1, close: 2, wrong: 3 };
        let best = null;
        for (const t of heardAll) {
          const g = ex.speakMode === 'produce' ? smartGrade(t, { ...ex, mode: 'target' }, course) : checkResponse(t, ex.answer, course);
          // the recogniser adds no accents/punctuation reliably: an accent-only difference counts as correct when spoken
          const v = g.verdict === 'accent' ? 'correct' : g.verdict;
          if (!best || rank[v] < rank[best.verdict]) best = { ...g, verdict: v, heard: t };
        }
        current.given = best.heard;
        out.innerHTML = html`<div class="card flat" style="margin-top:10px"><div class="small faint">Recognised (${course.sr}):</div><div style="font-size:1.1rem" dir="${course.dir}">${best.heard}</div>
          <p class="tiny faint" style="margin-top:6px">Graded on what the browser’s recogniser heard. If it misheard a correct answer, use “My answer was right”.</p></div>`.toString();
        submit({ verdict: best.verdict, given: best.heard, note: best.note, diff: best.diff, expected: best.expected, category: best.category });
      } catch (err) { out.innerHTML = html`<div class="callout warn">${err.message}</div>`.toString(); btn.disabled = false; btn.innerHTML = label; }
      return;
    }
    try {
      const r = await recognize(course);
      const best = (r.alternatives.length ? r.alternatives : [{ transcript: r.transcript }]).map(a => compareTranscript(a.transcript, ex.answer[0], course)).sort((a, b) => b.accuracy - a.accuracy)[0];
      current.given = best?.heard || '';
      out.innerHTML = html`<div class="card flat" style="margin-top:10px"><div class="small faint">Recognised (${course.sr}):</div><div style="font-size:1.1rem">${best?.heard || '— nothing recognised —'}</div>
        <div style="margin-top:8px">${best?.words.map(w => html`<span class="tag ${w.ok ? 'verified' : ''}" style="${w.ok ? '' : 'background:var(--bad-soft);color:var(--bad)'}">${w.w}</span> `)}</div>
        <p class="tiny faint" style="margin-top:8px">Word match ${Math.round((best?.accuracy || 0) * 100)}%. This compares what the browser’s recogniser heard with the target words — it is intelligibility feedback, not a phoneme-level pronunciation score.</p></div>`;
      const acc = best?.accuracy || 0;
      submit({ verdict: acc >= 0.85 ? 'correct' : acc >= 0.6 ? 'close' : 'wrong', given: best?.heard || '', note: acc >= 0.85 ? 'Clearly understood.' : acc >= 0.6 ? 'Mostly understood — check the red words.' : 'The recogniser could not match most words.' });
    } catch (err) { out.innerHTML = html`<div class="callout warn">${err.message}</div>`; btn.disabled = false; btn.innerHTML = label; }
  }

  async function doRecord(btn) {
    const out = el.querySelector('#speak-out');
    if (recCtl) {
      const r = await recCtl.stop(); recCtl = null;
      btn.innerHTML = `${icon('mic')} Record again`;
      out.innerHTML = html`<div class="card flat" style="margin-top:10px"><div class="row"><span class="small faint">You (${r.duration.toFixed(1)} s)</span><audio controls src="${r.url}" style="max-width:100%"></audio></div>
        ${ex.nativeUrl ? html`<div class="row" style="margin-top:6px"><span class="small faint">Native recording</span><button class="btn sm" data-act="play-target">${icon('volume', 16)} Play</button></div>` : tts || ex.audioUrl ? html`<div class="row" style="margin-top:6px"><span class="small faint">Model</span><button class="btn sm" data-act="${ex.speakMode === 'shadow' || !tts ? 'play' : 'play-target'}">${icon('volume', 16)} Play</button><button class="btn sm" data-act="slow">Slow</button></div>` : ''}
        ${ex.speakMode === 'produce' || ex.speakMode === 'respond' ? html`<div style="margin-top:8px"><span class="small faint">${ex.speakMode === 'respond' ? 'A model reply' : 'Model answer'}:</span> <span style="font-size:1.1rem">${tl(ex.answer[0], course)}</span></div>` : ''}
        <p class="tiny faint">Compare the two. Rate yourself below — LanguageForge does not invent scores it cannot measure.</p></div>`;
      if (hasSR(course)) el.querySelector('#acts').innerHTML = html`<span class="muted small">Rate yourself:</span>${selfButtons()}`.toString();
      return;
    }
    try { recCtl = await startRecording(); btn.innerHTML = `${icon('stop')} Stop`; }
    catch { out.innerHTML = html`<div class="callout warn">${icon('info')}Microphone permission was denied or unavailable.</div>`; }
  }

  async function doTalk(btn) {
    const out = el.querySelector('#speak-out');
    if (btn.dataset.running) { btn.dataset.stop = '1'; return; }
    btn.dataset.running = '1'; btn.innerHTML = `${icon('stop')} Stop`;
    const timer = el.querySelector('#talk-timer'); const t0 = performance.now();
    const tick = setInterval(() => { const s = Math.round((performance.now() - t0) / 1000); if (timer) timer.textContent = `${s} s / ${ex.seconds} s`; }, 500);
    let recP = null; try { if (canRecord()) recP = await startRecording(); } catch { /* recording optional */ }
    const until = () => new Promise(res => { const iv = setInterval(() => { if (btn.dataset.stop || performance.now() - t0 > (ex.seconds + 30) * 1000) { clearInterval(iv); res(); } }, 200); });
    let transcript = '';
    try {
      // a recogniser that refuses (no permission, unsupported language) must not end the recording
      if (hasSR(course)) { const r = await recognizeLong(course, { stopWhen: until }).catch(async err => { if (!recP) throw err; await until(); return { transcript: '' }; }); transcript = r.transcript; }
      else await until();
    } catch (err) { out.innerHTML = html`<div class="callout warn">${err.message}</div>`.toString(); }
    clearInterval(tick);
    const rec = recP ? await recP.stop() : null;
    const secs = rec?.duration || (performance.now() - t0) / 1000;
    const words = unspaced(course) ? [...transcript].filter(ch => /\p{L}/u.test(ch)) : transcript.split(/\s+/).filter(w => /\p{L}/u.test(w));
    const uniq = new Set(words.map(w => normalize(w, course.script))).size;
    const lower = normalize(transcript, course.script);
    const usedConn = (ex.connectors || []).filter(c => lower.includes(normalize(c, course.script)));
    const pauses = rec ? pauseStats(rec.envelope) : null;
    current.given = transcript || '(spoken)';
    if (rec) store.update(st => { st.log.push({ t: Date.now(), c: course.id, type: 'timed', skill: 'speaking', ok: 1, dur: rec.duration, mode: ex.type }); });
    const wpm = words.length && secs > 5 ? Math.round(words.length / (secs / 60)) : null;
    out.innerHTML = html`<div class="card flat" style="margin-top:10px">
      ${rec ? html`<div class="row"><span class="small faint">Your recording (${secs.toFixed(0)} s)</span><audio controls src="${rec.url}" style="max-width:100%"></audio></div>` : ''}
      ${transcript ? html`<div class="small faint" style="margin-top:6px">Transcript (recogniser):</div><div dir="${course.dir}">${transcript}</div>` : ''}
      <div class="grid g3" style="margin-top:8px">
        <div><strong>${secs.toFixed(0)} s</strong><div class="tiny faint">speaking time (target ${ex.seconds} s)</div></div>
        ${transcript ? html`<div><strong>${words.length}</strong> ${unspaced(course) ? 'characters' : 'words'}${wpm ? html` · <strong>${wpm}</strong>/min` : ''}<div class="tiny faint">${course.charTokens ? '' : `${Math.round((uniq / Math.max(1, words.length)) * 100)}% different words`}</div></div>` : ''}
        ${pauses ? html`<div><strong>${pauses.pauses}</strong> pauses<div class="tiny faint">longest ${(pauses.longest / 1000).toFixed(1)} s</div></div>` : ''}
      </div>
      ${ex.connectors?.length ? html`<p class="small" style="margin-top:6px">Connectors used: ${usedConn.length ? usedConn.map(c => html`<span class="tag verified">${c}</span> `) : 'none yet. Try one next time.'}</p>` : ''}
      <details class="small" style="margin-top:6px" open><summary>Rate yourself against the CEFR description</summary>
        <ul style="margin:6px 0 0;padding-left:18px">${(ex.rubric || TALK_RUBRIC[Math.max(2, Math.min(5, ex.level))] || []).map(x => html`<li>${x}</li>`)}</ul></details>
      ${aiReady(S().ai) ? html`<div class="row" style="margin-top:8px">${transcript ? html`<button class="btn" data-act="ai-feedback">${icon('spark', 16)} AI feedback on the transcript</button>` : ''}<button class="btn" data-act="ai-model">${icon('spark', 16)} Model talk (AI)</button></div><div id="ai-out"></div>` : ''}
    </div>`.toString();
    el.querySelector('#acts').innerHTML = html`<span class="muted small">Did you meet the description?</span>${selfButtons()}`.toString();
    delete btn.dataset.running; delete btn.dataset.stop; btn.innerHTML = `${icon('mic')} Try again`;
  }

  function selfRate(g, long = false) {
    submit({ verdict: g === 1 ? 'wrong' : g === 2 ? 'close' : 'correct', given: current.given || '(self-assessed)', self: g, noSkill: true, selfRated: true, long });
  }

  function accept() {
    const last = results[results.length - 1];
    if (!last || last.ok) return;
    last.ok = true; last.overridden = true;
    o.onOverride?.(last.ex, last);
    el.querySelector('#fb').innerHTML = html`<div class="feedback ok">${icon('check')}<div class="body"><strong>Accepted.</strong> Your answer was counted as correct. If the app’s answer list is missing a valid alternative, that’s a content gap worth reporting.</div></div>`;
  }

  function submit(r) {
    if (answered && !r.long) return;
    answered = true;
    const ms = performance.now() - itemStart;
    current.given = r.given ?? current.given;
    const ok = r.verdict === 'correct' || r.verdict === 'accent' || r.verdict === 'close';
    const res = { ex, ok, verdict: r.verdict, given: current.given, expected: r.expected || ex.answer?.[0], ms, hinted, self: r.self, noSkill: r.noSkill, category: r.category };
    if (!ex.follow) results.push(res);
    parts = null;
    o.onAnswer?.(ex, { verdict: r.verdict, hinted, ms, self: r.self, noSkill: r.noSkill || ex.retry, category: r.category, given: current.given });
    wrongStreak = ok ? 0 : wrongStreak + 1;
    last = { given: current.given, verdict: r.verdict, errors: r.errors, expected: r.expected };
    // From memory, out loud: a word that did not come goes to the back of the stack, twice at most.
    if (!ok && items && ex.stack && (ex.stack < 3)) items.push({ ...ex, stack: ex.stack + 1, retry: true });
    // Mistakes come back once at the end of the block (successive relearning), without re-scoring the card.
    if (!ok && items && o.requeue !== false && !ex.retry && !r.selfRated && ex.input !== 'long' && ex.input !== 'speak' && !isTest(ex)) {
      const again = { ...ex, retry: true, cardId: null, instruction: `Try again · ${ex.instruction || ''}` };
      if (again.choices) again.choices = shuffle(again.choices);
      if (again.tokens) again.tokens = shuffle(again.tokens);
      items.push(again);
    }
    const inp = el.querySelector('#ans'); if (inp) inp.readOnly = true;
    if (!r.selfRated || r.long) {
      const cls = r.verdict === 'correct' ? 'ok' : ok ? 'meh' : 'no';
      const head = r.verdict === 'correct' ? 'Correct' : r.verdict === 'accent' ? 'Nearly — accents' : r.verdict === 'close' ? 'Accepted with a small slip' : 'Not quite';
      const showExp = ex.input !== 'choice' || !ok;
      const expectedText = res.expected;
      const fb = el.querySelector('#fb');
      // Why it was wrong, from the course's own data and the learner's history (js/core/feedback.js).
      let more = { lines: [], grammar: null };
      if (r.verdict !== 'correct' && !ex.diag) { try { more = explainMistake(course, ex, { ...r, given: current.given, expected: expectedText }, S()); } catch (e) { console.warn(e); } }
      if (fb && !r.long) fb.innerHTML = html`<div class="feedback ${cls}">${icon(ok ? 'check' : 'x', 22)}<div class="body">
        <strong>${head}.</strong> ${r.note || ''}
        ${more.lines.length ? html`<ul class="small" style="margin:6px 0 0;padding-left:18px">${more.lines.map(l => html`<li>${l}</li>`)}</ul>` : ''}        ${r.diff && r.diff.some(d => d.kind !== 'ok') ? html`<div class="diff" dir="${course.dir}" lang="${course.bcp47}" aria-label="Your answer, word by word">${r.diff.map(d => html`<span class="dw dw-${d.kind}" title="${d.kind === 'missing' ? 'missing' : d.fix ? `→ ${d.fix}` : d.kind}">${d.t}</span> `)}</div>` : ''}
        ${showExp && expectedText && ex.mode !== 'open' ? html`<div class="exp">${ex.mode === 'gloss' ? expectedText : tappable(expectedText)}</div>` : ''}
        ${ex.reveal ? html`<div class="small muted">${ex.reveal}</div>` : ''}
        ${ex.explain ? html`<div class="small" style="margin-top:4px">${ex.explain}</div>` : ''}
        ${ex.item && ex.mode === 'gloss' && ex.item.tr ? html`<div class="small muted">${ex.item.tr}</div>` : ''}
        <div class="row" style="margin-top:8px">
          ${(ex.audioAfter || (ex.mode === 'target' && ex.answer?.[0])) && (tts || ex.audioUrl || ex.nativeUrl) ? html`<button class="btn sm" data-act="play-target">${icon('volume', 16)} Hear it</button>` : ''}
          ${!ok && !isTest(ex) && ['text', 'order', 'speak'].includes(ex.input) && current.given ? html`<button class="btn sm ghost" data-act="accept">My answer was right</button>` : ''}
          ${o.exam || ex.diag || ex.mode === 'open' ? '' : html`<button class="btn sm ghost" data-act="explain" aria-expanded="false">${icon('bulb', 16)} Explain</button>`}
        </div><div id="explain"></div></div></div>`;
    }
    el.querySelector('#acts').innerHTML = actionsHTML();
    setTimeout(() => el.querySelector('#next')?.focus({ preventScroll: true }), 30);
  }

  show();
  return { summary, stop: () => { try { recCtl?.stop(); } catch { /* */ } try { audioEl?.pause(); } catch { /* */ } ex = null; } };
}
