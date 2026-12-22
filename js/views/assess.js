import { html, icon } from '../lib/dom.js';
import { store, S, go } from '../app.js';
import { COURSES, levelLabel } from '../data/courses/registry.js';
import { createDiagnostic, profileFrom } from '../core/diagnostic.js';
import { askedBefore, metTexts, usedInExams } from '../core/exam.js';
import { ensureCourse, SKILL_LABEL, uncertainty } from '../core/learner.js';
import { hasTTS } from '../core/speech.js';
import { createRunner } from '../ui/runner.js';
import { rangeBar, ticks } from '../ui/charts.js';
import * as X from '../core/exercises.js';

export default function assess(el, [courseId, kind = 'placement']) {
  const course = COURSES[courseId];
  if (!course) { go('#/languages'); return; }
  const s = S();
  const cs = s.courses[courseId];
  const monthly = kind === 'monthly';
  const exclude = new Set();
  if (monthly) for (const c of Object.entries(s.cards).map(([id, x]) => ({ ...x, id }))) if (c.courseId === courseId && c.reps) { exclude.add(c.id); const v = course.byVocabId[c.ref]; if (v) { exclude.add(v.t); if (v.ex) exclude.add(v.ex[0]); } else if (c.kind === 's') exclude.add(c.ref); }
  const selfLevels = cs ? Object.fromEntries(Object.entries(cs.skills).map(([k, v]) => [k, v.est])) : {};

  el.innerHTML = html`<div class="page narrow">
    <div class="eyebrow">${course.name}</div><h1 style="margin:6px 0 8px">${monthly ? 'Monthly assessment' : 'Placement assessment'}</h1>
    <p class="muted">Each skill is measured separately and the difficulty adapts to your answers. ${monthly ? 'Words, sentences and texts you have met in lessons are left out, so this measures how far your skills carry to new material. Grammar questions can come back.' : 'It’s fine to get things wrong — that’s how it finds your level.'}</p>
    <div class="callout" style="margin-top:12px">${icon('info')}<div>Results are internal CEFR-style estimates${course.framework === 'textual' ? ' (textual competency stages for this language)' : ''}, not certified proficiency. Measurement is limited to the levels for which content exists (${course.units.map(u => u.level).filter((v, i, a) => a.indexOf(v) === i).join(', ')}); if you exceed them, the result says so.</div></div>
    <div class="row" style="margin-top:18px"><button class="btn primary lg" id="start">Begin ${icon('arrow')}</button><a class="btn ghost" href="#/today">Not now</a></div></div>`;
  el.querySelector('#start').onclick = () => run();

  // met in lessons, in Immersion or in an examination paper
  function metNow() { const met = metTexts(course, S()), asked = askedBefore(course, usedInExams(S(), courseId)); return t => met(t) || asked({ t }); }

  function run() {
    const diag = createDiagnostic(course, { selfLevels, perSkill: 6, tts: hasTTS(course), exclude, met: monthly ? metNow() : null });
    if (!diag.skills.length) { el.innerHTML = '<div class="page narrow"><p>Not enough content to assess this language yet.</p></div>'; return; }
    const host = document.createElement('div'); host.className = 'page';
    el.innerHTML = ''; el.append(host);
    createRunner(host, {
      course, exitHref: '#/today',
      next: () => diag.next(),
      header: ex => html`<p class="tiny faint" style="margin:-6px 0 12px">Measuring: <strong>${SKILL_LABEL[ex.skill]}</strong> · ${Object.values(diag.state).reduce((a, x) => a + x.asked, 0) + 1} of ~${diag.total}</p>`.toString(),
      onAnswer: (ex, r) => diag.answer(ex, r.verdict === 'correct' || r.verdict === 'close' || r.verdict === 'accent'),
      onFinish: () => done(diag),
    });
  }

  function done(diag) {
    const res = diag.result();
    const prof = profileFrom(res);
    store.update(st => {
      const c = ensureCourse(st, courseId);
      for (const [k, r] of Object.entries(res)) c.skills[k] = { est: r.est, n: Math.max(c.skills[k]?.n || 0, r.n * 2) };
      const core = ['vocabulary', 'grammar'].map(k => res[k]?.est).filter(x => x != null);
      if (!monthly && core.length) c.placed = Math.min(...core);
      st.assessments.push({ t: Date.now(), courseId, kind, result: res, profile: prof });
    });
    const freeTask = X.freeWriteExercise(course, res.writing?.est || 1);
    el.innerHTML = html`<div class="page narrow">
      <div class="eyebrow">${course.name} · results</div><h1 style="margin:6px 0 14px">Your proficiency profile</h1>
      <div class="card">${Object.entries(res).map(([k, r]) => html`<div class="skill-row"><strong>${SKILL_LABEL[k]}</strong>${rangeBar(r.est, uncertainty({ n: r.n * 2 }), r.n)}<span class="r small">${levelLabel(course, r.est)}${r.ceiling ? '+ (ceiling)' : ''} · ${Math.round(r.accuracy * 100)}%</span></div>`)}
        <div style="margin-left:132px">${ticks(course.framework === 'textual' ? ['Pre', 'Fnd', 'Guid', 'Ind', 'Std', 'Adv', 'Spec'] : ['Pre', 'A1', 'A2', 'B1', 'B2', 'C1', 'C2'])}</div></div>
      ${(() => { const missing = (course.framework === 'textual' ? [] : ['reading', 'listening', 'writing', 'speaking']).filter(k => !res[k]); return missing.length ? html`<div class="callout" style="margin-top:12px">${icon('info')}<div>Not measured here: ${missing.map(k => SKILL_LABEL[k]).join(', ')}. ${missing.includes('listening') && !hasTTS(course) ? `Listening needs a ${course.name} voice on this device. ` : ''}${monthly && missing.some(k => k !== 'speaking' && (k !== 'listening' || hasTTS(course))) ? 'You have met all the material here that could measure the rest, so nothing new was left to ask. ' : ''}Speaking can’t be scored reliably by a browser; use Conversation and Timed speaking to build evidence.</div></div>` : ''; })()}
      ${Object.values(res).some(r => r.ceiling) ? html`<div class="callout warn" style="margin-top:12px">${icon('info')}<div>You answered the hardest available items correctly in at least one skill. Your true level there may be higher than LanguageForge can currently measure.</div></div>` : ''}
      <div class="grid g2" style="margin-top:16px">
        <div class="card"><h3>Strengths</h3><p class="muted">${prof.strong.map(k => SKILL_LABEL[k]).join(', ') || '—'}</p></div>
        <div class="card"><h3>Priorities</h3><p class="muted">${prof.weak.map(k => SKILL_LABEL[k]).join(', ') || '—'}</p></div>
      </div>
      <div class="card" style="margin-top:16px"><h3>Recommended focus</h3><ul>${prof.priorities.map(p => html`<li>${p}</li>`)}</ul></div>
      ${monthly ? html`<div class="card" style="margin-top:16px"><h3>Spontaneous task</h3><p class="muted small">Can-do check — write freely, then rate yourself in Practice → Free writing. Prompt: <em>${freeTask.prompt}</em></p></div>` : ''}
      <div class="row" style="margin-top:20px"><span class="spacer"></span>
        ${monthly ? html`<a class="btn primary lg" href="#/analytics">See analytics</a>` : html`<a class="btn primary lg" href="#/add/${course.catalogId}/path">Build my learning path ${icon('arrow')}</a>`}</div></div>`;
  }
}
