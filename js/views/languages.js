import { html, icon, toast } from '../lib/dom.js';
import { store, S, go, myCourses, tierTag, ceilingTag, readinessTag, c1Readiness, setActive } from '../app.js';
import { CATALOG, byId } from '../data/catalog.js';
import { levelLabel } from '../data/courses/registry.js';
import { STATUS, allocateMinutes, levelTimeline, fmtDays } from '../core/curriculum.js';
import { overall } from '../core/learner.js';
import { dueCards } from '../core/session.js';

const CEFR = ['Pre-A1', 'A1', 'A2', 'B1', 'B2', 'C1', 'C2'];

/** “A1 → A2 ≈ 3 months at 15 min/day” */
export function nextLevelText(id, est, minutes, known, course = null) {
  const t = levelTimeline(id, est, Math.max(5, minutes || 15), known)[0];
  if (!t) return 'Top level reached';
  const lab = i => (course ? levelLabel(course, i) : CEFR[i]);
  return `${lab(t.from)} → ${lab(t.to)} ≈ ${fmtDays(t.days)} at ${Math.max(5, minutes || 15)} min/day`;
}

export default function languages(el) {
  const draw = () => {
    const s = S();
    const mine = myCourses();
    const alloc = allocateMinutes(s.profile.dailyGoal, mine);
    const tracked = Object.entries(s.tracked || {}).filter(([id]) => byId[id]);
    el.innerHTML = html`<div class="page">
      <div class="page-head"><div><h1>My languages</h1><p>Everything you’re learning or tracking. Your ${s.profile.dailyGoal} min/day is split by each language’s focus. Times to the next level assume you study every day at that pace.</p></div>
        <a class="btn primary" href="#/library">${icon('plus')} Add from the Library</a></div>
      ${!mine.length && !tracked.length ? html`<div class="card pad-lg empty">${icon('globe', 32)}<h2>No languages yet</h2><p>Open the Library to see every language and pick the ones you want.</p><a class="btn primary" href="#/library">Open the Library</a></div>` : ''}
      ${mine.length ? html`<div class="grid auto">${mine.map(c => {
        const o = overall(c.skills, c.course.framework);
        const cat = CATALOG.find(l => l.course === c.id);
        const mins = alloc[c.id] || 0;
        return html`<div class="lang-card" style="--hue:${c.course.hue}">
          <span class="emblem ${`script-${c.course.script}`}" aria-hidden="true">${c.course.emblem}</span>
          <div class="row">${tierTag(cat?.tier || 'starter')}${ceilingTag(cat || { id: c.id })}${readinessTag(cat)}</div>
          <h3>${c.course.name}</h3>
          <div class="meta">${levelLabel(c.course, o.est)}${o.n < 8 ? ' (provisional)' : ''} · ${mins} min/day · ${dueCards(s, c.id).length} due</div>
          <div class="small" style="font-weight:600">${nextLevelText(c.id, o.est, mins || c.path?.minutes, s.profile.known, c.course)}</div>
          ${(() => { const r = c1Readiness(cat); return r ? html`<details class="tiny"><summary class="faint">What this app offers on the way to C1</summary><ul style="margin:6px 0 0;padding-left:16px">${r.checks.map(x => html`<li>${x.ok === 'yes' ? '✓' : x.ok === 'part' ? '◐' : '✗'} ${x.label}</li>`)}</ul>${r.verdict === 'partial' ? html`<p class="faint" style="margin-top:4px">Open material in this language isn’t yet enough to reach C1 from this app alone.</p>` : ''}</details>` : ''; })()}
          <div class="row" style="gap:6px"><a class="btn sm" href="#/assess/${c.id}/placement">Placement test</a><a class="btn sm" href="#/selfassess/${cat?.id || c.id}">Self-assess</a><a class="btn sm" href="#/add/${cat?.id || c.id}/path">Plan</a></div>
          <div class="row" style="margin-top:auto">
            <select class="input" style="min-height:36px;padding:4px 10px;font-size:.85rem;max-width:180px" data-status="${c.id}" aria-label="Focus for ${c.course.name}">${Object.entries(STATUS).map(([k, v]) => html`<option value="${k}" ${c.status === k ? 'selected' : ''}>${v.label}</option>`)}</select>
            <span class="spacer"></span><button class="btn sm primary" data-open="${c.id}">Study</button>
          </div></div>`;
      })}</div>` : ''}
      ${tracked.length ? html`<div class="section-title"><h2>Tracking</h2><span class="small muted">No lessons yet — plan, self-assess and log progress</span></div>
        <div class="card flat" style="padding:4px 16px">${tracked.map(([id, t]) => {
          const l = byId[id]; const lv = t.levels ? Object.values(t.levels).reduce((a, b) => a + b, 0) / Object.values(t.levels).length : 0;
          return html`<div class="list-item"><div style="flex:1;min-width:0"><div class="row"><strong>${l.name}</strong>${tierTag(l.tier)}</div>
            <div class="tiny faint">${t.levels ? `Self-assessed ${CEFR[Math.round(lv)]}` : 'Not assessed yet'} · ${nextLevelText(id, lv, t.minutes, s.profile.known)}</div></div>
            <label class="tiny faint">min/day <input class="input" type="number" min="5" max="240" value="${t.minutes}" data-tmin="${id}" style="width:76px;min-height:34px;padding:4px 8px"></label>
            <a class="btn sm" href="#/selfassess/${id}">Self-assess</a><button class="btn sm ghost" data-untrack="${id}" aria-label="Remove ${l.name}">${icon('x', 16)}</button></div>`;
        })}</div>
        <p class="tiny faint" style="margin-top:8px">These languages are tracked honestly: LanguageForge has no lessons for them yet and will not invent any. You’ll see them move up the Library as reliable material is added.</p>` : ''}
    </div>`;
  };
  el.onchange = e => {
    const t = e.target;
    if (t.dataset.status) store.update(s => { s.courses[t.dataset.status].status = t.value; });
    if (t.dataset.tmin) { store.update(s => { s.tracked[t.dataset.tmin].minutes = Math.max(5, Number(t.value) || 15); }); draw(); }
    if (t.dataset.status) draw();
  };
  el.onclick = e => {
    const open = e.target.closest('[data-open]'); if (open) { setActive(open.dataset.open); go(`#/lesson/${open.dataset.open}`); return; }
    const un = e.target.closest('[data-untrack]'); if (un && confirm('Stop tracking this language?')) { store.update(s => { delete s.tracked[un.dataset.untrack]; }); toast('Removed.'); draw(); }
  };
  draw();
}
