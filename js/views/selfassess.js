import { html, icon } from '../lib/dom.js';
import { store, S, go } from '../app.js';
import { byId } from '../data/catalog.js';
import { COURSES, levelLabel } from '../data/courses/registry.js';
import { candoSkills } from '../data/cando.js';
import { ensureCourse, SKILL_LABEL } from '../core/learner.js';
import { levelTimeline, fmtDays } from '../core/curriculum.js';

const LABEL = { ...SKILL_LABEL, writing: 'Writing / translation' };

export default function selfassess(el, [catId]) {
  const cat = byId[catId];
  if (!cat) { go('#/library'); return; }
  const course = COURSES[cat.course || cat.alias] || null;
  const skills = candoSkills(cat, course);
  const prev = course ? S().courses[course.id]?.skills : S().tracked?.[catId]?.levels;
  const picks = Object.fromEntries(skills.map(([k]) => [k, Math.round(prev?.[k]?.est ?? prev?.[k] ?? 0)]));
  const lab = i => course ? levelLabel(course, i) : ['Pre-A1', 'A1', 'A2', 'B1', 'B2', 'C1', 'C2'][i];

  el.innerHTML = html`<div class="page narrow">
    <a class="btn ghost sm" href="#/languages">${icon('back', 16)} My languages</a>
    <div class="eyebrow" style="margin-top:12px">${cat.name} · optional</div><h1 style="margin:6px 0 8px">Self-assessment</h1>
    <p class="muted">For each skill, tick the <strong>highest</strong> statement that is true for you. It takes about two minutes. This is self-report: it sets a starting point, and ${course ? 'the adaptive placement test and your answers in lessons then measure your real level.' : 'it lets you plan and track this language until lessons are available.'}</p>
    <form id="f" class="stack-lg" style="margin-top:18px">${skills.map(([k, list]) => html`<fieldset class="card" style="border:1px solid var(--line)"><legend class="eyebrow" style="padding:0 6px">${LABEL[k] || k}</legend>
      <label class="list-item" style="cursor:pointer"><input type="radio" name="${k}" value="0" ${picks[k] === 0 ? 'checked' : ''}> <span class="small">None of these yet</span></label>
      ${list.map((t, i) => html`<label class="list-item" style="cursor:pointer;align-items:flex-start"><input type="radio" name="${k}" value="${i + 1}" ${picks[k] === i + 1 ? 'checked' : ''} style="margin-top:4px"> <span><span class="tag">${lab(i + 1)}</span> <span class="small">${t}</span></span></label>`)}</fieldset>`)}
      <div class="row"><span class="spacer"></span><button class="btn primary lg">Save my levels ${icon('arrow')}</button></div>
    </form>
    <p class="tiny faint" style="margin-top:14px">Statements follow the idea of the CEFR self-assessment grid (Council of Europe); wording is LanguageForge’s own. Results are labelled “self-assessed”, never as certified proficiency.</p></div>`;

  el.querySelector('#f').onsubmit = e => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const levels = Object.fromEntries(skills.map(([k]) => [k, Number(fd.get(k) || 0)]));
    store.update(s => {
      if (course) {
        const cs = ensureCourse(s, course.id);
        for (const [k, v] of Object.entries(levels)) {
          const key = k === 'writing' ? 'writing' : k;
          if (!cs.skills[key]) continue;
          if (cs.skills[key].n < 6) cs.skills[key] = { est: v, n: 2 }; // never overrides measured evidence
        }
        // Vocabulary/grammar start from the lower of reading and writing (heritage speakers often differ).
        const core = Math.min(levels.reading ?? 0, levels.writing ?? levels.reading ?? 0);
        for (const k of ['vocabulary', 'grammar']) if (cs.skills[k] && cs.skills[k].n < 6 && levels[k] == null) cs.skills[k] = { est: core, n: 2 };
        cs.selfAssessed = Date.now();
      } else {
        s.tracked = s.tracked || {};
        s.tracked[catId] = { ...(s.tracked[catId] || { added: Date.now(), minutes: 15 }), levels, assessed: Date.now() };
      }
      s.assessments.push({ t: Date.now(), courseId: course?.id || catId, kind: 'self', result: Object.fromEntries(Object.entries(levels).map(([k, v]) => [k, { est: v, n: 1, accuracy: null, self: true }])) });
    });
    const overall = Object.values(levels).reduce((a, b) => a + b, 0) / Object.values(levels).length;
    const tl = levelTimeline(course?.id || catId, overall, course ? (S().courses[course.id]?.path?.minutes || 30) : (S().tracked[catId].minutes || 15), S().profile.known);
    el.innerHTML = html`<div class="page narrow"><div class="card pad-lg"><div class="eyebrow">${cat.name}</div><h2 style="margin-top:6px">Self-assessed: about ${lab(Math.round(overall))}</h2>
      <div class="table-wrap" style="margin-top:14px"><table class="t"><thead><tr><th>Skill</th><th>Self-assessed</th></tr></thead><tbody>${Object.entries(levels).map(([k, v]) => html`<tr><td>${LABEL[k] || k}</td><td>${lab(v)}</td></tr>`)}</tbody></table></div>
      ${tl[0] ? html`<p style="margin-top:14px"><strong>Next level:</strong> ${lab(tl[0].from)} → ${lab(tl[0].to)} ≈ ${fmtDays(tl[0].days)} at ${course ? (S().courses[course.id]?.path?.minutes || 30) : S().tracked[catId].minutes} min/day.</p>` : ''}
      <div class="row" style="margin-top:16px">${course ? html`<a class="btn primary" href="#/assess/${course.id}/placement">Verify with the placement test</a><a class="btn" href="#/add/${cat.id}/path">Plan my path</a>` : html`<a class="btn primary" href="#/languages">Back to my languages</a>`}</div></div></div>`;
  };
}
