import { proven, proofDue, PROOF_BASIS } from '../core/proof.js';
import { html, icon, fmtMin, dayKey } from '../lib/dom.js';
import { S, activeCourse, myCourses } from '../app.js';
import { COURSES, levelLabel } from '../data/courses/registry.js';
import { SKILLS, SKILL_LABEL, overall, uncertainty, evidenceLabel, retentionStats, weeklyMinutes, weakest, strongest, computeStreak } from '../core/learner.js';
import { STAGE_LABEL } from '../core/fsrs.js';
import { hoursBetween, difficulty, transfer } from '../core/curriculum.js';
import { rangeBar, ticks, weekBars, radar, heatmap } from '../ui/charts.js';

export default function analytics(el, [courseId]) {
  const course = COURSES[courseId] || activeCourse();
  const s = S();
  if (!course || !s.courses[course.id]) { el.innerHTML = html`<div class="page narrow"><div class="card empty"><p>No data yet. Complete a lesson to see analytics.</p><a class="btn primary" href="#/today">Today</a></div></div>`; return; }
  const cs = s.courses[course.id];
  const o = overall(cs.skills, course.framework);
  const ret = retentionStats(s, course.id);
  const weeks = weeklyMinutes(s, course.id, 8);
  const textual = course.framework === 'textual';
  const shown = SKILLS.filter(k => cs.skills[k] && (cs.skills[k].n > 0 || !textual || !['speaking', 'listening', 'pronunciation'].includes(k)));
  const total = cs.minutes;
  const last30 = [...Array(30)].map((_, i) => { const d = new Date(); d.setDate(d.getDate() - i); return (s.days[dayKey(d)]?.courses?.[course.id] || 0) > 0; }).filter(Boolean).length;
  const avgWeekH = weeks.slice(-4).reduce((a, b) => a + b, 0) / 4 / 60;
  const nextLv = Math.floor(o.est) + 1;
  const factor = difficulty(course.id).factor * transfer(course.id, s.profile.known).factor;
  const hrs = nextLv <= 6 ? hoursBetween(o.est, nextLv, factor) : 0;
  const eta = avgWeekH > 0.05 && nextLv <= 6 ? hrs / avgWeekH : null;
  const streak = computeStreak(s.days, { restDays: s.profile.restDays, usedFreezes: s.streak.used, courseId: course.id });
  const logs = s.log.filter(l => l.c === course.id);
  const acc = logs.length ? logs.filter(l => l.ok).length / logs.length : null;
  const assessments = s.assessments.filter(a => a.courseId === course.id);
  const convs = s.conversations.filter(c => c.courseId === course.id);
  const reads = logs.filter(l => l.type === 'reading-done' && l.ok).length;
  const speaking = logs.filter(l => l.type === 'timed').length;
  const proof = proven(s, course), due = proofDue(s, course);
  const wk = weakest(cs.skills, shown), st = strongest(cs.skills, shown);
  const TK = textual ? ['Pre', 'Fnd', 'Guid', 'Ind', 'Std', 'Adv', 'Spec'] : ['Pre', 'A1', 'A2', 'B1', 'B2', 'C1', 'C2'];

  el.innerHTML = html`<div class="page">
    <div class="page-head"><div><h1>Analytics</h1><p>Estimates are computed from your actual answers and always show their uncertainty. Completing lessons does not by itself raise a level.</p></div>
      ${myCourses().length > 1 ? html`<select class="input" style="max-width:240px" id="sel">${myCourses().map(c => html`<option value="${c.id}" ${c.id === course.id ? 'selected' : ''}>${c.course.name}</option>`)}</select>` : ''}</div>
    <div class="grid g4">
      <div class="card"><div class="stat"><div class="v">${levelLabel(course, o.est)}</div><div class="k">overall estimate · ±${o.range.toFixed(1)} levels</div></div><p class="tiny faint" style="margin-top:8px">${o.n < 20 ? 'Insufficient evidence — take an assessment.' : 'Internal estimate, not a certification.'}</p></div>
      <div class="card"><div class="stat"><div class="v">${ret.now == null ? '—' : `${Math.round(ret.now * 100)}%`}</div><div class="k">predicted recall now (${ret.n} items)</div></div><p class="tiny faint" style="margin-top:8px">${ret.in30 == null ? '' : `${Math.round(ret.in30 * 100)}% in 30 days without review`}</p></div>
      <div class="card"><div class="stat"><div class="v">${fmtMin(total)}</div><div class="k">total study · ${fmtMin(weeks[weeks.length - 1])} this week</div></div></div>
      <div class="card"><div class="stat"><div class="v">${last30}/30</div><div class="k">days studied (last 30) · streak ${streak.current}</div></div></div>
    </div>

    <div class="grid g2" style="margin-top:16px">
      <div class="card"><div class="card-head"><h3>Skills</h3><span class="tiny faint">dot = estimate · band = uncertainty</span></div>
        ${shown.map(k => { const sk = cs.skills[k]; return html`<div class="skill-row"><span>${SKILL_LABEL[k]}</span>${rangeBar(sk.est, uncertainty(sk), sk.n)}<span class="r tiny faint">${sk.n ? `${levelLabel(course, sk.est)} · ${evidenceLabel(sk)}` : 'no evidence yet'}</span></div>`; })}
        <div class="skill-ticks">${ticks(TK)}</div></div>
      <div class="card"><h3>Profile</h3>${radar(shown.map(k => cs.skills[k].est), shown.map(k => SKILL_LABEL[k]))}
        <p class="small muted">Strongest: ${st.map(k => SKILL_LABEL[k]).join(', ') || '—'} · Weakest: ${wk.map(k => SKILL_LABEL[k]).join(', ') || '—'}</p></div>
    </div>

    ${textual ? '' : html`<div class="card" style="margin-top:16px"><h3>Shown, not estimated</h3><p class="small muted">The levels above are estimates from your exercises. This table changes only through examinations on material you have never seen: two passes at least a week apart, with no fail since.</p>
      <div class="table-wrap" style="margin-top:8px"><table class="t"><thead><tr><th>Skill</th><th>Estimate</th><th>Shown</th></tr></thead><tbody>${Object.entries(proof.skills).map(([k, p]) => html`<tr><td>${SKILL_LABEL[k]}<div class="tiny faint">${PROOF_BASIS[k]}</div></td><td class="muted">${cs.skills[k]?.n >= 8 ? `about ${levelLabel(course, cs.skills[k].est)}` : 'too few answers'}</td><td>${p.held ? html`<strong>${p.held}</strong>` : 'not yet'}${p.once ? html`<div class="tiny faint">${p.once} passed once; ${p.stuck ? 'too few questions left in this course to confirm it' : html`confirm ${p.again > Date.now() ? `from ${new Date(p.again).toLocaleDateString()}` : 'now'}`}</div>` : ''}</td></tr>`)}</tbody></table></div>
      <p class="small" style="margin-top:10px">${proof.overall ? html`All four skills together: <strong>${proof.overall}</strong>, the lowest of the four.` : 'A level for the language as a whole appears once all four skills have one.'} Not an accredited certificate.</p>
      <div class="row" style="flex-wrap:wrap;gap:8px;margin-top:10px">${due ? html`<a class="btn sm primary" href="${due.href}">${due.title}</a>` : ''}<a class="btn sm" href="#/course/${course.id}">All papers</a><a class="btn sm" href="#/oral/${course.id}/${proof.skills.speaking.once || 'A1'}">Oral examination</a></div></div>`}

    ${(cs.retention || []).length ? html`<div class="card" style="margin-top:16px"><h3>Memory checks</h3><p class="small muted">Measured, not predicted: words you had not seen for that long, answered without help.</p>
      <div class="table-wrap" style="margin-top:8px"><table class="t"><thead><tr><th>Date</th><th>Not seen for</th><th>Remembered</th></tr></thead><tbody>${cs.retention.slice(-8).reverse().map(r => html`<tr><td>${new Date(r.t).toLocaleDateString()}</td><td>${r.days}+ days</td><td>${r.k} of ${r.n}</td></tr>`)}</tbody></table></div></div>` : ''}

    <div class="grid g2" style="margin-top:16px">
      <div class="card"><h3>Weekly study time</h3>${weekBars(weeks)}</div>
      <div class="card"><h3>Memory</h3>
        ${ret.n ? html`<div class="stack" style="margin-top:8px">${ret.stages.map((n, i) => i ? html`<div class="row nowrap"><span class="small" style="width:90px">${STAGE_LABEL[i]}</span><div class="bar good" style="flex:1"><i style="width:${(n / ret.n) * 100}%"></i></div><span class="tiny faint" style="width:40px;text-align:right">${n}</span></div>` : '')}</div>
          <p class="small muted" style="margin-top:10px">${ret.due} due now · answer accuracy ${acc == null ? '—' : `${Math.round(acc * 100)}%`} over ${logs.length} answers.</p>` : html`<p class="muted small">Builds as you review.</p>`}</div>
    </div>

    <div class="grid g2" style="margin-top:16px">
      <div class="card"><h3>Next level</h3>${nextLv > 6 ? html`<p class="muted">At the top of the scale.</p>` : html`<p class="small muted" style="margin-top:6px">Reaching <strong>${levelLabel(course, nextLv)}</strong> needs roughly <strong>${Math.round(hrs)} more hours</strong>.
        ${eta ? html` At your recent pace (${avgWeekH.toFixed(1)} h/week) that’s about <strong>${Math.ceil(eta)} weeks</strong>.` : ' Study for a week or two to get a time estimate.'}</p>
        ${cs.path ? html`<p class="small muted">Path target: ${levelLabel(course, cs.path.target)} · <a href="#/path">view plan</a></p>` : ''}
        <p class="tiny faint">Based on published guided-learning-hour estimates adjusted for language difficulty; individual variation is large.</p>`}</div>
      <div class="card"><h3>Can you actually do it?</h3><ul class="small" style="margin:8px 0 0;padding-left:18px">
        <li>Authentic words read (Advanced Lab): <strong>${(s.reading?.[course.id]?.words || 0).toLocaleString()}</strong> in ${s.reading?.[course.id]?.articles || 0} articles</li>
        <li>C-tests: <strong>${s.assessments.filter(a => a.courseId === course.id && a.kind === 'c-test').map(a => `${Math.round(a.score * 100)}%`).slice(-6).join(' → ') || 'none yet'}</strong></li>
        <li>Conversations completed: <strong>${convs.length}</strong>${convs.length ? ` (${convs.filter(c => c.mode === 'guided').reduce((a, c) => a + (c.comm || 0), 0)} guided turns communicated)` : ''}</li>
        <li>Texts read with full comprehension: <strong>${reads}</strong></li>
        <li>Timed speaking sessions: <strong>${speaking}</strong></li>
        <li>Assessments: <strong>${assessments.length}</strong>${assessments.length ? `, last ${new Date(assessments[assessments.length - 1].t).toLocaleDateString()}` : ''}</li></ul>
        <div class="row" style="margin-top:12px"><a class="btn sm primary" href="#/assess/${course.id}/monthly">Take monthly assessment</a></div>
        <p class="tiny faint" style="margin-top:8px">Monthly assessments use items you haven’t studied, so they test transfer rather than memory of drills.</p></div>
    </div>
    <div class="card" style="margin-top:16px"><h3>Study calendar</h3>${heatmap(s.days, { weeks: 26, restDays: s.profile.restDays, courseId: course.id })}</div>
    ${assessments.filter(a => a.result).length > 1 ? html`<div class="card" style="margin-top:16px"><h3>Assessment history</h3><div class="table-wrap"><table class="t"><thead><tr><th>Date</th><th>Type</th>${Object.keys(assessments.find(a => a.result).result).map(k => html`<th>${SKILL_LABEL[k]}</th>`)}</tr></thead><tbody>
      ${assessments.filter(a => a.result).map(a => html`<tr><td>${new Date(a.t).toLocaleDateString()}</td><td>${a.kind}</td>${Object.keys(assessments.find(a => a.result).result).map(k => html`<td>${a.result[k] ? levelLabel(course, a.result[k].est) : '—'}</td>`)}</tr>`)}</tbody></table></div></div>` : ''}
  </div>`;
  el.querySelector('#sel')?.addEventListener('change', e => { location.hash = `#/analytics/${e.target.value}`; });
}
