import { html, raw, icon, tl } from '../lib/dom.js';
import { store, S, activeCourse, md } from '../app.js';
import { levelLabel } from '../data/courses/registry.js';
import { normalize, translitFold, isLatin } from '../core/grading.js';
import { hasTTS, hasSR, speak, recognize } from '../core/speech.js';
import { overall, addStudyTime, ensureCourse } from '../core/learner.js';
import { askAI, aiReady, systemPrompt, learnerBrief } from '../core/tutor.js';
import { replyParts, noteFix, fixesOf, saveTalk, talksOf, forModel, forget } from '../core/memory.js';
import { goalsOf, goalFirst, fitsGoal } from '../core/goals.js';
import { partnersFor } from '../core/localai.js';

const CUE = '(Start the conversation in character.)';
const CORR = [['every', 'Correct every mistake'], ['significant', 'Correct significant mistakes'], ['after', 'Corrections after the conversation'], ['immersion', 'Full immersion (no interruptions)']];
const AI_SCENARIOS = ['Introducing myself', 'Ordering food', 'Meeting new people', 'Talking with friends', 'Making a telephone call', 'Asking for directions', 'Shopping', 'Travelling', 'Discussing politics and history', 'An academic discussion', 'A job interview', 'A friendly debate', 'Telling a story', 'Discussing personal interests', 'Talking with family members', 'A professional meeting'];

export function matchGroups(input, groups, course) {
  const n = normalize(input, course.script), f = translitFold(input);
  return groups.map(g => g.some(k => { const kn = normalize(k, course.script); return (kn && n.includes(kn)) || (isLatin(k) && translitFold(k) && f.includes(translitFold(k))); }));
}

const LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1'];
const levelKey = course => `${course.id}:talklevel`;
/** The level to talk at: the learner's choice, else what their speaking shows, else their overall estimate. */
export function talkLevel(state, course) {
  const own = state.custom[levelKey(course)]; if (own) return own;
  const sk = state.courses[course.id]?.skills || {}, est = sk.speaking?.n >= 5 ? sk.speaking.est : overall(sk, course.framework).est;
  return levelLabel(course, est || 1);
}

let leaveChat = null;   // keeps the open conversation when the page is left
export default function conversation(el) {
  const course = activeCourse();
  if (!course) { el.innerHTML = html`<div class="page narrow"><div class="card empty"><p>Add a language first.</p><a class="btn primary" href="#/library">Open the Language Library</a></div></div>`; return; }
  const s = S();
  const ai = aiReady(s.ai), good = partnersFor(course.id);
  let corr = s.profile.correction || 'significant';
  const custom = s.custom[`${course.id}:scenarios`] || [];
  const goals = goalsOf(s.courses[course.id]);
  const draw = () => {
    const talks = talksOf(S(), course.id), fixes = fixesOf(S(), course.id), own = S().custom[levelKey(course)];
    el.innerHTML = html`<div class="page">
      <div class="page-head"><div><h1>Conversation</h1><p>Practise real exchanges by text or voice. Guided scenarios use verified model answers; open conversation uses the optional AI partner.</p></div></div>
      <div class="card" style="margin-bottom:18px"><div class="field"><label>Correction style</label><div class="seg">${CORR.map(([k, l]) => html`<button data-corr="${k}" aria-pressed="${k === corr}">${l}</button>`)}</div></div>
        ${ai && course.framework !== 'textual' ? html`<div class="field" style="margin-top:12px"><label>Partner’s level</label><div class="seg"><button data-lvl="" aria-pressed="${!own}">Mine</button>${LEVELS.map(L => html`<button data-lvl="${L}" aria-pressed="${own === L}">${L}</button>`)}</div></div>` : ''}</div>
      ${course.framework !== 'textual' ? html`<a class="card row" href="#/speaking/${course.id}" style="margin-bottom:18px;text-decoration:none;color:inherit">${icon('mic')}<div><strong>Speaking Studio</strong><div class="small muted">Interviews, live dialogues and timed talks. No AI needed.</div></div><span class="spacer"></span>${icon('arrow')}</a>` : ''}
      <h2 style="margin-bottom:12px">Guided scenarios <span class="tag verified">Verified content</span></h2>
      ${course.scenarios.length ? html`<div class="grid auto">${goalFirst(goals, course.scenarios).map(sc => html`<button class="lang-card" style="--hue:${course.hue};text-align:left;cursor:pointer;font:inherit" data-sc="${sc.id}"><span class="tag">${sc.level}</span><h3>${sc.title}</h3><div class="meta">${sc.setting}</div><div class="meta">Goal: ${sc.goal}</div></button>`)}</div>`
        : html`<p class="muted">No guided scenarios have been authored for ${course.name} yet.</p>`}
      <h2 style="margin:30px 0 12px">Open conversation <span class="tag ai">AI partner</span></h2>
      ${s.ai.provider !== 'local' && ai ? '' : html`<p class="small muted" style="margin:0 0 12px">${good.length ? `Free on-device models that passed our ${course.name} test (natural words, grammar, few false corrections): ${good.map(m => m.label.split(' — ')[0]).join(', ')}. They need a computer with a recent graphics card; on a phone, use the branching conversations and a human partner.` : `No free on-device model has passed our ${course.name} test yet, so expect mistakes and false corrections. The branching conversations and a human partner are the safer practice.`}</p>`}
      ${ai ? html`<div class="grid auto">${goalFirst(goals, [...AI_SCENARIOS, ...custom], t => ({ title: t })).map(t => html`<button class="opt" data-ai="${t}"><strong>${t}</strong><span>Adapts to ${talkLevel(S(), course)}</span></button>`)}</div>
        <form id="cust" class="row nowrap" style="margin-top:14px"><input class="input" id="cust-t" placeholder="Create a custom scenario, e.g. “Negotiating rent with a landlord in Alexandria”"><button class="btn">${icon('plus')} Add</button></form>`
      : html`<div class="callout">${icon('info')}<div>Open-ended conversation needs a conversation partner that can respond to anything you say. LanguageForge doesn’t fake this: it is available only with the optional AI tutor (a model on your own computer, the free on-device model or your own Anthropic API key, Settings → AI tutor). Without it, use the guided scenarios above — their model answers are verified.</div></div>`}
      ${fixes.length ? html`<h2 style="margin:30px 0 8px">Corrections you were given <span class="tag ai">AI-generated</span></h2><p class="small muted">Not checked by a person. If one looks wrong, ask someone who knows the language.</p>
        <div class="card stack" style="margin-top:10px">${fixes.slice(-8).reverse().map(f => html`<div><div dir="auto">${f.said}</div><div class="small" dir="auto">${icon('bulb', 16)} ${f.fix}</div></div>`)}<div class="row"><span class="spacer"></span><button class="btn ghost sm" data-forget="fixes">Delete corrections</button></div></div>` : ''}
      ${talks.length ? html`<h2 style="margin:30px 0 8px">Earlier conversations</h2><div class="stack">${talks.slice().reverse().map(t => html`<details class="card"><summary><strong>${t.topic}</strong> <span class="small muted">${new Date(t.t).toLocaleDateString()} · ${t.level}</span></summary>
        <div class="chat" style="margin-top:10px">${t.msgs.map(m => { const p = replyParts(m.content); return m.role === 'user' ? html`<div class="msg me" dir="auto">${m.content}</div>` : html`<div class="msg bot" dir="auto">${p.main}${p.en ? html`<details class="gl"><summary>translation</summary>${p.en}</details>` : ''}</div>${p.fix ? html`<div class="msg fix">${icon('bulb', 16)} ${p.fix}</div>` : ''}`; })}</div></details>`)}
        <div class="row"><span class="tiny faint">The last ten are kept on your device.</span><span class="spacer"></span><button class="btn ghost sm" data-forget="talks">Delete conversations</button></div></div>` : ''}
    </div>`;
    el.onclick = e => {
      const b = e.target.closest('button'); if (!b) return;
      if (b.dataset.lvl != null) { store.update(st => { if (b.dataset.lvl) st.custom[levelKey(course)] = b.dataset.lvl; else delete st.custom[levelKey(course)]; }); draw(); }
      if (b.dataset.forget) { if (b.dataset.sure) { store.update(st => forget(st, course.id, b.dataset.forget)); draw(); } else { b.dataset.sure = '1'; b.textContent = 'Press again to delete'; } }
      if (b.dataset.corr) { corr = b.dataset.corr; store.update(st => { st.profile.correction = corr; }); draw(); }
      if (b.dataset.sc) scripted(el, course, course.scenarios.find(x => x.id === b.dataset.sc), corr);
      if (b.dataset.ai) aiChat(el, course, b.dataset.ai, corr);
    };
    el.querySelector('#cust')?.addEventListener('submit', e => { e.preventDefault(); const t = el.querySelector('#cust-t').value.trim(); if (!t) return; store.update(st => { (st.custom[`${course.id}:scenarios`] = st.custom[`${course.id}:scenarios`] || []).push(t); }); custom.push(t); draw(); });
  };
  draw();
  return () => { leaveChat?.(); leaveChat = null; };
}

function scripted(el, course, sc, corr) {
  const s = S();
  const lvl = overall(s.courses[course.id]?.skills || {}, course.framework).est;
  const showGloss = lvl < 2;
  const rate = lvl < 1.5 ? 0.82 : 1;
  const tts = hasTTS(course), sr = hasSR(course);
  const log = []; // {bot, me, matched, total}
  let i = 0;
  const t0 = Date.now();
  const draw = () => {
    const turn = sc.turns[i];
    el.innerHTML = html`<div class="page narrow">
      <div class="row between"><a class="btn ghost sm" href="#/conversation">${icon('back', 16)} Scenarios</a><span class="tiny faint">${CORR.find(c => c[0] === corr)[1]}</span></div>
      <h1 style="margin:10px 0 4px">${sc.title}</h1><p class="muted small">${sc.setting} Goal: ${sc.goal}</p>
      <div class="chat card" style="margin-top:14px;min-height:240px" id="chat">
        ${log.map(l => html`<div class="msg bot">${tl(l.bot[0], course)}${showGloss ? html`<span class="gl">${l.bot[1]}</span>` : ''}</div><div class="msg me" dir="auto">${l.me}</div>${l.fix ? html`<div class="msg fix">${icon('bulb', 16)} A natural reply: ${tl(l.model[0], course)} <span class="gl">${l.model[1]}</span></div>` : ''}`)}
        ${turn ? html`<div class="msg bot">${tl(turn.bot[0], course)}${tts ? html` <button class="btn ghost icon sm" data-a="say" aria-label="Play">${icon('volume', 16)}</button>` : ''}${showGloss ? html`<span class="gl">${turn.bot[1]}</span>` : html`<details class="gl"><summary>translation</summary>${turn.bot[1]}</details>`}</div>` : ''}
      </div>
      ${turn ? html`<form id="f" class="row nowrap" style="margin-top:12px"><input class="input" id="in" dir="auto" lang="${course.bcp47}" placeholder="Reply in ${course.name}…" autocomplete="off">${sr ? html`<button type="button" class="btn icon" data-a="mic" aria-label="Speak">${icon('mic')}</button>` : ''}<button class="btn primary">Send</button></form>
        <div class="row" style="margin-top:8px"><button class="btn ghost sm" data-a="hint">${icon('bulb', 16)} Show a model reply</button></div><div id="hint" class="small muted"></div>` : ''}
    </div>`;
    if (turn && tts) setTimeout(() => speak(turn.bot[0], course, { rate }), 200);
    el.querySelector('#chat').lastElementChild?.scrollIntoView({ block: 'nearest' });
    el.querySelector('#in')?.focus();
    el.querySelector('#f')?.addEventListener('submit', e => { e.preventDefault(); send(el.querySelector('#in').value); });
  };
  const send = text => {
    if (!text.trim()) return;
    const turn = sc.turns[i];
    const m = matchGroups(text, turn.kw, course);
    const hit = m.filter(Boolean).length;
    const fix = (corr === 'every' && hit < m.length) || (corr === 'significant' && hit === 0);
    log.push({ bot: turn.bot, me: text, matched: hit, total: m.length, model: turn.model, fix, hinted: turn._hinted });
    i++;
    if (i >= sc.turns.length) return report();
    draw();
  };
  el.onclick = async e => {
    const a = e.target.closest('[data-a]')?.dataset.a;
    if (a === 'say') speak(sc.turns[i].bot[0], course, { rate });
    if (a === 'hint') { sc.turns[i]._hinted = true; el.querySelector('#hint').innerHTML = html`${tl(sc.turns[i].model[0], course)} — ${sc.turns[i].model[1]}`.toString(); }
    if (a === 'mic') { try { const r = await recognize(course); el.querySelector('#in').value = r.transcript; } catch (err) { el.querySelector('#hint').textContent = err.message; } }
  };
  const report = () => {
    const mins = (Date.now() - t0) / 60000;
    const comm = log.filter(l => l.matched > 0).length;
    const full = log.filter(l => l.matched === l.total).length;
    store.update(st => { ensureCourse(st, course.id); addStudyTime(st, course.id, mins); st.conversations.push({ t: Date.now(), courseId: course.id, scenario: sc.title, mode: 'guided', turns: log.length, comm, full }); });
    el.innerHTML = html`<div class="page narrow"><div class="eyebrow">Conversation report</div><h1 style="margin:6px 0 14px">${sc.title}</h1>
      <div class="grid g3"><div class="card"><div class="stat"><div class="v">${comm}/${log.length}</div><div class="k">turns that communicated the key idea</div></div></div>
        <div class="card"><div class="stat"><div class="v">${full}/${log.length}</div><div class="k">turns with all expected elements</div></div></div>
        <div class="card"><div class="stat"><div class="v">${log.filter(l => l.hinted).length}</div><div class="k">model replies viewed</div></div></div></div>
      <div class="callout" style="margin-top:14px">${icon('info')}<div>Guided scenarios check whether your reply contains the expressions that make it work (comprehension & communicative effectiveness). They can’t judge grammar or pronunciation of free answers — compare each reply with how a fluent speaker would say it below${S().ai.enabled ? ', or use an AI conversation for detailed corrections' : ''}.</div></div>
      <div class="card stack" style="margin-top:14px">${log.map(l => html`<div><div class="small faint">${tl(l.bot[0], course)}</div><div>You: <span dir="auto">${l.me}</span> ${l.matched === l.total ? html`<span class="tag verified">complete</span>` : l.matched ? html`<span class="tag starter">partial</span>` : html`<span class="tag" style="background:var(--bad-soft);color:var(--bad)">missed</span>`}</div>
        <div class="small">Fluent version: ${tl(l.model[0], course)} <span class="muted">— ${l.model[1]}</span></div></div>`)}</div>
      <div class="row" style="margin-top:16px"><a class="btn" href="#/conversation">All scenarios</a><span class="spacer"></span><button class="btn primary" id="again">Repeat this scenario</button></div></div>`;
    el.querySelector('#again').onclick = () => scripted(el, course, sc, corr);
  };
  draw();
}

function aiChat(el, course, topic, corr) {
  const s = S();
  const lvl = talkLevel(s, course);
  const msgs = [];
  let gone = false, savedAt = Date.now();
  const keep = () => {   // after every reply and on leaving: study time since the last save, one record, one transcript
    const turns = msgs.filter(m => m.role === 'user' && !m.cue).length, now = Date.now(); if (!turns) return;
    const mins = Math.min(10, (now - savedAt) / 60000); savedAt = now;   // a chat left open does not count as study
    store.update(st => { ensureCourse(st, course.id); addStudyTime(st, course.id, mins); const rec = st.conversations.find(c => c.t === t0 && c.courseId === course.id); if (rec) rec.turns = turns; else st.conversations.push({ t: t0, courseId: course.id, scenario: topic, mode: 'ai', turns }); saveTalk(st, course.id, { topic, level: lvl, msgs }, t0); });
  };
  leaveChat = () => { keep(); gone = true; voice = false; try { speechSynthesis.cancel(); } catch { /* none */ } };
  const t0 = Date.now();
  const canVoice = hasSR(course) && hasTTS(course);
  let voice = false, hearing = false;
  const onScreen = () => location.hash.startsWith('#/conversation') && el.querySelector('#voice')?.dataset.k === String(t0);
  // Hands-free: the partner speaks, then the app listens and sends what it heard. Two silent turns end it.
  async function listen(quiet = 0) {
    if (!voice || hearing || !onScreen()) return;
    hearing = true; const st = el.querySelector('#voice'); st.textContent = 'Listening…';
    let heard = '', fail = '';
    try { heard = (await recognize(course, { timeout: 20000 })).transcript.trim(); } catch (err) { if (!/no-speech/.test(err.message)) fail = err.message; }
    hearing = false;
    if (!voice || !onScreen()) return;
    if (heard) return turn(heard);
    if (fail || quiet >= 1) { voice = false; draw(); el.querySelector('#voice').textContent = fail || 'Voice conversation paused: nothing was heard.'; return; }
    listen(quiet + 1);
  }
  const sys = systemPrompt({ course, levelLabel: lvl, mode: 'native', extra: [
    `You are role-playing a conversation partner in this scenario: “${topic}”. Stay in character and speak ${course.name} (${course.variety}).`,
    `Adapt vocabulary, grammar, sentence length and complexity to a ${lvl} learner. Keep each turn short (1–3 sentences) and end with something the learner can respond to.`,
    corr === 'every' ? 'After your in-character reply, add a line starting with "✎" that corrects every error in the learner’s last message, briefly.'
      : corr === 'significant' ? 'After your in-character reply, add a line starting with "✎" only if the learner made an error that impedes meaning or is a clear grammar error. Otherwise add nothing.'
      : 'Do NOT correct the learner during the conversation; just respond naturally.',
    'After the reply, add a line starting with "EN:" with an English translation of your reply.',
    learnerBrief(s, course) && `About this learner, for your guidance only (do not recite it): ${learnerBrief(s, course)} When it fits the scene, give them a natural chance to use what was corrected before.`,
  ].join('\n') });
  const draw = (busy = false) => {
    el.innerHTML = html`<div class="page narrow">
      <div class="row between"><a class="btn ghost sm" href="#/conversation">${icon('back', 16)} Back</a><span class="tag ai">AI partner · responses are AI-generated</span></div>
      <h1 style="margin:10px 0 4px">${topic}</h1><p class="muted small">${course.name} · adapted to ${lvl} · ${CORR.find(c => c[0] === corr)[1]}</p>
      <div class="chat card" style="margin-top:14px;min-height:260px" id="chat">${msgs.filter(m => !m.cue).map(m => m.role === 'user' ? html`<div class="msg me" dir="auto">${m.content}</div>` : renderBot(m.content))}${busy ? html`<div class="msg bot">…</div>` : ''}
        ${!msgs.length && !busy ? html`<p class="muted small">Say hello to begin — or press “Let them start”.</p>` : ''}</div>
      <form id="f" class="row nowrap" style="margin-top:12px"><input class="input" id="in" dir="auto" lang="${course.bcp47}" placeholder="Write in ${course.name}…" ${busy ? 'disabled' : ''}>${hasSR(course) ? html`<button type="button" class="btn icon" data-a="mic">${icon('mic')}</button>` : ''}<button class="btn primary" ${busy ? 'disabled' : ''}>Send</button></form>
      <div class="row" style="margin-top:10px">${!msgs.length ? html`<button class="btn sm" data-a="start">Let them start</button>` : ''}${canVoice ? html`<button class="btn sm" data-a="voice" aria-pressed="${voice}" ${busy ? 'disabled' : ''}>${icon('mic', 16)} ${voice ? 'Stop voice conversation' : 'Voice conversation'}</button>` : ''}<span id="voice" data-k="${t0}" class="tiny faint" role="status"></span><span class="spacer"></span>${msgs.length >= 2 ? html`<button class="btn sm" data-a="end">End & get report</button>` : ''}</div>
      <div id="report"></div></div>`;
    el.querySelector('#chat').lastElementChild?.scrollIntoView({ block: 'nearest' });
    el.querySelector('#f').onsubmit = e => { e.preventDefault(); const v = el.querySelector('#in').value.trim(); if (v) turn(v); };
  };
  const renderBot = text => {
    const { main, fix, en } = replyParts(text);
    return html`<div class="msg bot">${tl(main, course)}${hasTTS(course) ? html` <button class="btn ghost icon sm" data-say="${main}">${icon('volume', 16)}</button>` : ''}${en ? html`<details class="gl"><summary>translation</summary>${en.replace(/^EN:\s*/, '')}</details>` : ''}</div>${fix ? html`<div class="msg fix">${fix}</div>` : ''}`;
  };
  async function turn(text, silent = false) {
    if (text) msgs.push({ role: 'user', content: text });
    draw(true);
    try {
      const r = await askAI(S().ai, { system: sys, messages: forModel(msgs.length ? msgs : [{ role: 'user', content: CUE }]), maxTokens: 4000 });
      if (!msgs.length) msgs.push({ role: 'user', content: CUE, cue: true });
      msgs.push({ role: 'assistant', content: r.text });
      const { main, fix } = replyParts(r.text); if (text && fix) store.update(st => noteFix(st, course.id, text, fix));
      keep(); if (gone) return;
      draw();
      if (hasTTS(course) && onScreen()) { await speak(main, course); listen(); }
      return;
    } catch (err) { voice = false; msgs.push({ role: 'assistant', content: `⚠️ ${err.message}`, failed: true }); }
    if (!gone) draw();
  }
  el.onclick = async e => {
    const b = e.target.closest('[data-a],[data-say]'); if (!b) return;
    if (b.dataset.say) speak(b.dataset.say, course);
    if (b.dataset.a === 'voice') { voice = !voice; if (!voice) { try { speechSynthesis.cancel(); } catch { /* none */ } } draw(); if (voice) { if (msgs.length) listen(); else turn(null); } }
    if (b.dataset.a === 'start') turn(null);
    if (b.dataset.a === 'mic') { try { const r = await recognize(course); el.querySelector('#in').value = r.transcript; } catch { /* */ } }
    if (b.dataset.a === 'end') {
      b.disabled = true; b.textContent = 'Analysing…';
      keep();
      try {
        const transcript = msgs.filter(m => !m.failed && !m.cue).map(m => `${m.role === 'user' ? 'LEARNER' : 'PARTNER'}: ${m.content}`).join('\n');
        const r = await askAI(S().ai, { system: systemPrompt({ course, levelLabel: lvl, mode: 'strict' }),
          messages: [{ role: 'user', content: `Here is a practice conversation.\n\n${transcript}\n\nWrite a concise report on the LEARNER's messages with these headings: Grammar, Vocabulary, Naturalness, Comprehension, Communication effectiveness, Pronunciation (say it can't be judged from text). Then "How a fluent speaker would say it": rewrite 3–5 of the learner's sentences naturally. Finish with 2 specific practice recommendations. Be accurate; flag uncertainty.` }], effort: 'medium' });
        el.querySelector('#report').innerHTML = html`<div class="card" style="margin-top:14px"><span class="tag ai">AI-generated report — verify</span><div class="md" style="margin-top:8px"><p>${raw(md(r.text))}</p></div></div>`.toString();
      } catch (err) { el.querySelector('#report').innerHTML = html`<div class="callout warn">${err.message}</div>`.toString(); }
      b.remove();
    }
  };
  draw();
}
