// Oral examination (#/oral/<course>/<level>): two unseen situations, led and rated by a person who speaks the language.
import { html, icon } from '../lib/dom.js';
import { store, S, activeCourse } from '../app.js';
import { ensureCourse } from '../core/learner.js';
import { COURSES } from '../data/courses/registry.js';
import { ORAL_CRITERIA, ORAL_MINUTES, oralResult, pickOral } from '../data/oral.js';

export default function oral(el, [id, lv] = []) {
  const course = COURSES[id] || activeCourse();
  if (!course) { el.innerHTML = html`<div class="page narrow"><p>Add a language first.</p></div>`.toString(); return; }
  const level = ORAL_MINUTES[lv] ? lv : 'A1', past = (S().courses[course.id]?.orals || []).filter(o => o.level === level);
  const tasks = pickOral(level, past.flatMap(o => o.tasks)), r = {};
  const intro = () => {
    el.innerHTML = html`<div class="page narrow"><div class="eyebrow">Oral examination · ${course.name}</div><h1 style="margin:6px 0 12px">Speak with a person at ${level}</h1>
      <div class="row" style="gap:6px;flex-wrap:wrap">${Object.keys(ORAL_MINUTES).map(L => html`<a class="btn sm${L === level ? ' primary' : ''}" href="#/oral/${course.id}/${L}">${L}</a>`)}</div>
      <div class="card stack" style="margin-top:14px"><p>You need someone who speaks ${course.name} well: a tutor, friend, relative or exchange partner, in the room or on a call. It takes about ${ORAL_MINUTES[level]} minutes.</p><p>They see two situations you haven’t prepared, surprise you in the middle of each, and rate what they hear. Software can’t judge free speech reliably, so the result is theirs. It is not a certificate.</p></div>
      ${past.length ? html`<div class="card" style="margin-top:14px">${past.slice(-5).map(o => html`<div class="small">${new Date(o.t).toLocaleDateString()}: ${o.mean.toFixed(1)} of 4, ${o.passed ? 'passed' : 'not yet'}</div>`)}</div>` : ''}
      <div class="callout warn" style="margin-top:14px">${icon('info')}<div>Hand the screen to your examiner now. The next page is for them only.</div></div><div class="row" style="margin-top:14px"><span class="spacer"></span><button class="btn primary" data-a="go">I am the examiner</button></div></div>`.toString();
  };
  const sheet = () => {
    el.innerHTML = html`<div class="page narrow"><h1>For the examiner</h1><p class="muted">Speak only ${course.name}. Read the situation out in your own words, let them talk, then bring in the surprise. Don’t correct them.</p>
      ${tasks.map((t, i) => html`<div class="card stack" style="margin-top:14px"><div class="eyebrow">Situation ${i + 1}</div><p><strong>${t.scene}</strong></p><p>Surprise: ${t.twist}</p><p class="muted small">Then ask, in ${course.name}: ${t.follow.join(' ')}</p></div>`)}
      <h2 style="margin:22px 0 4px">What did you hear?</h2><p class="muted small">0 not at all, 2 with difficulty, 3 comfortable for ${level}, 4 clearly better than ${level}</p>
      <div class="card stack" style="margin-top:10px">${ORAL_CRITERIA.map(([k, name]) => html`<div class="row between"><span>${name}</span><span class="row nowrap" style="gap:4px" role="group" aria-label="${name}">${[0, 1, 2, 3, 4].map(n => html`<button class="btn sm${r[k] === n ? ' primary' : ''}" data-k="${k}" data-n="${n}" aria-pressed="${r[k] === n}">${n}</button>`)}</span></div>`)}</div>
      <div class="field" style="margin-top:12px"><label for="note">What should they work on?</label><textarea class="input" id="note" rows="3">${r.note || ''}</textarea></div>
      <div class="row" style="margin-top:14px"><span class="spacer"></span><button class="btn primary" data-a="save" ${oralResult(r) ? '' : 'disabled'}>Save result</button></div></div>`.toString();
  };
  const result = () => {
    const x = oralResult(r), low = ORAL_CRITERIA.filter(([k]) => r[k] < 3);
    store.update(s => { ensureCourse(s, course.id); (s.courses[course.id].orals ||= []).push({ t: Date.now(), level, tasks: tasks.map(t => t.id), ratings: Object.fromEntries(ORAL_CRITERIA.map(([k]) => [k, r[k]])), note: r.note || '', ...x }); });
    el.innerHTML = html`<div class="page narrow"><div class="eyebrow">Oral examination · ${course.name} ${level}</div><h1 style="margin:6px 0 12px">${x.passed ? 'Passed' : 'Not yet'}: ${x.mean.toFixed(1)} of 4</h1><p class="muted">Your examiner’s rating, not a certificate. Passing takes an average of 3 with nothing under 2.</p>
      ${low.length ? html`<div class="card" style="margin-top:14px"><h3>Work on</h3><ul>${low.map(([, n]) => html`<li>${n}</li>`)}</ul></div>` : ''}${r.note ? html`<div class="card" style="margin-top:14px"><h3>From your examiner</h3><p dir="auto">${r.note}</p></div>` : ''}
      <div class="row" style="margin-top:16px"><a class="btn primary" href="#/conversation">Practise conversation</a></div></div>`.toString();
  };
  el.onclick = e => {
    const b = e.target.closest('button'); if (!b) return;
    const t = el.querySelector('#note'); if (t) r.note = t.value.trim();
    if (b.dataset.a === 'go') { sheet(); scrollTo(0, 0); }
    if (b.dataset.k) { const y = scrollY; r[b.dataset.k] = +b.dataset.n; sheet(); scrollTo(0, y); }
    if (b.dataset.a === 'save') { result(); scrollTo(0, 0); }
  };
  intro();
}
