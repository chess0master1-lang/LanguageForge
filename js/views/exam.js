import { html, icon } from '../lib/dom.js';
import { store, S, go } from '../app.js';
import { COURSES } from '../data/courses/index.js';
import { ensureCourse } from '../core/learner.js';
import { hasTTS } from '../core/speech.js';
import { createRunner } from '../ui/runner.js';
import { buildExam, scoreExam, recordExam, EXAM_PASS } from '../core/exam.js';

// Independent level examination (docs/MISSION.md §5): unseen material, one section per skill, pass mark per section.
// #/exam/<course>/<level>
export default function exam(el, [courseId, level = 'A1']) {
  const course = COURSES[courseId];
  if (!course) { go('#/languages'); return; }
  const s = S();
  ensureCourse(s, courseId);
  const past = (s.courses[courseId]?.exams || []).filter(e => e.level === level);
  const attempt = past.length + 1;
  const ex = buildExam(course, s, level, { attempt, tts: hasTTS(course) });
  el.innerHTML = html`<div class="page narrow">
    <div class="eyebrow">${course.name}</div><h1 style="margin:6px 0 8px">${level} examination</h1>
    ${ex ? html`<p class="muted">${ex.note}</p>
      <ul class="small" style="margin:10px 0 0 18px">${ex.sections.map(sec => html`<li><strong>${sec.skill}</strong>: ${sec.items.length} items</li>`)}</ul>
      ${past.length ? html`<p class="small muted" style="margin-top:8px">Previous attempts: ${past.map(p => `${new Date(p.when).toLocaleDateString()} — ${p.passed ? 'passed' : 'not passed'}`).join(' · ')}</p>` : ''}
      <div class="callout" style="margin-top:12px">${icon('info')}<div>Answers here do not change your review schedule. A pass is LanguageForge’s own estimate that you handle unseen ${level} material in every skill; it is not an accredited certificate.</div></div>
      <div class="row" style="margin-top:18px"><button class="btn primary lg" id="start">Begin ${icon('arrow')}</button><a class="btn ghost" href="#/course/${courseId}">Not now</a></div>`
    : html`<p class="muted">Not enough unstudied ${level} material in ${course.name} for an examination yet.</p><a class="btn" href="#/course/${courseId}">Back to the course</a>`}
  </div>`;
  el.querySelector('#start')?.addEventListener('click', () => {
    const results = [];
    const host = document.createElement('div'); el.innerHTML = ''; el.append(host);
    createRunner(host, { course, items: ex.items, exitHref: `#/course/${courseId}`, title: `${level} examination`,
      onAnswer: (e, r) => results.push({ ex: e, ok: r.ok ?? ['correct', 'close', 'accent'].includes(r.verdict), verdict: r.verdict }),
      onFinish: () => {
        const result = scoreExam(ex, results);
        store.update(st => { recordExam(st, courseId, result); });
        host.innerHTML = html`<div class="page narrow"><div class="eyebrow">${course.name}</div><h1 style="margin:6px 0 10px">${level} examination: ${result.passed ? 'passed' : 'not passed'}</h1>
          <div class="table-wrap"><table class="t"><thead><tr><th>Skill</th><th>Score</th><th>Pass mark ${Math.round(EXAM_PASS * 100)}%</th></tr></thead><tbody>
          ${Object.entries(result.bySkill).map(([k, v]) => html`<tr><td>${k}</td><td>${v.correct}/${v.total} (${Math.round(v.score * 100)}%)</td><td>${v.pass ? '✓' : '✗'}</td></tr>`)}</tbody></table></div>
          <p class="small muted" style="margin-top:12px">${result.passed ? `An internal estimate that you handle unseen ${level} material in every skill tested. Not an accredited certificate.` : 'Sections below the pass mark show what to study next; a retake draws a different paper.'}</p>
          <div class="row" style="margin-top:14px"><a class="btn primary" href="#/course/${courseId}">Back to the course</a>${result.passed ? '' : html`<button class="btn" id="retry">Retake with a new paper</button>`}</div></div>`.toString();
        host.querySelector('#retry')?.addEventListener('click', () => exam(el, [courseId, level]));
      } });
  });
}
