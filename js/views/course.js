// Course map: sections → units → lessons, with progress, “skip to here”, and the mistake notebook.
// Engine: js/core/lessons.js (structure, lessons, progress) and js/core/mistakes.js (notebook).
import { html, icon, toast, tl } from '../lib/dom.js';
import { store, S, activeCourse } from '../app.js';
import { COURSES } from '../data/courses/registry.js';
import { ensureCourse } from '../core/learner.js';
import { courseOutline, courseProgress, lessonsDone, skippedUnits, unitComplete, KIND_SKILL } from '../core/lessons.js';
import { mistakeList, mistakeStats, mistakeDue, MASTER_STREAK } from '../core/mistakes.js';
import { OBJECTIVES } from '../core/curriculum.js';
import { goalsOf } from '../core/goals.js';
import { provenText } from '../core/proof.js';
import { weeklyReport, reportLines, recommendations } from '../core/report.js';

const PAGE = 30;
const KIND_ICON = { audio: 'volume', sounds: 'volume', talk: 'chat', learn: 'book', words: 'vault', listen: 'volume', speak: 'mic', write: 'pen', read: 'book', review: 'practice', test: 'award', grammar: 'grammar', dialogue: 'chat', roleplay: 'chat', letters: 'pen' };

export default function course(el, [courseId, focus]) {
  const c = COURSES[courseId] || activeCourse();
  if (!c) { el.innerHTML = html`<div class="page narrow"><div class="card empty"><a class="btn primary" href="#/library">Add a language</a></div></div>`; return; }
  if (!S().courses[c.id]) store.update(s => ensureCourse(s, c.id));
  const render = () => {
    const s = S();
    const outline = courseOutline(c);
    const prog = courseProgress(s, c);
    const done = lessonsDone(s, c.id);
    const skipped = skippedUnits(s, c);
    const ms = mistakeStats(s, c.id);
    const next = prog.next;
    const curSec = next ? outline.sections.findIndex(sec => sec.units.some(u => u.unit.n === next.unit)) : 0;
    const openSec = focus === 'mistakes' ? -1 : curSec;
    el.innerHTML = html`<div class="page">
      <div class="page-head"><div><div class="eyebrow">${c.name}</div><h1 style="margin-top:6px">Course map</h1>
        <p>${outline.sections.length} sections · ${outline.units.toLocaleString()} units · ${outline.lessons.toLocaleString()} lessons. Each unit has lessons for new material, listening, speaking, writing, reading, review and a unit test.</p></div>
        ${next ? html`<a class="btn primary lg" href="#/lesson/${c.id}/U${next.id}">${prog.lessonsDone ? 'Continue' : 'Start'}: ${next.title} ${icon('arrow')}</a>` : ''}</div>
      <div class="grid g3">
        <div class="card"><div class="stat"><div class="v">${prog.lessonsDone.toLocaleString()} / ${prog.lessons.toLocaleString()}</div><div class="k">lessons done</div></div><div class="bar" style="margin-top:10px"><i style="width:${Math.min(100, (prog.lessonsDone / Math.max(1, prog.lessons)) * 100)}%"></i></div></div>
        <div class="card"><div class="stat"><div class="v">${prog.unitsDone.toLocaleString()} / ${prog.units.toLocaleString()}</div><div class="k">units complete${prog.unitsSkipped ? ` · ${prog.unitsSkipped.toLocaleString()} skipped` : ''}</div></div><p class="tiny faint" style="margin-top:8px">A unit is complete when its test is passed with 80% or every lesson is done.</p></div>
        <div class="card"><div class="k" style="margin-bottom:6px">Level examinations</div><div class="row" style="gap:6px;flex-wrap:wrap">${['A1', 'A2', 'B1', 'B2', 'C1'].map(L => html`<a class="btn sm${(S().courses[c.id]?.exams || []).some(e => e.level === L && e.passed) ? ' primary' : ''}" href="#/exam/${c.id}/${L}" title="Unseen ${L} material, pass mark 80% per section">${L}</a>`)}</div><div class="tiny faint" style="margin-top:6px">The paper can’t test conversation: a level also needs the <a href="#/oral/${c.id}/A1">oral examination</a>. Not accredited certificates.</div>${c.framework === 'textual' ? '' : html`<div class="small" style="margin-top:6px">${provenText(s, c)}</div>`}</div>
        <div class="card"><div class="stat"><div class="v">${ms.open}</div><div class="k">mistakes in your notebook · ${ms.fixed} fixed</div></div>
          ${ms.due ? html`<a class="btn sm primary" style="margin-top:10px" href="#/lesson/${c.id}/mistakes">Fix ${ms.due} now</a>` : html`<p class="tiny faint" style="margin-top:8px">${ms.open ? 'Partly fixed items come back tomorrow.' : 'Anything you get wrong is noted here and comes back until you get it right on separate days.'}</p>`}</div>
      </div>
      ${c.id === 'sr' ? html`<a class="card row nowrap" href="#/cyrillic/sr" style="margin-top:16px;text-decoration:none;color:inherit"><div><strong>Read Serbian in Cyrillic</strong><div class="small muted">Five short steps, then whole sentences. Signs and newspapers often use it.</div></div></a>` : ''}
      ${(() => { const recs = recommendations(s, c); const rep = weeklyReport(s, c); return html`<div class="grid g2" style="margin-top:16px">
        <div class="card"><h3>Recommended for you</h3>${recs.length ? html`<div class="stack" style="margin-top:8px">${recs.map(r => html`<a class="card flat" style="text-decoration:none;color:inherit;padding:10px 12px" href="${r.href}"><strong>${r.label}</strong><div class="tiny faint">${r.why}</div></a>`)}</div>` : html`<p class="small muted">You have finished every lesson in this course.</p>`}</div>
        <div class="card"><h3>Your week</h3><ul class="small" style="margin:8px 0 0;padding-left:18px">${reportLines(rep).map(l => html`<li style="margin-bottom:4px">${l}</li>`)}</ul>${rep.level ? html`<p class="tiny faint" style="margin-top:6px">Current estimate: about ${rep.level.label} (an internal estimate from your answers, not a certificate).</p>` : ''}</div></div>`; })()}
      <div class="card" style="margin-top:16px"><h3 id="goals-h">What do you want ${c.name} for?</h3><p class="small muted">Words, conversations and texts for these goals come first. Every goal still leads through all four skills.</p>
        <div class="row" role="group" aria-labelledby="goals-h" style="flex-wrap:wrap;gap:8px;margin-top:10px">${Object.entries(OBJECTIVES).filter(([k]) => goalsOf(s.courses[c.id]).includes(k) || (c.framework === 'textual') === ['liturgical', 'historical'].includes(k) || (c.framework === 'textual' && ['literature', 'academic'].includes(k))).map(([k, x]) => html`<button class="chip ${goalsOf(s.courses[c.id]).includes(k) ? 'on' : ''}" data-goal="${k}" aria-pressed="${goalsOf(s.courses[c.id]).includes(k)}">${x.label}</button>`)}</div></div>
      ${ms.open ? notebook(s, c, ms, focus === 'mistakes') : ''}
      <div class="section-title"><h2>Sections</h2><span class="small muted">Lessons can be done in any order; the Continue button follows the path.</span></div>
      <div class="stack" id="sections">${outline.sections.map((sec, i) => { const ps = prog.sections[i]; return html`<details class="card" data-sec="${i}" ${i === openSec ? 'open' : ''}>
        <summary class="row between" style="cursor:pointer"><span><strong>${sec.name}</strong> <span class="tag">${sec.level}</span></span><span class="small muted">${ps.units} units · ${ps.lessonsDone}/${ps.lessons} lessons${ps.unitsDone ? ` · ${ps.unitsDone} complete` : ''}</span></summary>
        <div class="sec-body" style="margin-top:10px"></div></details>`; })}</div>
      <p class="tiny faint" style="margin-top:14px">${c.corpus || outline.sections.some(x => x.part === 1) ? 'Sentence units use real, human-translated sentences from Tatoeba (CC BY 2.0 FR); their difficulty bands are automatic estimates from sentence length and word frequency, not a certified CEFR rating.' : ''} Written units are authored for LanguageForge and pending native-speaker review.</p>
    </div>`;
    const fill = (det, from = 0) => {
      const sec = outline.sections[Number(det.dataset.sec)];
      const body = det.querySelector('.sec-body');
      const slice = sec.units.slice(from, from + PAGE);
      const rows = slice.map(({ unit, lessons }) => {
        const d = lessons.filter(l => done[l.id]).length;
        const sk = skipped.has(unit.n);
        const complete = !sk && d && unitComplete(s, c, unit);
        const nextL = lessons.find(l => !done[l.id]) || lessons[0];
        const isNow = next && next.unit === unit.n;
        return html`<div class="unit-node ${complete || sk ? 'done' : isNow ? 'now' : ''}" style="margin-bottom:10px"><div class="unit-dot">${complete ? icon('check', 20) : (unit.k || unit.n)}</div>
          <div style="min-width:0;flex:1"><div class="row between"><strong>${unit.title}</strong><span class="tiny faint">${sk ? 'Skipped (placed above) · ' : ''}${d}/${lessons.length}</span></div>
          <p class="small muted" style="margin:4px 0">${unit.goal}</p>
          <div class="row" style="flex-wrap:wrap;gap:6px;margin-top:6px">${lessons.map(l => html`<a class="chip ${done[l.id] ? 'on' : ''}" href="${l.kind === 'audio' || l.kind === 'talk' ? `#/${l.kind}/${c.id}/${l.id}` : `#/lesson/${c.id}/U${l.id}`}" title="${l.title} · ${KIND_SKILL[l.kind] || ''}">${done[l.id] ? icon('check', 14) : icon(KIND_ICON[l.kind] || 'book', 14)} ${l.title.length > 34 ? `${l.title.slice(0, 32)}…` : l.title}</a>`)}</div>
          <div class="row" style="margin-top:8px"><a class="btn sm ${isNow ? 'primary' : ''}" href="#/lesson/${c.id}/U${nextL.id}">${d ? 'Continue' : 'Start'} ${icon('arrow', 14)}</a></div></div></div>`;
      });
      const more = from + PAGE < sec.units.length;
      body.insertAdjacentHTML('beforeend', html`${rows}${more ? html`<button class="btn sm" data-more="${from + PAGE}">Show ${Math.min(PAGE, sec.units.length - from - PAGE)} more units (${sec.units.length - from - PAGE} left)</button>` : ''}
        ${from === 0 && Number(det.dataset.sec) > 0 ? html`<div class="row" style="margin-top:8px;flex-wrap:wrap"><a class="btn sm" href="#/lesson/${c.id}/J${det.dataset.sec}">Test out to here</a><button class="btn sm ghost" data-skipto="${det.dataset.sec}">Skip without a test</button><span class="tiny faint">A 20-question test on everything before this section; 80% moves you here. Skipped items stay in Practice and the Vault.</span></div>` : ''}`.toString());
      det.dataset.filled = '1';
    };
    el.querySelectorAll('details[data-sec]').forEach(det => {
      if (det.open) fill(det);
      det.addEventListener('toggle', () => { if (det.open && !det.dataset.filled) fill(det); });
    });
    el.onclick = e => {
      const gb = e.target.closest('[data-goal]');
      if (gb) {
        const g = gb.dataset.goal;
        store.update(st => { const cs = ensureCourse(st, c.id), now = goalsOf(cs); cs.goals = now.includes(g) ? now.filter(x => x !== g) : [...now, g]; if (!cs.goals.length && cs.path) cs.path.objectives = []; });
        const on = goalsOf(S().courses[c.id]).includes(g); gb.classList.toggle('on', on); gb.setAttribute('aria-pressed', on); return;
      }
      const m = e.target.closest('[data-more]');
      if (m) { const det = m.closest('details'); const from = Number(m.dataset.more); m.remove(); det.querySelector('[data-skipto]')?.parentElement.remove(); fill(det, from); return; }
      const sk = e.target.closest('[data-skipto]');
      if (sk) {
        const i = Number(sk.dataset.skipto);
        const prev = outline.sections[i - 1];
        const last = prev.units[prev.units.length - 1].unit;
        store.update(st => { const cs = ensureCourse(st, c.id); cs.skipUnits = last.n; cs.unitScheme = 2; });
        toast(`Skipped to ${outline.sections[i].name}. A short check of earlier material will appear in reviews if you get things wrong.`);
        render();
      }
    };
  };
  render();
}

function notebook(s, c, ms, open) {
  const list = mistakeList(s, c.id).slice(0, 15);
  return html`<details class="card" style="margin-top:16px" ${open ? 'open' : ''}><summary class="row between" style="cursor:pointer"><span><strong>Mistake notebook</strong></span><span class="small muted">${ms.open} open · ${ms.due} due now · ${ms.fixing} being fixed · ${ms.fixed} fixed</span></summary>
    <p class="small muted" style="margin-top:8px">Every wrong answer is written down here. It comes back in your lessons and reviews until you get it right ${MASTER_STREAK} times in a row on at least two different days; a new miss starts it again.</p>
    ${ms.byCategory.length ? html`<p class="small" style="margin-top:6px">Most common: ${ms.byCategory.slice(0, 5).map(x => `${x.label} (${x.n})`).join(', ')}</p>` : ''}
    <div class="table-wrap" style="margin-top:10px"><table class="t"><thead><tr><th>Question</th><th>You answered</th><th>Answer</th><th>Progress</th></tr></thead><tbody>
      ${list.map(m => html`<tr><td>${m.prompt || '(audio)'}</td><td>${m.given || '—'}</td><td>${tl(m.want || '', c)}</td><td class="tiny">${m.misses}× missed · ${m.streak}/${MASTER_STREAK} right${mistakeDue(m) ? '' : ' · back tomorrow'}</td></tr>`)}</tbody></table></div>
    ${ms.due ? html`<div class="row" style="margin-top:10px"><a class="btn primary" href="#/lesson/${c.id}/mistakes">Practise ${ms.due} mistake${ms.due > 1 ? 's' : ''} now ${icon('arrow', 16)}</a><a class="btn" href="#/practice/${c.id}/mistakes">Unlimited practice</a></div>` : ''}
  </details>`;
}
