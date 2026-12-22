import { html, icon } from '../lib/dom.js';
import { store, S, go } from '../app.js';
import { COURSES } from '../data/courses/registry.js';
import { ensureCourse } from '../core/learner.js';
import { hasTTS } from '../core/speech.js';
import { createRunner } from '../ui/runner.js';
import { buildExam, scoreExam, recordExam, noteExamAnswer, voidPaper, EXAM_PASS } from '../core/exam.js';
import { proofAt, confirmable, PROOF_GAP } from '../core/proof.js';
import { ORAL_MINUTES } from '../data/oral.js';

// Independent level examination (docs/MISSION.md §5): unseen material, one section per skill, pass mark per section.
// #/exam/<course>/<level>. Its “speaking” section is single sentences said aloud, so it is shown under that name; conversation is
// examined by a person in #/oral, and a level counts as passed only with both.
const label = k => (k === 'speaking' ? 'sentences aloud' : k);
export default function exam(el, [courseId, level = 'A1']) {
  const course = COURSES[courseId];
  if (!course) { go('#/languages'); return; }
  const s = S();
  ensureCourse(s, courseId);
  const past = (s.courses[courseId]?.exams || []).filter(e => e.level === level);
  const attempt = past.length + 1, spoken = (s.courses[courseId]?.orals || []).some(o => o.level === level && o.passed);
  const oralLine = ORAL_MINUTES[level] ? html`<p class="small" style="margin-top:12px">${spoken ? `You have passed the ${level} oral examination.` : html`This paper can’t test conversation. For that, take the <a href="#/oral/${courseId}/${level}">${level} oral examination</a> with someone who speaks ${course.name}.`}</p>` : '';
  const ex = buildExam(course, s, level, { attempt, tts: hasTTS(course) });
  el.innerHTML = html`<div class="page narrow">
    <div class="eyebrow">${course.name}</div><h1 style="margin:6px 0 8px">${level} examination</h1>
    ${ex ? html`<p class="muted">${ex.note}</p>
      <ul class="small" style="margin:10px 0 0 18px">${ex.sections.map(sec => html`<li><strong>${label(sec.skill)}</strong>: ${sec.items.length} items</li>`)}</ul>
      ${past.length ? html`<p class="small muted" style="margin-top:8px">Previous attempts: ${past.map(p => `${new Date(p.when).toLocaleDateString()} — ${voidPaper(p) ? 'not counted (a fault in the app scored it 0)' : p.passed ? 'passed' : 'not passed'}`).join(' · ')}</p>` : ''}
      <div class="callout" style="margin-top:12px">${icon('info')}<div>Answers here do not change your review schedule. A pass is LanguageForge’s own estimate that you handle unseen ${level} material; it is not an accredited certificate. If you leave early, the paper is not scored and the questions you answered no longer count as unseen.${s.profile.noAudioUntil > Date.now() ? ' Listening is paused at the moment, so that section would be left out.' : ''}</div></div>${oralLine}
      <div class="row" style="margin-top:18px"><button class="btn primary lg" id="start">Begin ${icon('arrow')}</button><a class="btn ghost" href="#/course/${courseId}">Not now</a></div>`
    : html`<p class="muted">Not enough unstudied ${level} material in ${course.name} for an examination yet.</p><a class="btn" href="#/course/${courseId}">Back to the course</a>`}
  </div>`;
  el.querySelector('#start')?.addEventListener('click', () => {
    const results = [];
    const host = document.createElement('div'); el.innerHTML = ''; el.append(host);
    createRunner(host, { course, items: ex.items.map(x => ({ ...x, hint: null })), exam: true, requeue: false, exitHref: `#/course/${courseId}`, title: `${level} examination`,
      onAnswer: (e, r) => { store.update(st => noteExamAnswer(st, courseId, e)); results.push({ ex: e, ok: r.ok ?? ['correct', 'close', 'accent'].includes(r.verdict), verdict: r.verdict }); },
      onFinish: () => {
        const result = scoreExam(ex, results);
        store.update(st => { recordExam(st, courseId, result); });
        const seen = course.framework === 'textual' ? [] : ['reading', 'listening', 'writing'].map(k => [k, proofAt(S(), courseId, k, level)]).filter(([, p]) => p.state === 'once'), open = seen.filter(([k]) => confirmable(S(), course, k, level)), stuck = seen.filter(x => !open.includes(x)).map(([k]) => k);
        const from = Math.max(0, ...open.map(([, p]) => p.first + PROOF_GAP * 86400000)), left = Object.values(result.bySkill).some(x => x.incomplete);
        const again = html`${open.length ? html`<p class="small">One good day is not yet proof. Pass ${open.map(([k]) => k).join(', ')} again ${from > Date.now() ? `from ${new Date(from).toLocaleDateString()} on` : 'in another paper'}, with other questions, and ${level} counts as shown in <a href="#/analytics/${courseId}">Analytics</a>.</p>` : ''}${stuck.length ? html`<p class="small">This course has too few questions left to confirm ${stuck.join(' and ')} at ${level} with a second paper.</p>` : ''}`;
        host.innerHTML = html`<div class="page narrow"><div class="eyebrow">${course.name}</div><h1 style="margin:6px 0 10px">${level} examination: ${left ? 'not complete' : !result.passed ? 'not passed' : spoken || !ORAL_MINUTES[level] ? 'passed' : 'paper passed, oral still to take'}</h1>
          <div class="table-wrap"><table class="t"><thead><tr><th>Skill</th><th>Score</th><th>Pass mark ${Math.round(EXAM_PASS * 100)}%</th></tr></thead><tbody>
          ${Object.entries(result.bySkill).map(([k, v]) => html`<tr><td>${label(k)}</td><td>${v.incomplete ? '–' : `${v.correct}/${v.total} (${Math.round(v.score * 100)}%)`}</td><td>${v.incomplete ? 'left out' : v.pass ? '✓' : '✗'}</td></tr>`)}</tbody></table></div>
          <p class="small muted" style="margin-top:12px">${result.passed ? `An internal estimate that you handle unseen ${level} material in every section above. Not an accredited certificate.` : left ? 'Some questions were left out, so those sections are neither passed nor failed.' : 'Sections below the pass mark show what to study next; a retake draws a different paper.'}</p>${again}${oralLine}
          <div class="row" style="margin-top:14px"><a class="btn primary" href="#/course/${courseId}">Back to the course</a>${result.passed ? '' : html`<button class="btn" id="retry">Retake with a new paper</button>`}</div></div>`.toString();
        host.querySelector('#retry')?.addEventListener('click', () => exam(el, [courseId, level]));
      } });
  });
}
