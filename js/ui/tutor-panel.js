// Tutor panel: reachable from any exercise without leaving it.
import { html, raw, icon, tl } from '../lib/dom.js';
import { sheet, S, md } from '../app.js';
import { referenceAnswer, askAI, aiReady, systemPrompt, learnerBrief } from '../core/tutor.js';
import { overall } from '../core/learner.js';
import { mistakeList } from '../core/mistakes.js';
import { levelLabel } from '../data/courses/registry.js';

const about = new Map(); // per-course: the exercise the AI was last told about
const history = new Map(); // per-course AI chat, kept in memory for this session only

export function openTutor({ course, context = null, initial = '' } = {}) {
  if (!course) return;
  const s = S();
  const aiOn = aiReady(s.ai);
  const cs = s.courses[course.id];
  const lvl = cs ? levelLabel(course, overall(cs.skills, course.framework).est) : 'beginner';
  const { el } = sheet(html`
    <div class="row between"><h2>Tutor</h2><button class="btn ghost icon sm" data-close aria-label="Close">${icon('x')}</button></div>
    <p class="small muted" style="margin-top:4px">${course.name} · your estimated level: ${lvl}</p>
    ${context ? html`<div class="card flat" style="margin:12px 0"><div class="eyebrow">This exercise</div>
      <div style="margin-top:6px">${context.type}: ${context.prompt ? tl(context.prompt, course) : ''}</div>
      ${context.expected ? html`<div class="small">Expected: ${tl(context.expected, course)}</div>` : ''}
      ${context.given ? html`<div class="small">Your answer: ${context.given}</div>` : ''}
      ${context.explain ? html`<div class="verified-note" style="margin-top:8px"><span class="tag verified">From course content</span><div>${context.explain}</div></div>` : ''}</div>` : ''}
    <div class="seg" role="tablist" style="margin:8px 0 12px"><button aria-pressed="true" data-tab="ref">Reference (course content)</button><button aria-pressed="false" data-tab="ai">${icon('spark', 15)} AI tutor</button></div>
    <div id="tab-ref">
      <form id="ref-form" class="row nowrap"><input class="input" id="ref-q" placeholder="Search grammar, words, comparisons…" value="${initial}" autofocus><button class="btn">${icon('search')}</button></form>
      <div id="ref-out" class="stack" style="margin-top:12px"></div>
    </div>
    <div id="tab-ai" hidden>
      ${aiOn ? html`<p class="tiny faint">${s.ai.provider === 'pc' ? `Answers come from ${s.ai.pcModel} on your own computer. Nothing is billed.` : s.ai.provider === 'local' ? `Answers come from the on-device model (${s.ai.localModel}); nothing leaves this device and nothing is billed.` : `Answers come from Claude (${s.ai.model}) using your own API key; usage is billed to your Anthropic account.`} They are labelled AI-generated and can be wrong — especially for low-resource languages.</p>
        <div class="chat" id="ai-chat" style="margin:10px 0"></div>
        <form id="ai-form" class="row nowrap"><input class="input" id="ai-q" placeholder="Ask anything about ${course.name}…"><button class="btn primary">Ask</button></form>`
      : html`<div class="callout">${icon('info')}<div>The AI tutor is optional and off. Turn it on in Settings → AI tutor, with the free on-device model or your own Anthropic API key. Without it, the reference tutor answers from verified course content only.</div></div>`}
    </div>`.toString(), { label: 'Tutor' });

  el.querySelectorAll('[data-tab]').forEach(b => b.onclick = () => {
    el.querySelectorAll('[data-tab]').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
    el.querySelector('#tab-ref').hidden = b.dataset.tab !== 'ref';
    el.querySelector('#tab-ai').hidden = b.dataset.tab !== 'ai';
  });

  const refOut = el.querySelector('#ref-out');
  const runRef = q => {
    const hits = referenceAnswer(course, q || context?.expected || context?.prompt || '');
    refOut.innerHTML = hits.length ? html`${hits.map(h => html`<div class="card flat"><div class="row between"><strong>${h.kind === 'vocab' || h.kind === 'sentence' ? tl(h.title, course) : h.title}</strong><span class="tag verified">${h.kind === 'grammar' ? 'Grammar' : h.kind === 'vocab' ? 'Word' : h.kind === 'sentence' ? 'Example sentence' : 'Comparison'}</span></div>
      <div class="small" style="margin-top:4px">${h.text}</div>
      ${h.kind === 'grammar' ? html`<a class="btn sm" style="margin-top:8px" href="#/grammar/${course.id}/${h.id}" data-close>Open lesson</a>` : ''}</div>`)}`.toString()
      : html`<p class="muted small">No matching verified content. ${aiOn ? 'Try the AI tutor tab (answers are labelled AI-generated).' : 'Nothing is invented to fill the gap.'}</p>`.toString();
    refOut.querySelectorAll('[data-close]').forEach(a => a.addEventListener('click', () => el.previousSibling?.click?.()));
  };
  el.querySelector('#ref-form').onsubmit = e => { e.preventDefault(); runRef(el.querySelector('#ref-q').value); };
  if (context?.open && !initial) refOut.innerHTML = '<p class="muted small">Search for a word or a rule. The answer to this exercise appears here after you have tried it.</p>';
  else runRef(initial);

  if (aiOn) {
    const chat = el.querySelector('#ai-chat');
    const msgs = history.get(course.id) || [];
    history.set(course.id, msgs);
    const draw = () => { chat.innerHTML = msgs.map(m => html`<div class="msg ${m.role === 'user' ? 'me' : 'bot'}">${m.role === 'assistant' ? html`<span class="tag ai">AI-generated</span><br>` : ''}${m.role === 'assistant' ? raw(md(m.content)) : m.content}</div>`).join(''); chat.lastElementChild?.scrollIntoView({ block: 'nearest' }); };
    draw();
    el.querySelector('#ai-form').onsubmit = async e => {
      e.preventDefault();
      const inp = el.querySelector('#ai-q'); const q = inp.value.trim(); if (!q) return;
      inp.value = '';
      const now = context && JSON.stringify(context), fresh = now && about.get(course.id) !== now;
      if (fresh) about.set(course.id, now);
      const content = !fresh ? q : context.open ? `Context — I have not answered this exercise yet (${context.type}): "${context.prompt || ''}". Help me think, but do not give the answer.\n\nQuestion: ${q}`
        : `Context — exercise (${context.type}): "${context.prompt}". Expected: "${context.expected || ''}". My answer: "${context.given || ''}". Course explanation: "${context.explain || ''}".\n\nQuestion: ${q}`;
      msgs.push({ role: 'user', content }); draw();
      chat.insertAdjacentHTML('beforeend', '<div class="msg bot" id="typing">…</div>');
      try {
        const mistakes = mistakeList(S(), course.id).slice(0, 8).map(m => `“${m.given || '(no answer)'}” for “${m.want}”${m.cat ? ` (${m.cat})` : ''}`);
        const res = await askAI(S().ai, { system: systemPrompt({ course, levelLabel: lvl, mode: S().profile.tutorMode, mistakes, extra: learnerBrief(S(), course) }), messages: msgs.filter(m => !m.failed).map(m => ({ role: m.role, content: m.content })) });
        msgs.push({ role: 'assistant', content: res.text });
      } catch (err) { msgs.push({ role: 'assistant', content: `⚠️ ${err.message}`, failed: true }); }
      draw();
    };
  }
}
