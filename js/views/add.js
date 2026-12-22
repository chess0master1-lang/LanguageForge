import { html, icon, tl } from '../lib/dom.js';
import { store, S, go, tierTag, setActive } from '../app.js';
import { byId, TIERS, KINDS } from '../data/catalog.js';
import { COURSES, levelLabel } from '../data/courses/registry.js';
import { TIMELINES, DAILY, OBJECTIVES, generatePlan, allocateMinutes, levelTimeline, fmtDays } from '../core/curriculum.js';
import { ensureCourse, blankSkills, SKILLS, SKILL_LABEL, overall } from '../core/learner.js';
import { scriptOf } from '../data/scripts.js';
import { orderedUnits } from '../core/lessons.js';

const MODES = [
  ['scratch', 'Start from the beginning', 'Begin at the first unit.'],
  ['placement', 'Take a placement assessment', 'Adaptive test of each skill separately (~10 min).'],
  ['self', 'Quick self-assessment', '“I can…” statements for each skill (~2 min). Optional.'],
  ['manual', 'Set my level manually', 'Choose a level for each skill yourself.'],
  ['resume', 'Resume previous studies', 'Tell us where you got to; earlier units are skipped but still reviewable.'],
  ['improve', 'Improve a language I know', 'Placement plus a plan focused on gaps (e.g. you speak but can’t read).'],
  ['weak', 'Focus on specific weaknesses', 'Pick the skills to prioritise.'],
];

export default function add(el, [catId, step]) {
  const cat = byId[catId] || byId[Object.keys(byId).find(k => byId[k].course === catId)];
  if (!cat) { el.innerHTML = '<div class="page narrow"><p>Unknown language.</p></div>'; return; }
  const course = COURSES[cat.course || cat.alias];

  if (!course) return catalogOnly(el, cat);
  const existing = S().courses[course.id];
  if (step === 'path') return pathSetup(el, course);
  if (step === 'manual') return manual(el, course);
  if (step === 'resume') return resume(el, course);
  if (step === 'weak') return weak(el, course);

  let mode = 'scratch';
  const draw = () => {
    el.innerHTML = html`<div class="page narrow">
      <a class="btn ghost sm" href="#/library">${icon('back', 16)} Language Library</a>
      <div class="hero" style="--hue:${course.hue};margin-top:12px">
        <span class="emblem" aria-hidden="true"></span>
        <div class="row">${tierTag(cat.tier)}<span class="tag">${KINDS[cat.kind]}</span><span class="tag">ISO ${cat.iso}</span></div>
        <h1 style="margin-top:10px">${course.name}</h1>
        <p class="sub">${course.variety}</p>
        <p class="small muted" style="margin-top:8px">${TIERS[cat.tier].desc}</p>
        <div class="row small" style="margin-top:10px"><span class="faint">${course.units.length} units · ${course.vocab.length} words & phrases · ${course.grammar.length} grammar topics · ${course.dialogues.length + course.texts.length} texts${scriptOf(course)?.letters.length && course.script !== 'latin' ? ` · ${scriptOf(course).letters.length}-letter script module` : ''}</span></div>
        ${course.alias ? '' : ''}
      </div>
      ${cat.alias ? html`<div class="callout" style="margin-top:14px">${icon('info')}<div>${cat.note}</div></div>` : ''}
      <div class="callout" style="margin-top:14px">${icon('info')}<div><strong>Content status.</strong> ${course.review}</div></div>
      ${existing ? html`<div class="card" style="margin-top:18px"><h3>You’re studying ${course.name}</h3><div class="row" style="margin-top:12px"><a class="btn primary" href="#/today" data-act="activate">Go to Today</a><a class="btn" href="#/add/${catId}/path">Edit plan</a><a class="btn" href="#/assess/${course.id}/placement">Placement test</a><a class="btn" href="#/selfassess/${catId}">Self-assess</a></div></div>`
      : html`<h2 style="margin:28px 0 12px">How would you like to start?</h2>
      <div class="optgrid" style="grid-template-columns:repeat(auto-fill,minmax(220px,1fr))">${MODES.map(([k, t, d]) => html`<button class="opt" data-mode="${k}" aria-pressed="${k === mode}"><strong>${t}</strong><span>${d}</span></button>`)}</div>
      <div class="row" style="margin-top:20px"><span class="spacer"></span><button class="btn primary lg" data-act="go">Continue ${icon('arrow')}</button></div>`}
      <details class="disc" style="margin-top:22px"><summary>Sources & references</summary><ul class="small">${course.sources.map(s => html`<li><strong>${s.title}</strong> — ${s.use}</li>`)}</ul></details>
    </div>`;
    el.onclick = e => {
      const b = e.target.closest('[data-mode],[data-act]'); if (!b) return;
      if (b.dataset.mode) { mode = b.dataset.mode; draw(); }
      if (b.dataset.act === 'activate') setActive(course.id);
      if (b.dataset.act === 'go') {
        store.update(s => { ensureCourse(s, course.id).start = mode; s.profile.active = course.id; if (mode === 'improve') s.courses[course.id].improve = true; });
        if (mode === 'scratch') go(`#/add/${catId}/path`);
        else if (mode === 'placement' || mode === 'improve') go(`#/assess/${course.id}/placement`);
        else if (mode === 'self') go(`#/selfassess/${catId}`);
        else go(`#/add/${catId}/${mode}`);
      }
    };
  };
  draw();
}

function catalogOnly(el, cat) {
  const tracked = !!S().tracked?.[cat.id];
  const t = levelTimeline(cat.id, 0, 15, S().profile.known);
  el.innerHTML = html`<div class="page narrow">
    <a class="btn ghost sm" href="#/library">${icon('back', 16)} Language Library</a>
    <div class="card pad-lg" style="margin-top:12px">
      <div class="row">${tierTag(cat.tier)}<span class="tag">${KINDS[cat.kind]}</span><span class="tag">ISO ${cat.iso}</span></div>
      <h1 style="margin-top:10px">${cat.name}</h1>
      <p class="muted" style="margin-top:6px">${cat.family} · ${cat.region} · script: ${cat.script}</p>
      ${cat.note ? html`<p>${cat.note}</p>` : ''}
      <div class="callout" style="margin-top:14px">${icon('info')}<div>${TIERS.catalog.desc} When a course is added, it will be built from licensed dictionaries, grammars and corpora with source attribution.</div></div>
      <h3 style="margin-top:18px">Estimated time per level at 15 min/day</h3>
      <div class="table-wrap" style="margin-top:8px"><table class="t"><thead><tr><th>Level</th><th>Time</th></tr></thead><tbody>${t.map(r => html`<tr><td>${CEFR[r.from]} → ${CEFR[r.to]}</td><td>${fmtDays(r.days)}</td></tr>`)}</tbody></table></div>
      <p class="tiny faint">General estimate for an English-speaking learner with a complete course; actual time varies.</p>
      <div class="row" style="margin-top:18px">${tracked ? html`<a class="btn" href="#/languages">In My languages</a>` : html`<button class="btn primary" id="track">Add to My languages (tracking)</button>`}<a class="btn" href="#/selfassess/${cat.id}">Optional self-assessment</a></div>
    </div></div>`;
  el.querySelector('#track')?.addEventListener('click', () => { store.update(s => { s.tracked = s.tracked || {}; s.tracked[cat.id] = { added: Date.now(), minutes: 15, levels: null }; }); catalogOnly(el, cat); });
}
const CEFR = ['Pre-A1', 'A1', 'A2', 'B1', 'B2', 'C1', 'C2'];

function skillsFor(course) {
  const textual = course.framework === 'textual';
  const hasScript = scriptOf(course)?.letters.length && course.script !== 'latin';
  return SKILLS.filter(s => (textual ? !['speaking', 'listening'].includes(s) : true) && (s !== 'script' || hasScript) && (s !== 'pronunciation'));
}

function manual(el, course) {
  const skills = skillsFor(course);
  const cur = ensureCourseView(course);
  el.innerHTML = html`<div class="page narrow"><h1>Set your level</h1><p class="muted" style="margin-top:8px">Rate each skill separately — it’s common to understand far more than you can read or say. These are treated as low-confidence starting points and updated from your answers.</p>
    <div class="card" style="margin-top:16px">${skills.map(s => html`<div class="setting"><div class="txt"><strong>${SKILL_LABEL[s]}</strong></div>
      <select class="input" style="max-width:240px" data-skill="${s}">${[0, 1, 2, 3, 4, 5, 6].map(i => html`<option value="${i}" ${Math.round(cur[s]?.est || 0) === i ? 'selected' : ''}>${levelLabel(course, i)}</option>`)}</select></div>`)}</div>
    <div class="row" style="margin-top:18px"><span class="spacer"></span><button class="btn primary lg" id="ok">Continue ${icon('arrow')}</button></div></div>`;
  el.querySelector('#ok').onclick = () => {
    store.update(s => { const cs = ensureCourse(s, course.id); el.querySelectorAll('[data-skill]').forEach(x => { cs.skills[x.dataset.skill] = { est: Number(x.value), n: 2 }; }); cs.placed = Math.min(...[...el.querySelectorAll('[data-skill]')].filter(x => ['vocabulary', 'grammar'].includes(x.dataset.skill)).map(x => Number(x.value))); });
    go(`#/add/${course.catalogId}/path`);
  };
}

// Authored units one by one; sentence units (hundreds) only at the end of each section.
function resumePoints(course) {
  const order = orderedUnits(course);
  return order.filter((u, i) => !u.corpus || !order[i + 1] || order[i + 1].section !== u.section || order[i + 1].part !== u.part)
    .map(u => [u, u.corpus ? `End of ${u.part || 'Sentences'} ${u.section} (${u.title})` : `Unit ${u.n}: ${u.title}`]);
}

function resume(el, course) {
  el.innerHTML = html`<div class="page narrow"><h1>Where did you get to?</h1><p class="muted" style="margin-top:8px">Choose the last unit you finished elsewhere. Earlier units are skipped for new material but stay available in Practice, the Vault and Grammar Academy. A short check of skipped content will appear in your reviews.</p>
    <div class="card list" style="margin-top:16px;padding:6px 16px">${resumePoints(course).map(([u, label]) => html`<label class="list-item"><input type="radio" name="u" value="${u.n}"> <span><strong>${label}</strong><br><span class="small muted">${u.level} · ${u.goal}</span></span></label>`)}</div>
    <div class="row" style="margin-top:18px"><span class="spacer"></span><button class="btn primary lg" id="ok">Continue ${icon('arrow')}</button></div></div>`;
  el.querySelector('#ok').onclick = () => {
    const n = Number(el.querySelector('input[name=u]:checked')?.value || 0);
    const u = course.units.find(x => x.n === n);
    store.update(s => { const cs = ensureCourse(s, course.id); cs.skipUnits = n; cs.unitScheme = 2; const lv = u ? ['Pre-A1', 'A1', 'A2', 'B1', 'B2', 'C1', 'C2'].indexOf(u.level) : 0; Object.keys(cs.skills).forEach(k => { cs.skills[k] = { est: Math.max(cs.skills[k].est, lv * 0.9), n: 2 }; }); });
    go(`#/add/${course.catalogId}/path`);
  };
}

function weak(el, course) {
  const skills = skillsFor(course);
  el.innerHTML = html`<div class="page narrow"><h1>What do you want to fix?</h1><p class="muted" style="margin-top:8px">Selected skills get extra time in every daily lesson.</p>
    <div class="optgrid" style="margin-top:16px">${skills.map(s => html`<button class="opt" data-s="${s}" aria-pressed="false"><strong>${SKILL_LABEL[s]}</strong></button>`)}</div>
    <div class="row" style="margin-top:18px"><span class="spacer"></span><button class="btn primary lg" id="ok">Continue ${icon('arrow')}</button></div></div>`;
  el.onclick = e => { const b = e.target.closest('[data-s]'); if (b) b.setAttribute('aria-pressed', String(b.getAttribute('aria-pressed') !== 'true')); };
  el.querySelector('#ok').onclick = () => {
    const focus = [...el.querySelectorAll('[data-s][aria-pressed=true]')].map(b => b.dataset.s);
    store.update(s => { ensureCourse(s, course.id).focus = focus; });
    go(`#/add/${course.catalogId}/path`);
  };
}

function ensureCourseView(course) { let skills; store.update(s => { skills = ensureCourse(s, course.id).skills; }); return skills; }

export function pathSetup(el, course) {
  const s0 = S();
  const cs0 = s0.courses[course.id] || { skills: blankSkills(0) };
  const start = Math.max(0, Math.min(5, overall(cs0.skills, course.framework).est));
  const others = Object.entries(s0.courses).filter(([id, c]) => id !== course.id && c.status !== 'paused').map(([id, c]) => ({ id, status: c.status }));
  const suggested = allocateMinutes(s0.profile.dailyGoal, [...others, { id: course.id, status: cs0.status || 'primary' }])[course.id] || 15;
  const p = { timeline: cs0.path?.timeline || '6m', customDays: cs0.path?.customDays || 120, minutes: cs0.path?.minutes || suggested, objectives: cs0.path?.objectives || [course.framework === 'textual' ? 'literacy' : 'conversational'], target: cs0.path?.target ?? Math.min(6, Math.max(Math.ceil(start + 1), 2)) };
  if (course.framework === 'textual' && !cs0.path) p.objectives = [course.id.startsWith('cop') || course.id === 'syc' ? 'liturgical' : 'historical'];
  const known = s0.profile.known.map(k => ({ id: k.id, level: k.level }));
  const draw = () => {
    const tl0 = TIMELINES.find(t => t.id === p.timeline);
    const days = tl0.id === 'custom' ? p.customDays : tl0.days;
    const plan = generatePlan({ course, startLevel: start, targetLevel: p.target, days, dailyMinutes: p.minutes, objectives: p.objectives, known, weakSkills: cs0.focus || [] });
    el.innerHTML = html`<div class="page narrow">
      <div class="eyebrow">${course.name}</div><h1 style="margin:6px 0 8px">Your learning path</h1>
      <p class="muted">Starting point: <strong>${levelLabel(course, start)}</strong>${(cs0.skills?.vocabulary?.n || 0) < 3 ? ' (no assessment yet — plan will recalibrate)' : ''}.</p>
      <div class="card stack" style="margin-top:16px">
        <div class="field"><label>Timeline</label><div class="seg">${TIMELINES.map(t => html`<button data-tl="${t.id}" aria-pressed="${t.id === p.timeline}">${t.label}</button>`)}</div>
          ${p.timeline === 'custom' ? html`<div class="row"><input class="input" type="number" id="cd" min="7" max="2000" value="${p.customDays}" style="max-width:140px"> <span class="muted">days</span></div>` : ''}</div>
        <div class="field"><label>Daily time for ${course.name}</label><div class="seg">${DAILY.map(m => html`<button data-mi="${m}" aria-pressed="${m === p.minutes}">${m} min</button>`)}</div>
          <div class="row"><input class="input" type="number" id="cmin" min="5" max="480" value="${DAILY.includes(p.minutes) ? '' : p.minutes}" placeholder="Custom" style="max-width:140px"><span class="tiny faint">Suggested from your total of ${s0.profile.dailyGoal} min: ${suggested} min</span></div></div>
        <div class="field"><label>Target level</label><div class="seg">${[1, 2, 3, 4, 5, 6].map(i => html`<button data-tg="${i}" aria-pressed="${i === p.target}">${levelLabel(course, i)}</button>`)}</div></div>
        <div class="field"><label>Objectives</label><div class="optgrid">${Object.entries(OBJECTIVES).map(([k, o]) => html`<button class="opt" data-ob="${k}" aria-pressed="${p.objectives.includes(k)}"><strong>${o.label}</strong></button>`)}</div></div>
      </div>
      <div class="card" style="margin-top:16px;border-color:${plan.feasible ? 'var(--line)' : 'var(--warn)'}">
        <div class="row between"><h3>Realistic estimate</h3><span class="tag ${plan.feasible ? 'verified' : 'starter'}">${plan.feasible ? 'On track' : `Projected: ${levelLabel(course, plan.projected)}`}</span></div>
        <ul class="small" style="margin:10px 0 0;padding-left:18px">${plan.notes.map(n => html`<li style="margin-bottom:6px">${n}</li>`)}</ul>
        <div class="table-wrap" style="margin-top:12px"><table class="t"><thead><tr><th>Next levels</th><th>At ${p.minutes} min/day</th><th>Hours</th></tr></thead><tbody>
          ${levelTimeline(course.id, start, p.minutes, known).map(r => html`<tr ${r.to === p.target ? 'style="font-weight:650"' : ''}><td>${levelLabel(course, r.from)} → ${levelLabel(course, r.to)}${r.partial ? ' (from where you are now)' : ''}</td><td>${fmtDays(r.days)}</td><td class="faint">${Math.round(r.hours)}</td></tr>`)}</tbody></table></div>
        <div class="legend" style="margin-top:10px">Daily mix: ${Object.entries(plan.mix).map(([k, v]) => html`<span><i class="s-${k}"></i>${({ input: 'Input', output: 'Output', language: 'Language study', fluency: 'Fluency' })[k]} ${Math.round(v * 100)}%</span>`)}</div>
      </div>
      <div class="row" style="margin-top:18px"><span class="spacer"></span><button class="btn primary lg" id="save">Save path & start ${icon('arrow')}</button></div>
    </div>`;
    el.onclick = e => {
      const b = e.target.closest('button'); if (!b) return;
      if (b.dataset.tl) p.timeline = b.dataset.tl;
      if (b.dataset.mi) p.minutes = Number(b.dataset.mi);
      if (b.dataset.tg) p.target = Number(b.dataset.tg);
      if (b.dataset.ob) { const i = p.objectives.indexOf(b.dataset.ob); i >= 0 ? p.objectives.splice(i, 1) : p.objectives.push(b.dataset.ob); }
      if (b.id === 'save') {
        store.update(s => { const cs = ensureCourse(s, course.id); cs.goals = null; cs.path = { ...p, days, startLevel: start, createdAt: cs.path?.createdAt || Date.now(), updatedAt: Date.now() }; s.profile.active = course.id; });
        go('#/today'); return;
      }
      if (b.dataset.tl || b.dataset.mi || b.dataset.tg || b.dataset.ob) draw();
    };
    el.onchange = e => { if (e.target.id === 'cd') { p.customDays = Math.max(7, Number(e.target.value)); draw(); } if (e.target.id === 'cmin') { const v = Number(e.target.value); if (v >= 5) { p.minutes = v; draw(); } } };
  };
  draw();
}
