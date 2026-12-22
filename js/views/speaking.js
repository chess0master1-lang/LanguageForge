// Speaking Studio (#/speaking/<course>): talking at length, in every living-language course, with or without a
// recogniser or AI. Engine: js/core/speaking.js (material), js/core/voice.js (melody and rhythm measurements).
import { html, raw, icon, tl, shuffle } from '../lib/dom.js';
import { store, S, activeCourse } from '../app.js';
import { COURSES } from '../data/courses/registry.js';
import { addStudyTime, ensureCourse } from '../core/learner.js';
import { hasTTS, speak, canRecord, startRecording, pauseStats } from '../core/speech.js';
import { audioUrlOf } from '../core/exercises.js';
import { SPEAK_LEVELS, ANSWER_SECONDS, ANSWER_DEMAND, interview, questionBank, fluencyTask, liveDialogues, dialogueTurns, partnerSession, comparable, spokenSeconds } from '../core/speaking.js';
import { decode, analyse, measured, observations, melodySVG } from '../core/voice.js';
import { loadGenerated } from '../data/packs.js';

const WEEK = 7 * 864e5;
const mmss = s => `${Math.floor(s / 60)}:${String(Math.max(0, Math.round(s % 60))).padStart(2, '0')}`;

export default function speaking(el, [courseId]) {
  const course = COURSES[courseId] || activeCourse();
  if (!course) { el.innerHTML = html`<div class="page narrow"><div class="card empty"><p>Add a language first.</p><a class="btn primary" href="#/library">Open the Language Library</a></div></div>`; return; }
  if (course.framework === 'textual') { el.innerHTML = html`<div class="page narrow"><div class="card empty"><p>${course.name} is taught for reading, so it has no conversation practice.</p><a class="btn primary" href="#/course/${course.id}">Course map</a></div></div>`; return; }
  const est = Math.round(S().courses[course.id]?.skills?.speaking?.est || 1);
  let level = SPEAK_LEVELS[Math.max(0, Math.min(4, est - 1))];
  let ctl = null, timer = null, audio = null, dead = false, run = 0;   // run: the activity on screen; late callbacks of an older one are ignored
  let stored = null;   // measured melodies of streamed recordings
  const tts = hasTTS(course), mic = canRecord();

  const hush = () => { try { audio?.pause(); } catch { /* none */ } try { speechSynthesis.cancel(); } catch { /* none */ } };
  const reset = () => { run++; clearInterval(timer); timer = null; const c = ctl; ctl = null; c?.stop().catch(() => {}); hush(); el.onclick = null; el.onchange = null; };
  const say = (t, url) => { hush(); if (!url) return speak(t, course); audio = new Audio(url); return audio.play().catch(() => speak(t, course)); };
  const back = html`<button class="btn ghost sm" data-a="home">${icon('back', 16)} Speaking Studio</button>`;
  const noMic = html`<div class="callout warn" style="margin-top:12px">${icon('info')}<div>The microphone is not available, so nothing is recorded or timed. Say your answer aloud anyway.</div></div>`;
  const on = fn => { el.onclick = e => { const b = e.target.closest('[data-a]'); if (!b) return; if (b.dataset.a === 'home') return home(); fn(b.dataset.a, b); }; };

  /** Record for up to `secs`; resolves with the recording (null without a microphone). tick(secondsLeft) runs every quarter second. */
  async function talk(secs, tick) {
    const my = run;
    let c = null;
    if (mic) try { c = await startRecording(); } catch { c = null; }
    if (my !== run || dead) { c?.stop().catch(() => {}); return undefined; }
    ctl = c;
    const t0 = performance.now();
    await new Promise(res => { talk.stop = res; timer = setInterval(() => { const left = secs - (performance.now() - t0) / 1000; tick?.(left); if (left <= 0) res(); }, 250); });
    clearInterval(timer); timer = null;
    if (my !== run || dead) return undefined;
    ctl = null;
    const r = c ? await c.stop() : null;
    if (my !== run || dead) return undefined;
    return r;
  }
  const keep = (mode, r, extra = {}) => { if (r) store.update(s => { ensureCourse(s, course.id); addStudyTime(s, course.id, r.duration / 60); s.log.push({ t: Date.now(), c: course.id, type: 'timed', skill: 'speaking', ok: 1, dur: r.duration, mode, ...extra }); }); };

  function home() {
    reset();
    const secs = spokenSeconds(S().log, course.id, Date.now() - WEEK);
    const nQ = questionBank(course)[level].length, nD = liveDialogues(course, level).length, nC = comparable(course, stored).length;
    const card = (a, ic, title, text, off) => html`<button class="opt" data-a="${a}" ${off ? 'disabled' : ''}><strong>${icon(ic, 18)} ${title}</strong><span>${off || text}</span></button>`;
    el.innerHTML = html`<div class="page">
      <div class="page-head"><div><h1>Speaking Studio</h1><p>${course.name}: understand, answer and keep talking, without a script.</p></div></div>
      <div class="card row" style="margin-bottom:18px"><div class="field"><label>Level</label><div class="seg">${SPEAK_LEVELS.map(L => html`<button data-a="level" data-l="${L}" aria-pressed="${L === level}">${L}</button>`)}</div></div>
        <span class="spacer"></span><div class="stat"><div class="v">${mmss(secs)}</div><div class="k">spoken aloud in the last 7 days</div></div></div>
      <div class="grid auto">
        ${card('interview', 'chat', 'Interview', `Six questions, heard before you see them. ${nQ ? `${nQ} real questions at ${level}.` : 'Uses prompts in English where the course has too few questions.'}`)}
        ${card('live', 'practice', 'Live dialogue', 'Hear your partner, answer against the clock, then compare. Play both parts.', nD ? '' : `No dialogues are written for ${course.name} yet.`)}
        ${card('fluency', 'flame', 'Say it three times', 'One talk, three rounds, less time in each.')}
        ${card('melody', 'mic', 'Match the melody', 'See your pitch, pace and pauses beside a native recording.', !nC ? `No ${course.name} recordings can be compared yet.` : !mic ? 'Needs a microphone.' : '')}
        ${card('partner', 'globe', 'Talk with a person', 'A ready 30-minute plan for a tutor, friend or exchange partner.')}
        <a class="opt" href="#/talk"><strong>${icon('chat', 18)} Conversations that react</strong><span>${course.talk ? 'Your partner answers what you really said. 25 situations, A1 to C1.' : 'Hear real people talking, where recordings exist.'}</span></a>
        <a class="opt" href="#/oral/${course.id}/${level}"><strong>${icon('mic', 18)} Oral examination</strong><span>Unseen situations, rated by someone who speaks ${course.name}.</span></a>
        <a class="opt" href="#/conversation"><strong>${icon('spark', 18)} Open conversation</strong><span>Role-plays, or talk hands-free with the optional AI partner.</span></a>
      </div>
      <p class="tiny faint" style="margin-top:16px">Recordings stay on this device and are not saved. Nothing here is scored by a machine: the free sound recogniser we tested marked native speakers wrong too often to use.</p></div>`;
    on((a, b) => { if (a === 'level') { level = b.dataset.l; home(); } else ({ interview: ask, live, fluency, melody, partner })[a]?.(); });
  }

  // ---------- Interview: hear a question, answer at once, hear yourself back ----------
  function ask() {
    reset();
    const done = Object.fromEntries((S().log || []).filter(x => x.c === course.id && x.q).map(x => [x.q, 1]));
    const qs = interview(course, level, { done, needAudio: !tts });
    const secs = ANSWER_SECONDS[level], got = [];
    let i = 0, state = 'ready', shown = false, r = null;
    const heard = q => !q.cue && (q.url || tts);
    const draw = () => {
      const q = qs[i];
      if (!q) return end();
      const open = shown || !heard(q);
      el.innerHTML = html`<div class="page narrow">${back}<h1 style="margin:10px 0 6px">Interview</h1><p class="muted">Question ${i + 1} of ${qs.length} · ${ANSWER_DEMAND[level]}</p>
        <div class="ex" style="margin-top:14px"><div class="ex-prompt" style="min-height:2.4em">${open ? (q.cue ? q.en : tl(q.t, course)) : 'Listen to the question.'}</div>
          ${open && !q.cue ? html`<div class="ex-sub">${q.tr ? `${q.tr} · ` : ''}${state === 'done' || !heard(q) ? q.en : html`<details><summary>Translation</summary>${q.en}</details>`}</div>` : ''}
          <div class="row" style="margin-top:14px">
            ${heard(q) ? html`<button class="btn" data-a="play">${icon('volume')} ${state === 'ready' ? 'Play' : 'Play again'}</button>` : ''}
            ${!open ? html`<button class="btn ghost" data-a="show">Show the text</button>` : ''}
            <span class="spacer"></span>
            ${state === 'talking' ? html`<span id="clock" class="stat"><span class="v">${secs}</span></span><button class="btn primary lg" data-a="stop">${icon('stop')} Stop</button>` : html`<button class="btn ${state === 'done' ? '' : 'primary lg'}" data-a="answer">${icon('mic')} ${state === 'done' ? 'Answer again' : 'Answer'}</button>`}
          </div>
          ${state === 'done' ? html`<div class="card flat" style="margin-top:12px">${r ? html`<audio controls src="${r.url}" style="max-width:100%"></audio><p class="small">You spoke for ${r.duration.toFixed(0)} of ${secs} seconds.</p>` : ''}<p class="small">Listen back. What did you want to say but couldn’t? Look that up, then answer again.</p></div>` : ''}
          ${q.credit ? html`<p class="tiny faint">Native audio: ${q.credit}</p>` : ''}
          <div class="ex-actions"><span class="spacer"></span><button class="btn ${state === 'done' ? 'primary' : 'ghost'}" data-a="next">${state === 'done' ? 'Next' : 'Skip'} ${icon('arrow')}</button></div></div>${mic ? '' : noMic}</div>`;
    };
    const go = async () => {
      hush(); state = 'talking'; draw();
      const q = qs[i], x = await talk(secs, left => { const c = el.querySelector('#clock .v'); if (c) c.textContent = Math.max(0, Math.ceil(left)); });
      if (x === undefined) return;
      r = x; keep('interview', r, q.t ? { q: q.t } : {}); got.push(r?.duration || 0);
      state = 'done'; shown = true; draw();
    };
    const end = () => {
      el.innerHTML = html`<div class="page narrow">${back}<div class="card pad-lg" style="margin-top:12px"><h2>Interview finished</h2><p>${got.length ? `You gave ${got.length} answer${got.length === 1 ? '' : 's'}${mic ? ` and spoke for ${mmss(got.reduce((a, b) => a + b, 0))}` : ''}.` : 'You skipped every question.'}</p>
        <div class="row" style="margin-top:14px"><button class="btn primary" data-a="more">Six more questions</button></div></div></div>`;
    };
    on(a => {
      if (a === 'play') say(qs[i].t, qs[i].url);
      if (a === 'show') { shown = true; draw(); }
      if (a === 'answer') go();
      if (a === 'stop') talk.stop?.();
      if (a === 'next') { run++; clearInterval(timer); ctl?.stop().catch(() => {}); ctl = null; hush(); i++; state = 'ready'; shown = false; r = null; draw(); if (qs[i] && heard(qs[i])) say(qs[i].t, qs[i].url); }
      if (a === 'more') ask();
    });
    draw();
    if (qs[0] && heard(qs[0])) say(qs[0].t, qs[0].url);
  }

  // ---------- Live dialogue: partner lines heard, your lines from meaning only ----------
  function live(d = null, role = 1) {
    reset();
    d = d || shuffle(liveDialogues(course, level).slice(0, 5))[0];
    const { me, turns } = dialogueTurns(d, role);
    let i = 0, state = 'cue', r = null;
    const secs = t => Math.max(6, Math.min(20, 4 + t.t.length / 8));
    const draw = () => {
      const t = turns[i];
      el.innerHTML = html`<div class="page narrow">${back}<h1 style="margin:10px 0 6px">${d.title}</h1><p class="muted">${d.level || ''} · You are ${me}. Get the meaning across in your own words.</p>
        <div class="chat card" style="margin-top:14px;min-height:220px">${turns.slice(0, i).map(x => html`<div class="msg ${x.mine ? 'me' : 'bot'}">${tl(x.t, course)}<span class="gl">${x.en}</span></div>`)}
          ${t && !t.mine ? html`<div class="msg bot">${state === 'shown' || !tts ? html`${tl(t.t, course)}<span class="gl">${t.en}</span>` : `${t.sp} is speaking. Listen.`}</div>` : ''}
          ${t?.mine && state === 'model' ? html`<div class="msg me">${tl(t.t, course)}<span class="gl">${t.en}</span></div>` : ''}</div>
        <div class="card" style="margin-top:12px">${!t ? html`<h3>Dialogue finished</h3><div class="row" style="margin-top:10px"><button class="btn primary" data-a="swap">Play the other part</button><button class="btn" data-a="other">Another dialogue</button></div>`
          : !t.mine ? html`<div class="row">${tts ? html`<button class="btn" data-a="play">${icon('volume')} Play again</button>${state === 'shown' ? '' : html`<button class="btn ghost" data-a="show">Show the text</button>`}` : ''}<span class="spacer"></span><button class="btn primary" data-a="next">${turns[i + 1]?.mine ? 'I’m ready to reply' : 'Continue'} ${icon('arrow')}</button></div>`
          : html`<p><strong>Say:</strong> ${t.en}</p>${state === 'model' && r ? html`<audio controls src="${r.url}" style="max-width:100%;margin-top:8px"></audio>` : ''}
            <div class="row" style="margin-top:10px">${state === 'talking' ? html`<span id="clock" class="stat"><span class="v">${Math.ceil(secs(t))}</span></span><span class="spacer"></span><button class="btn primary" data-a="stop">${icon('stop')} Done</button>`
              : state === 'model' ? html`${tts ? html`<button class="btn" data-a="play">${icon('volume')} Hear one way to say it</button>` : ''}<span class="spacer"></span><button class="btn primary" data-a="next">Continue ${icon('arrow')}</button>`
              : html`<button class="btn ghost" data-a="give">Show me</button><span class="spacer"></span><button class="btn primary" data-a="reply">${icon('mic')} Reply</button>`}</div>`}</div>${mic ? '' : noMic}</div>`;
    };
    const step = () => { const t = turns[i]; state = 'cue'; r = null; draw(); if (t && !t.mine && tts) say(t.t); };
    on(async a => {
      const t = turns[i];
      if (a === 'play') say(t.t);
      if (a === 'show') { state = 'shown'; draw(); }
      if (a === 'give') { state = 'model'; draw(); }
      if (a === 'next') { hush(); i++; step(); }
      if (a === 'stop') talk.stop?.();
      if (a === 'reply') { hush(); state = 'talking'; draw(); const x = await talk(secs(t), left => { const c = el.querySelector('#clock .v'); if (c) c.textContent = Math.max(0, Math.ceil(left)); }); if (x === undefined) return; r = x; keep('dialogue', r); state = 'model'; draw(); }
      if (a === 'swap') live(d, role + 1);
      if (a === 'other') live();
    });
    step();
  }

  // ---------- One talk, three rounds, less time each round ----------
  function fluency() {
    reset();
    const t = fluencyTask(level), rounds = [];
    let state = 'ready';
    const draw = () => {
      const n = rounds.length, secs = t.rounds[n];
      el.innerHTML = html`<div class="page narrow">${back}<h1 style="margin:10px 0 6px">Say it three times</h1><p class="muted">Give the same talk each time. Keep the content and lose the hesitation.</p>
        <div class="ex" style="margin-top:14px"><div class="ex-prompt" style="font-size:1.4rem">${t.prompt}</div><div class="ex-sub">Plan: ${t.plan.join(' → ')}</div>
          ${rounds.length ? html`<div class="table-wrap" style="margin-top:12px"><table class="t"><thead><tr><th>Round</th><th>Time allowed</th><th>You spoke</th><th>Pauses per minute</th><th>Recording</th></tr></thead><tbody>${rounds.map((r, i) => html`<tr><td>${i + 1}</td><td>${t.rounds[i]} s</td><td>${r ? `${r.duration.toFixed(0)} s` : 'not recorded'}</td><td>${r ? (pauseStats(r.envelope).pauses / Math.max(r.duration, 5) * 60).toFixed(0) : 'not recorded'}</td><td>${r ? html`<audio controls src="${r.url}" style="max-width:180px"></audio>` : ''}</td></tr>`)}</tbody></table></div>` : ''}
          ${n < 3 ? html`<div class="row" style="margin-top:14px"><strong>Round ${n + 1} of 3</strong><span class="spacer"></span>${state === 'talking' ? html`<span id="clock" class="stat"><span class="v">${secs}</span></span><button class="btn primary lg" data-a="stop">${icon('stop')} Stop</button>` : html`<button class="btn primary lg" data-a="go">${icon('mic')} Start (${secs} s)</button>`}</div>`
            : html`<details class="small" style="margin-top:12px" open><summary>Check your last round</summary><ul style="margin:6px 0 0;padding-left:18px">${t.rubric.map(x => html`<li>${x}</li>`)}</ul></details><div class="row" style="margin-top:14px"><span class="spacer"></span><button class="btn primary" data-a="again">New topic</button></div>`}</div>${mic ? '' : noMic}</div>`;
    };
    on(async a => {
      if (a === 'stop') talk.stop?.();
      if (a === 'again') fluency();
      if (a === 'go') { state = 'talking'; draw(); const r = await talk(t.rounds[rounds.length], left => { const c = el.querySelector('#clock .v'); if (c) c.textContent = Math.max(0, Math.ceil(left)); }); if (r === undefined) return; keep('fluency', r); rounds.push(r); state = 'ready'; draw(); }
    });
    draw();
  }

  // ---------- Melody and rhythm beside a native recording ----------
  function melody() {
    reset();
    const at = SPEAK_LEVELS.indexOf(level), all = shuffle(comparable(course, stored));
    const list = all.sort((a, b) => Math.abs(SPEAK_LEVELS.indexOf(a.lvl) - at) - Math.abs(SPEAK_LEVELS.indexOf(b.lvl) - at)).slice(0, 10);
    let i = 0, model = null, me = null, rec = null, state = 'ready', msg = '';
    const draw = () => {
      const v = list[i];
      el.innerHTML = html`<div class="page narrow">${back}<h1 style="margin:10px 0 6px">Match the melody</h1><p class="muted">Listen twice, then say it with the same rises, falls and pace. Sentence ${i + 1} of ${list.length}.</p>
        <div class="ex" style="margin-top:14px"><div class="ex-prompt">${tl(v.t, course)}</div><div class="ex-sub">${v.tr ? `${v.tr} · ` : ''}${v.en?.[0] || ''}</div>
          <div class="row" style="margin-top:14px"><button class="btn" data-a="play">${icon('volume')} Native recording</button><span class="spacer"></span>${state === 'talking' ? html`<button class="btn primary lg" data-a="stop">${icon('stop')} Stop</button>` : html`<button class="btn primary lg" data-a="rec">${icon('mic')} ${me ? 'Try again' : 'Record'}</button>`}</div>
          ${model ? html`<div class="card flat" style="margin-top:12px">${raw(melodySVG(model, me))}<p class="tiny faint"><span style="color:var(--ink-3)">●</span> native recording${me ? html` · <span style="color:var(--accent)">●</span> you` : ''}. Both are drawn to the same width, each around the speaker’s own middle pitch.</p>
            ${me ? html`<ul class="small" style="margin:6px 0 0;padding-left:18px">${observations(me, model).map(x => html`<li>${x}</li>`)}</ul>` : ''}${rec ? html`<audio controls src="${rec.url}" style="max-width:100%;margin-top:8px"></audio>` : ''}</div>` : ''}
          ${msg ? html`<div class="callout warn" style="margin-top:12px">${icon('info')}<div>${msg}</div></div>` : ''}
          <p class="tiny faint">Native audio: ${v.audio[1]} · ${v.audio[2]}${v.audio[3] ? ` · ${v.audio[3]}` : ''}. This shows melody and timing, not whether each sound was right.</p>
          <div class="ex-actions"><span class="spacer"></span><button class="btn" data-a="next">Next ${icon('arrow')}</button></div></div></div>`;
    };
    const load = async () => { model = me = rec = null; msg = ''; state = 'ready'; draw(); const my = run, v = list[i]; let m = null; try { m = measured(stored?.m?.[v.audio[0]]) || analyse(await decode(audioUrlOf(v))); } catch { m = null; } if (my !== run || dead || list[i] !== v) return; model = m; if (!m) msg = 'This recording could not be analysed. You can still listen and imitate it.'; if (state === 'ready') draw(); };
    on(async a => {
      if (a === 'play') say(list[i].t, audioUrlOf(list[i]));
      if (a === 'stop') talk.stop?.();
      if (a === 'next') { run++; clearInterval(timer); ctl?.stop().catch(() => {}); ctl = null; hush(); i = (i + 1) % list.length; load(); }
      if (a === 'rec') {
        hush(); state = 'talking'; msg = ''; draw();
        const my = run, r = await talk(Math.max(8, (model?.seconds || 8) * 2.5));
        if (r === undefined) return;
        state = 'ready'; rec = r; me = null;
        if (!r) msg = 'The microphone is not available.';
        else { keep('melody', r); let x = null; try { x = analyse(await decode(r.blob)); } catch { x = null; } if (my !== run || dead) return; me = x; if (!x) msg = 'Too little voice was recorded. Move closer to the microphone and try again.'; }
        draw();
      }
    });
    load();
  }

  // ---------- A plan for a session with a real person ----------
  function partner() {
    reset();
    const p = partnerSession(course, level);
    el.innerHTML = html`<div class="page narrow">${back}<h1 style="margin:10px 0 6px">Talk with a person</h1><p class="muted">Share this page with your partner, or keep it open during the call. Speak only ${course.name} until the last five minutes.</p>
      <div class="card stack" style="margin-top:14px">
        <div><h3>1. Questions (10 minutes)</h3>${p.questions.length ? html`<p class="small muted">Take turns asking. Ask “why?” after every answer.</p><ol>${p.questions.map(q => html`<li style="margin:6px 0">${tl(q.t, course)}<div class="small muted">${q.en}</div></li>`)}</ol>` : html`<p class="small">Ask each other about family, work, food, home and plans. Ask “why?” after every answer.</p>`}</div>
        <div><h3>2. Your talk (5 minutes)</h3><p>${p.talk.prompt}</p><p class="small muted">${p.talk.plan.join(' → ')}. Your partner notes mistakes without interrupting, then asks three questions.</p></div>
        <div><h3>3. Discussion (10 minutes)</h3><p>${p.discuss.prompt}</p><p class="small muted">Both give a view. Each of you must disagree at least once.</p></div>
        <div><h3>4. Feedback (5 minutes)</h3><p class="small">Your partner tells you: three things you said well, three sentences to say differently, and one sound to work on. Repeat the three sentences aloud.</p></div></div>
      <div class="row" style="margin-top:14px"><button class="btn" data-a="new">New plan</button></div>
      <p class="tiny faint" style="margin-top:12px">Where to find a partner: libraries, community centres and universities often run free conversation groups. When meeting someone online, keep your address and other personal details private.</p></div>`;
    on(a => { if (a === 'new') partner(); });
  }

  home();
  const opened = run;
  loadGenerated('melody', course.catalogId || course.id).then(m => { stored = m; if (m && run === opened && !dead) home(); }).catch(() => {});
  return () => { dead = true; reset(); };
}
