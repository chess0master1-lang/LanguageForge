import { masteryStage } from '../core/fsrs.js';
import { html, icon } from '../lib/dom.js';
import { store, S, activeCourse } from '../app.js';
import { COURSES, levelLabel } from '../data/courses/registry.js';
import { generatePlan, TIMELINES, OBJECTIVES, levelTimeline, fmtDays } from '../core/curriculum.js';
import { overall, cardId, weakest, SKILL_LABEL, productionProgress } from '../core/learner.js';
import { WRITING_PATH, SPEAKING_PATH, LEVELS } from '../data/skill-path.js';
import { currentUnit } from '../core/session.js';
import { courseProgress, orderedUnits, unitItems, skippedUnits } from '../core/lessons.js';
import { toast } from '../lib/dom.js';

export default function path(el, [courseId]) {
  const course = COURSES[courseId] || activeCourse();
  if (!course) { el.innerHTML = html`<div class="page narrow"><div class="card empty"><a class="btn primary" href="#/library">Add a language</a></div></div>`; return; }
  const s = S();
  const cs = s.courses[course.id];
  if (!cs?.path) {
    el.innerHTML = html`<div class="page narrow"><h1>Learning Path</h1><div class="card pad-lg" style="margin-top:16px"><p>You haven’t set a path for ${course.name} yet. A path turns your timeline, daily time and objectives into weekly objectives and monthly milestones — with a realistic estimate of what’s achievable.</p><a class="btn primary" href="#/add/${course.catalogId}/path">Create my path ${icon('arrow')}</a></div></div>`;
    return;
  }
  const p = cs.path;
  const o = overall(cs.skills, course.framework);
  const elapsedDays = Math.floor((Date.now() - p.createdAt) / 864e5);
  const remaining = p.days ? Math.max(1, p.days - elapsedDays) : null;
  const original = generatePlan({ course, startLevel: p.startLevel, targetLevel: p.target, days: p.days, dailyMinutes: p.minutes, objectives: p.objectives, known: s.profile.known, startDate: p.createdAt, weakSkills: cs.focus || [] });
  const now = generatePlan({ course, startLevel: o.est, targetLevel: p.target, days: remaining, dailyMinutes: p.minutes, objectives: p.objectives, known: s.profile.known, weakSkills: weakest(cs.skills) });
  const wk = Math.min(original.weeks.length, Math.floor(elapsedDays / 7) + 1);
  const expected = original.weeks[wk - 1]?.level ?? p.startLevel;
  const delta = o.est - expected;
  const unit = currentUnit(s, course);
  // Unit progress is mastery-based: average FSRS mastery stage (0-4) of the unit's items, not just "seen".
  const prog = courseProgress(s, course);
  const skipped = skippedUnits(s, course);
  const unitState = u => {
    const words = unitItems(course, u.n);
    const cards = words.map(v => s.cards[cardId(course.id, 'v', v.id)]);
    const seen = cards.filter(c => c && c.state !== 'new').length;
    const solid = cards.filter(c => masteryStage(c) >= 3).length;
    const pct = words.length ? cards.reduce((a, c) => a + masteryStage(c), 0) / (4 * words.length) : 0;
    const label = `${seen}/${words.length} started · ${solid} solid · ${Math.round(pct * 100)}% mastery`;
    if (skipped.has(u.n)) return { cls: 'done', label: 'Skipped (placed above)', pct: 1 };
    if (u.n === unit.n) return { cls: 'now', label, pct };
    return words.length && solid >= 0.8 * words.length ? { cls: 'done', label: `Mastered · ${label}`, pct } : { cls: '', label, pct };
  };
  el.innerHTML = html`<div class="page">
    <div class="page-head"><div><div class="eyebrow">${course.name}</div><h1 style="margin-top:6px">Learning Path</h1>
      <p>${TIMELINES.find(t => t.id === p.timeline)?.label} · ${p.minutes} min/day · target ${levelLabel(course, p.target)} · ${p.objectives.map(k => OBJECTIVES[k]?.label).join(', ')}</p></div>
      <a class="btn" href="#/add/${course.catalogId}/path">${icon('pen', 16)} Edit path</a></div>

    <div class="grid g3">
      <div class="card"><div class="stat"><div class="v">${p.days ? `Day ${elapsedDays + 1}` : 'Self-paced'}</div><div class="k">${p.days ? `of ${p.days} · week ${wk}` : `started ${new Date(p.createdAt).toLocaleDateString()}`}</div></div>
        ${p.days ? html`<div class="bar" style="margin-top:10px"><i style="width:${Math.min(100, (elapsedDays / p.days) * 100)}%"></i></div>` : ''}</div>
      <div class="card"><div class="stat"><div class="v">${levelLabel(course, o.est)}</div><div class="k">measured now · plan expected ${levelLabel(course, expected)}</div></div>
        <p class="tiny faint" style="margin-top:8px">${o.n < 20 ? 'Not enough evidence to compare reliably yet.' : delta > 0.3 ? 'Ahead of plan.' : delta < -0.3 ? 'Behind plan — the schedule below has been recalculated.' : 'On plan.'}</p></div>
      <div class="card"><div class="stat"><div class="v">${now.feasible ? 'Realistic' : levelLabel(course, now.projected)}</div><div class="k">${now.feasible ? `target ${levelLabel(course, p.target)} still reachable` : `projected by the end (target ${levelLabel(course, p.target)})`}</div></div></div>
    </div>
    <div class="card" style="margin-top:16px"><h3>Recalculated estimate</h3><ul class="small" style="margin:8px 0 0;padding-left:18px">${now.notes.map(n => html`<li style="margin-bottom:4px">${n}</li>`)}</ul>
      <div class="table-wrap" style="margin-top:12px"><table class="t"><thead><tr><th>Time to each level</th><th>At ${p.minutes} min/day</th></tr></thead><tbody>${levelTimeline(course.id, o.est, p.minutes, s.profile.known).map(r => html`<tr ${r.to === p.target ? 'style="font-weight:650"' : ''}><td>${levelLabel(course, r.from)} → ${levelLabel(course, r.to)}${r.partial ? ' (from now)' : ''}</td><td>${fmtDays(r.days)}</td></tr>`)}</tbody></table></div></div>

    ${course.framework !== 'textual' ? html`<div class="card" style="margin-top:16px"><div class="row between"><h3>Writing &amp; speaking path, A1–C1</h3><div class="row"><a class="btn sm" href="#/practice/${course.id}/freewrite">${icon('pen', 14)} Write a task</a><a class="btn sm" href="#/practice/${course.id}/talk">${icon('mic', 14)} Give a talk</a></div></div>
      <p class="small muted" style="margin:6px 0 10px">${WRITING_PATH.length} writing and ${SPEAKING_PATH.length} speaking tasks, each with a plan and a CEFR checklist. Lessons give you ones you haven’t done yet at your level; the optional AI tutor can check them against the checklist.</p>
      <div class="table-wrap"><table class="t"><thead><tr><th>Level</th><th>Writing tasks done</th><th>Speaking tasks done</th></tr></thead><tbody>${productionProgress(cs, WRITING_PATH, SPEAKING_PATH, LEVELS).map(r => html`<tr><td>${r.level}</td><td>${r.writing.done}/${r.writing.total}</td><td>${r.speaking.done}/${r.speaking.total}</td></tr>`)}</tbody></table></div></div>` : ''}

    <div class="grid pgrid" style="grid-template-columns:minmax(0,1fr) minmax(0,1.2fr);gap:20px;margin-top:20px">
      <div><div class="section-title" style="margin-top:0"><h2>Curriculum map</h2><button class="btn sm" id="accel" title="Move on to the next unit now">Accelerate ${icon('arrow', 16)}</button></div>
        <div class="card flat" style="margin-bottom:12px"><div class="row between"><strong>${prog.units.toLocaleString()} units · ${prog.lessons.toLocaleString()} lessons</strong><a class="btn sm primary" href="#/course/${course.id}">Open course map ${icon('arrow', 14)}</a></div>
          <div class="table-wrap" style="margin-top:8px"><table class="t"><thead><tr><th>Section</th><th>Units</th><th>Lessons done</th></tr></thead><tbody>${prog.sections.map(x => html`<tr><td>${x.name}</td><td>${x.unitsDone ? `${x.unitsDone}/` : ''}${x.units}</td><td>${x.lessonsDone}/${x.lessons}</td></tr>`)}</tbody></table></div></div>
        <p class="small muted">Current unit and the next few:</p>
        <div class="map">${(() => { const order = orderedUnits(course); const i = Math.max(0, order.indexOf(unit)); return order.slice(Math.max(0, i - 1), i + 5); })().map(u => { const st = unitState(u); return html`<div class="unit-node ${st.cls}"><div class="unit-dot">${st.cls === 'done' ? icon('check', 22) : (u.k || u.n)}</div>
          <div><div class="row"><strong>${u.title}</strong><span class="tag">${u.level}</span></div><p class="small muted" style="margin:4px 0">${u.goal}</p>
          <ul class="tiny faint" style="margin:0;padding-left:16px">${u.can.map(c => html`<li>${c}</li>`)}</ul>
          <div class="bar good" style="margin-top:8px;max-width:220px"><i style="width:${st.pct * 100}%"></i></div><span class="tiny faint">${st.label}</span></div></div>`; })}</div>
        <p class="tiny faint">You can study any unit’s vocabulary and grammar at any time from Practice and Grammar Academy — the map only orders new material.</p></div>
      <div><div class="section-title" style="margin-top:0"><h2>Weekly objectives</h2><span class="small muted">${original.weeks.length} weeks</span></div>
        <div class="card" style="padding:6px 14px;max-height:620px;overflow:auto">${original.weeks.map(w => html`<div class="week ${w.week === wk ? 'cur' : ''}"><div><strong>Week ${w.week}</strong><div class="tiny faint">${new Date(w.start).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}</div></div>
          <div>${w.objectives.map((x, i) => html`<div class="${i ? 'tiny faint' : 'small'}">${x}</div>`)}</div><div class="tiny faint" style="text-align:right">${levelLabel(course, w.level)}<br>~${w.targets.vocab} words</div></div>`)}</div>
        <div class="section-title"><h2>Monthly milestones</h2></div>
        <div class="stack">${original.months.map(m => html`<div class="card flat row between"><div><strong>Month ${m.month}</strong><div class="small muted">${m.milestone}</div></div><div class="tiny faint" style="text-align:right">~${m.vocab} words<br><a href="#/assess/${course.id}/monthly">assessment</a></div></div>`)}</div>
      </div>
    </div>
    ${weakest(cs.skills).length ? html`<div class="callout" style="margin-top:20px">${icon('bulb')}<div>Daily lessons currently give extra time to: <strong>${weakest(cs.skills).map(k => SKILL_LABEL[k]).join(', ')}</strong> (your weakest measured skills).</div></div>` : ''}
  </div>`;
  el.querySelector('#accel').onclick = () => {
    const order = orderedUnits(course);
    const nextU = order[order.indexOf(unit) + 1];
    if (!nextU) { toast('You’re on the last unit.'); return; }
    store.update(st => { st.courses[course.id].skipUnits = unit.n; st.courses[course.id].unitScheme = 2; });
    toast(`Moved ahead to ${nextU.title}. ${unit.title} stays available in Practice.`);
    path(el, [course.id]);
  };
}
