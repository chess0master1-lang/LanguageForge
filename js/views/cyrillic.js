import { html, icon, tl } from '../lib/dom.js';
import { store, S, activeCourse, go } from '../app.js';
import { COURSES } from '../data/courses/registry.js';
import { addStudyTime, ensureCourse } from '../core/learner.js';
import { createRunner } from '../ui/runner.js';
import { CYRILLIC, CYRILLIC_STEPS, cyrillicSession } from '../core/cyrillic.js';

/** #/cyrillic/<course>: read the course's language in Cyrillic, in five steps and whole sentences · #/cyrillic/<course>/<n>: one step. */
export default function cyrillic(el, [courseId, n]) {
  const course = COURSES[courseId] || activeCourse(); if (!course || !CYRILLIC.includes(course.id)) { go('#/today'); return; }
  const done = () => S().courses[course.id]?.cyrillic || {}, last = CYRILLIC_STEPS.length;
  if (n == null) {
    const next = [...CYRILLIC_STEPS, 0].findIndex((_, i) => !(done()[i] >= 0.8)), row = (i, title, sub) => html`<a class="card row nowrap" href="#/cyrillic/${course.id}/${i}" style="margin-top:10px;text-decoration:none;color:inherit"><div style="flex:1;min-width:0"><strong>${title}</strong><div class="small muted">${sub}</div></div>
      <span class="tag ${done()[i] >= 0.8 ? 'verified' : ''}">${done()[i] == null ? (i === next ? 'Next' : 'Not started') : `Best ${Math.round(100 * done()[i])}%`}</span></a>`;
    el.innerHTML = html`<div class="page narrow"><a class="btn ghost sm" href="#/course">${icon('back', 16)} Course</a><h1 style="margin:10px 0 4px">Read ${course.name} in Cyrillic</h1>
      <p class="muted">${course.name} is written in two alphabets that match letter for letter. This course uses the Latin one; street signs, newspapers and official papers are often in Cyrillic. Learn to read it in five short steps.</p>
      ${CYRILLIC_STEPS.map((s, i) => row(i, s.title, s.letters.map(l => l[0]).join(' ')))}${row(last, 'Whole sentences', 'Easy sentences of the course, all letters')}
      <p class="small faint" style="margin-top:14px">In Immersion, every text has a button that shows it in Cyrillic.</p></div>`.toString();
    return;
  }
  const i = Math.max(0, Math.min(last, Number(n) || 0)), step = CYRILLIC_STEPS[i]; let t0 = Date.now();
  const run = () => {
    const items = cyrillicSession(course, i), box = el.querySelector('#cy');
    createRunner(box, { course, items, onAnswer: () => {}, onFinish: sm => {
      const share = sm.total ? sm.correct / sm.total : 0;
      store.update(s => { ensureCourse(s, course.id); const c = s.courses[course.id]; c.cyrillic = { ...c.cyrillic, [i]: Math.max(share, c.cyrillic?.[i] || 0) }; addStudyTime(s, course.id, Math.min(30, (Date.now() - t0) / 60000)); }); t0 = Date.now();
      box.innerHTML = html`<div class="card stack"><h2>${sm.correct} of ${sm.total}</h2><p>${share >= 0.8 ? 'You can read these.' : 'Another round will help: the words change each time.'}</p><div class="row">
        ${share >= 0.8 && i < last ? html`<a class="btn primary" href="#/cyrillic/${course.id}/${i + 1}">Next step</a>` : ''}<button class="btn" data-again>Again</button><a class="btn ghost" href="#/cyrillic/${course.id}">All steps</a></div></div>`.toString();
      box.querySelector('[data-again]').onclick = run;
    } });
  };
  el.innerHTML = html`<div class="page narrow"><a class="btn ghost sm" href="#/cyrillic/${course.id}">${icon('back', 16)} All steps</a><div id="cy" style="margin-top:10px">${step ? html`<div class="card stack"><h1>${step.title}</h1>${step.note ? html`<p>${step.note}</p>` : ''}
    <table class="cy-table"><thead><tr><th>Cyrillic</th><th>Latin</th><th>Sounds like</th></tr></thead><tbody>${step.letters.map(([c, l, how]) => html`<tr><td lang="sr-Cyrl">${c.toUpperCase()} ${c}</td><td>${tl(l, course)}</td><td class="small muted">${how}</td></tr>`)}</tbody></table>
    <button class="btn primary lg" data-go>Practise</button></div>` : ''}</div></div>`.toString();
  if (step) el.querySelector('[data-go]').onclick = run; else run();
}
