// Branching conversations (#/talk): the partner reacts to what the learner says. The learner always speaks first and reads
// later. Where the browser can't transcribe the language, the learner says the reply aloud and then tells the app which
// meaning they expressed, so the conversation branches in every language and on every phone.
import { html, icon, tl, shuffle } from '../lib/dom.js';
import { store, S, activeCourse } from '../app.js';
import { hasTTS, hasSR, speak, recognize, canRecord, startRecording } from '../core/speech.js';
import { addStudyTime, ensureCourse } from '../core/learner.js';
import { loadGenerated } from '../data/packs.js';
import { COURSES } from '../data/courses/registry.js';
import { talkOf, lessonAfter, markLessonDone } from '../core/lessons.js';
import { goalsOf, goalFirst, fitsGoal } from '../core/goals.js';
import { answerTo, dangerFor, helpNode, TALK_LEVELS, USES, turnsOf, pathsOf } from '../core/talk.js';

// listen without pausing, then retell aloud: the retelling is the exercise, so the transcript (where there is one) stays closed until after it
const clock = n => `${Math.floor(n / 60)}:${String(n % 60).padStart(2, '0')}`;
const listenCard = (v, course) => html`<div class="card stack" data-listen style="margin-top:12px"><h3>${v.title}</h3><div class="tiny faint">${v.level} · ${v.kind} · ${Math.max(1, Math.round(v.seconds / 60))} min</div>
  ${v.words?.length ? html`<div><strong class="small">Know these words first</strong><div class="small" style="display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:2px 14px;margin-top:4px">${v.words.map(([w, en]) => html`<div>${tl(w, course)} <span class="muted">${en}</span></div>`)}</div></div>` : ''}
  <video controls preload="none" playsinline style="width:100%;${v.audio ? 'height:54px' : 'max-height:320px'};border-radius:10px">${[...new Set([...(v.src || []), v.url])].map(u => html`<source src="${u}" ${/\.mov$/.test(u) ? 'type=video/quicktime' : /\.mp3$/.test(u) ? 'type=audio/mpeg' : ''}>`)}</video>
  <ol class="small"><li>Listen once without stopping. What is it about?</li><li>Listen again and say three things you understood, in ${course.name}.</li><li>Close it and retell it aloud for a minute, as if to a friend.</li><li>Copy one sentence you like: its speed, melody and pauses.</li></ol>
  ${v.script ? html`<details><summary>Check what you heard</summary><p class="tiny faint">Written by speech recognition, so a word here and there may be wrong. Tap a line to hear it again.</p><div class="stack" style="gap:2px;max-height:360px;overflow:auto">${v.script.map(([at, t]) => html`<button class="btn ghost sm" data-at="${at}" style="justify-content:flex-start;text-align:start;white-space:normal;height:auto"><span class="tiny faint">${clock(at)}</span> ${tl(t, course)}</button>`)}</div></details>` : ''}
  <div class="tiny faint"><a href="${v.page}" target="_blank" rel="noopener">${v.credit}, ${v.license}</a> · streamed from ${/archive\.org/.test(v.url) ? 'the Internet Archive' : 'Wikimedia Commons'}</div></div>`;

/** #/talk · #/talk/<course>/<unit lesson id> (a step of a unit) · #/talk/<course>/A2-3 (one conversation) */
export default async function talk(el, [courseId, which] = []) {
  const course = COURSES[courseId] || activeCourse(), data = course?.talk, speech = course ? (await loadGenerated('speech', course.catalogId || course.id))?.items || [] : [];
  const native = speech.length ? html`<h2 style="margin:26px 0 4px">Real people talking</h2><p class="muted small">Interviews, stories, talks and radio at full speed. Hard before B2, and worth hearing from the start.</p>${speech.map(v => listenCard(v, course))}` : '';
  el.addEventListener('click', e => { const b = e.target.closest('[data-at]'), v = b?.closest('[data-listen]').querySelector('video'); if (v) { v.currentTime = +b.dataset.at; v.play().catch(() => {}); } });
  if (!data) { el.innerHTML = html`<div class="page narrow"><h1>Reacting conversations</h1><div class="callout">${icon('info')}<div>${course ? `No reacting conversations have been written for ${course.name} yet.` : 'Add a language first.'} <a href="#/conversation">Open Conversation</a></div></div>${native}</div>`.toString(); return; }
  const weak = () => S().custom[`${course.id}:talkweak`] || [];
  const step = course ? talkOf(course, which) : null, goals = goalsOf(S().courses[course.id]);   // the unit step being done; it is ticked off at the end
  const home = () => {
    const done = new Set((S().conversations || []).filter(c => c.courseId === course.id && c.mode === 'branching').map(c => c.scenario));
    el.innerHTML = html`<div class="page"><div class="page-head"><div><h1>Reacting conversations</h1><p>Your partner’s next line depends on what you say. Speak first, look later. ${data.review}.</p></div></div>
      ${weak().length ? html`<div class="card" style="margin-bottom:18px"><h3>Say these again</h3><p class="muted small">${weak().length} replies you needed help with.</p><button class="btn primary" data-a="redo">${icon('mic')} Practise them</button></div>` : ''}
      ${TALK_LEVELS.filter(L => data.levels[L]).map(L => html`<h2 style="margin:22px 0 10px">${L}</h2>
        <button class="btn sm" data-ph="${L}">${icon('mic', 16)} ${data.levels[L].phrases.length} phrases that keep you talking</button>
        <div class="grid auto" style="margin-top:10px">${goalFirst(goals, data.levels[L].talks.map((t, i) => [t, i]), x => x[0]).map(([t, i]) => html`<button class="lang-card" style="--hue:${course.hue};text-align:left;cursor:pointer;font:inherit" data-t="${L}:${i}"><h3>${t.title}${done.has(t.title) ? ' ✓' : ''}${fitsGoal(goals, t) ? html` <span class="tag">Your goal</span>` : ''}</h3><div class="meta">${t.setting}</div><div class="meta">Goal: ${t.goal} · ${turnsOf(t)}+ turns, ${pathsOf(t)} ways through</div></button>`)}</div>`)}${native}</div>`.toString();
    el.onclick = e => {
      const b = e.target.closest('button'); if (!b) return;
      if (b.dataset.t) { const [L, i] = b.dataset.t.split(':'); run(data.levels[L].talks[+i], L); }
      if (b.dataset.ph) drill(shuffle(data.levels[b.dataset.ph].phrases), `Phrases · ${b.dataset.ph}`);
      if (b.dataset.a === 'redo') drill(weak(), 'Say these again', true);
    };
  };
  const line = x => html`${tl(x.t || x.say, course)}${x.tr ? html` <span class="muted small">${x.tr}</span>` : ''}`;

  // meaning → speak within a few seconds → hear and see it → honest rating
  const drill = (items, title, clearing = false) => {
    let i = 0, shown = false, timer = null; const miss = [];
    const draw = () => {
      clearInterval(timer);
      if (i >= items.length) {
        if (clearing) store.update(s => { s.custom[`${course.id}:talkweak`] = miss; });
        el.innerHTML = html`<div class="page narrow"><h1>${items.length - miss.length} of ${items.length} said in time</h1>${miss.length ? html`<div class="card stack" style="margin-top:14px">${miss.map(m => html`<div>${m.en} → ${line(m)}</div>`)}</div>` : ''}<div class="row" style="margin-top:16px">${miss.length ? html`<button class="btn primary" data-a="again">Practise those ${miss.length}</button>` : ''}<button class="btn" data-a="home">All conversations</button></div></div>`.toString();
        el.onclick = e => { const a = e.target.closest('[data-a]')?.dataset.a; if (a === 'again') drill(miss, title, clearing); if (a === 'home') home(); };
        return;
      }
      const p = items[i];
      el.innerHTML = html`<div class="page narrow"><div class="row between"><button class="btn ghost sm" data-a="home">${icon('back', 16)} Conversations</button><span class="tiny faint">${i + 1} / ${items.length}</span></div>
        <h1 style="margin:10px 0 4px">${title}</h1><div class="card" style="margin-top:14px"><div class="tiny faint">${USES[p.use] || 'Say it aloud'}</div><p style="font-size:1.35rem;margin:8px 0">${p.en}</p>
        ${shown ? html`<p style="font-size:1.35rem">${line(p)}</p><div class="row"><button class="btn sm" data-a="say">${icon('volume', 16)} Hear it</button><span class="spacer"></span><button class="btn" data-a="no">Not in time</button><button class="btn primary" data-a="yes">I said it</button></div>` : html`<div class="row"><span id="clock" class="muted">6</span><span class="spacer"></span><button class="btn primary" data-a="show">Show it</button></div>`}</div></div>`.toString();
      if (shown) { if (hasTTS(course)) speak(p.t, course); } else { let n = 6; timer = setInterval(() => { const c = el.querySelector('#clock'); if (!c) return clearInterval(timer); n--; c.textContent = n; if (n <= 0) { shown = true; draw(); } }, 1000); }
      el.onclick = e => {
        const a = e.target.closest('[data-a]')?.dataset.a; if (!a) return;
        if (a === 'home') { clearInterval(timer); return home(); }
        if (a === 'say') return speak(p.t, course);
        if (a === 'show') shown = true; else { if (a === 'no') miss.push(p); i++; shown = false; }
        draw();
      };
    };
    draw();
  };

  const run = (t, L) => {
    const log = [], t0 = Date.now(), easy = L === 'A1', sr = hasSR(course);
    let id = t.start, phase = 'speak', note = '', heard = '', tries = 0, helped = false, rec = null, url = null, busy = false;
    const danger = dangerFor(data.danger, t), node = () => (id === '!' ? helpNode(data.danger) : t.nodes[id]);
    const draw = (say = false) => {
      const n = node(), end = !n.replies?.length;
      el.innerHTML = html`<div class="page narrow"><div class="row between"><button class="btn ghost sm" data-a="home">${icon('back', 16)} Conversations</button><span class="tiny faint">${L}</span></div>
        <h1 style="margin:10px 0 4px">${t.title}</h1><p class="muted small">${t.setting} Goal: ${t.goal}</p>
        <div class="chat card" style="margin-top:14px;min-height:200px" id="chat">${log.map(x => html`<div class="msg bot">${tl(x.say, course)}</div><div class="msg me" dir="auto">${x.heard || x.meaning}</div>`)}
          <div class="msg bot">${easy || phase !== 'speak' || end || !hasTTS(course) ? line(n) : html`<details><summary>Listen first. Show the words</summary>${line(n)}</details>`} ${hasTTS(course) ? html`<button class="btn ghost icon sm" data-a="say" aria-label="Play">${icon('volume', 16)}</button>` : ''}<details class="gl"><summary>translation</summary>${n.en}</details></div></div>
        ${end ? html`<div class="row" style="margin-top:14px"><span class="spacer"></span><button class="btn primary" data-a="finish">Look back at it</button></div>` : html`<div class="card" style="margin-top:12px"><strong>Your turn:</strong> ${n.task}
          ${note ? html`<p class="small muted" role="status" style="margin-top:6px">${note}</p>` : ''}
          ${phase === 'speak' ? html`<div class="row" style="margin-top:10px"><button class="btn primary lg" data-a="talk" ${busy ? 'disabled' : ''}>${icon('mic')} ${rec ? 'Stop' : busy ? 'Listening…' : 'Speak'}</button><button class="btn ghost" data-a="spoken">${sr ? 'It can’t hear me' : 'I said it'}</button><span class="spacer"></span><button class="btn ghost sm" data-a="help">${icon('bulb', 16)} Help</button></div>`
          : html`${url ? html`<audio controls src="${url}" style="max-width:100%;margin-top:8px"></audio>` : ''}<p class="small muted" style="margin-top:8px">What did you tell them?</p><div class="stack">${n.replies.map((r, i) => html`<button class="opt" data-r="${i}">${r.en}${helped ? html`<span>${line(r)}</span>` : ''}</button>`)}<button class="opt" data-r="x">Something else</button></div>`}</div>`}</div>`.toString();
      if (say && hasTTS(course)) setTimeout(() => speak(n.say, course, { rate: easy ? 0.85 : 1 }), 200);
    };
    const go = (r, words) => {
      const n = node();
      log.push({ say: n.say, task: n.task, heard: words, meaning: r ? r.en : '(something else)', model: r || n.replies[0], helped: helped || !r, url });
      id = r ? r.to : n.other; phase = 'speak'; note = ''; tries = 0; helped = false; url = null; draw(true);
    };
    const finish = () => {
      const after = step?.talk === t ? lessonAfter(course, which) : null;
      const bad = log.filter(x => x.helped).map(x => ({ t: x.model.t, en: x.model.en, ...(x.model.tr ? { tr: x.model.tr } : {}) }));
      store.update(s => {
        ensureCourse(s, course.id); addStudyTime(s, course.id, (Date.now() - t0) / 60000);
        s.conversations.push({ t: Date.now(), courseId: course.id, scenario: t.title, mode: 'branching', turns: log.length, comm: log.length - bad.length });
        if (step?.talk === t) markLessonDone(s, course.id, which, log.length ? (log.length - bad.length) / log.length : 1);
        const k = `${course.id}:talkweak`, all = [...(s.custom[k] || []), ...bad]; s.custom[k] = all.filter((x, i) => all.findIndex(y => y.t === x.t) === i).slice(-60);
      });
      el.innerHTML = html`<div class="page narrow"><div class="eyebrow">Conversation report</div><h1 style="margin:6px 0 14px">${log.length - bad.length} of ${log.length} turns on your own</h1>
        <p class="muted small">This shows whether you got your meaning across, not how good your grammar or accent was. Compare what you said with one natural way to say it.</p>
        <div class="card stack" style="margin-top:14px">${log.map(x => html`<div><div class="small faint">${x.task}</div>${x.heard ? html`<div dir="auto">You: ${x.heard}</div>` : ''}${x.url ? html`<audio controls src="${x.url}" style="max-width:100%"></audio>` : ''}<div>${x.helped ? '• ' : '✓ '}${line(x.model)} <span class="muted small">${x.model.en}</span> ${hasTTS(course) ? html`<button class="btn ghost icon sm" data-say="${x.model.t}" aria-label="Play">${icon('volume', 16)}</button>` : ''}</div></div>`)}</div>
        <div class="row" style="margin-top:16px"><button class="btn" data-a="home">All conversations</button><span class="spacer"></span>${after ? html`<a class="btn primary" href="#/lesson/${course.id}/U${after.id}">Next: ${after.title}</a>` : ''}${bad.length ? html`<button class="btn" data-a="redo">Say the ${bad.length} again</button>` : ''}<button class="btn primary" data-a="again">Answer differently</button></div></div>`.toString();
      el.onclick = e => { const b = e.target.closest('[data-a],[data-say]'); if (!b) return; if (b.dataset.say) speak(b.dataset.say, course); if (b.dataset.a === 'home') home(); if (b.dataset.a === 'again') run(t, L); if (b.dataset.a === 'redo') drill(bad, 'Say these again'); };
    };
    el.onclick = async e => {
      const b = e.target.closest('[data-a],[data-r]'); if (!b) return;
      const n = node(), a = b.dataset.a, at = id;
      if (b.dataset.r) return go(b.dataset.r === 'x' ? null : n.replies[+b.dataset.r], heard);
      if (a === 'home') { try { await rec?.stop(); } catch { /* none */ } return home(); }
      if (a === 'say') return speak(n.say, course, { rate: easy ? 0.85 : 1 });
      if (a === 'finish') return finish();
      if (a === 'help') { helped = true; heard = ''; phase = 'choose'; note = 'Read one aloud, then choose it.'; return draw(); }
      if (a === 'spoken') { heard = ''; phase = 'choose'; return draw(); }
      if (a !== 'talk') return;
      if (sr) {
        busy = true; draw();
        let r = null; try { r = await recognize(course, { timeout: 12000 }); } catch (err) { note = err.message; }
        busy = false; if (!el.querySelector('#chat') || id !== at) return;
        if (r) { heard = r.transcript; const m = answerTo(n, heard, course, danger); if (m) return go(m.reply, heard); tries++; note = `I heard “${heard}”.`; if (tries > 1) phase = 'choose'; else note += ' Your partner didn’t follow. Say it another way.'; }
        return draw();
      }
      if (rec) { const r = await rec.stop(); rec = null; url = r.url; heard = ''; phase = 'choose'; return draw(); }
      if (!canRecord()) { phase = 'choose'; return draw(); }
      try { rec = await startRecording(); } catch (err) { note = err.message; phase = 'choose'; }
      draw();
    };
    draw(true);
  };
  const one = /^([ABC][12])-(\d+)$/.exec(which || ''), direct = one && data.levels[one[1]]?.talks[one[2]];
  if (step) run(step.talk, step.level); else if (direct) run(direct, one[1]); else home();
}
