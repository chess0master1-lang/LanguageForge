import { html, icon, tl } from '../lib/dom.js';
import { store, S, go, myCourses, tierTag, setActive } from '../app.js';
import { CATALOG, TIERS, KINDS, facets, searchCatalog, byId } from '../data/catalog.js';
import { COURSES, levelLabel } from '../data/courses/index.js';
import { STATUS, allocateMinutes } from '../core/curriculum.js';
import { overall } from '../core/learner.js';
import { dueCards } from '../core/session.js';

export default function languages(el) {
  const f = { q: '', family: '', script: '', kind: '', tier: '' };
  const F = facets();
  const draw = () => {
    const mine = myCourses();
    const alloc = allocateMinutes(S().profile.dailyGoal, mine);
    const results = searchCatalog(f);
    const counts = Object.fromEntries(Object.keys(TIERS).map(t => [t, CATALOG.filter(l => l.tier === t).length]));
    el.innerHTML = html`<div class="page">
      <div class="page-head"><div><h1>Languages</h1><p>Study as many languages as you like. Each has its own goals, timeline, diagnostics and settings.</p></div></div>
      ${mine.length ? html`<div class="section-title" style="margin-top:0"><h2>My languages</h2><span class="small muted">${S().profile.dailyGoal} min/day split by focus</span></div>
      <div class="grid auto">${mine.map(c => {
        const o = overall(c.skills, c.course.framework);
        return html`<div class="lang-card" style="--hue:${c.course.hue}">
          <span class="emblem ${`script-${c.course.script}`}" aria-hidden="true">${c.course.emblem}</span>
          <div class="lang-strip"></div>
          <h3>${c.course.name}</h3>
          <div class="meta">${levelLabel(c.course, o.est)} ${o.n < 8 ? '(estimate pending)' : ''} · ${alloc[c.id] || 0} min/day · ${dueCards(S(), c.id).length} due</div>
          <div class="row" style="margin-top:auto">
            <select class="input" style="min-height:36px;padding:4px 10px;font-size:.85rem;max-width:190px" data-status="${c.id}" aria-label="Focus for ${c.course.name}">${Object.entries(STATUS).map(([k, v]) => html`<option value="${k}" ${c.status === k ? 'selected' : ''}>${v.label}</option>`)}</select>
            <span class="spacer"></span><button class="btn sm primary" data-open="${c.id}">Open</button>
          </div></div>`;
      })}</div>` : html`<div class="callout" style="margin-bottom:10px">${icon('info')}<div>Add your first language below. Start with one of the structured courses, or anything in the catalogue to track it.</div></div>`}

      <div class="section-title"><h2>Library</h2><span class="small muted">${CATALOG.length} languages & varieties · ${counts.structured} structured · ${counts.starter} starter · ${counts.script} experimental · ${counts.catalog} awaiting resources</span></div>
      <div class="card flat stack" style="margin-bottom:16px">
        <div class="row nowrap"><span class="faint">${icon('search')}</span><input class="input" id="q" placeholder="Search by name, endonym, ISO code, region or family…" value="${f.q}" aria-label="Search languages"></div>
        <div class="row">
          ${sel('family', 'All families', F.family)}${sel('script', 'All scripts', F.script)}${sel('kind', 'All types', F.kind, KINDS)}${sel('tier', 'Any support level', F.tier, Object.fromEntries(Object.entries(TIERS).map(([k, v]) => [k, v.label])))}
        </div>
      </div>
      <div class="list card flat" style="padding:4px 16px">${results.map(l => {
        const owned = S().courses[l.course || l.alias];
        return html`<div class="list-item" data-lang="${l.id}" role="button" tabindex="0">
          <div style="width:44px;text-align:center;font-size:1.6rem;color:hsl(${COURSES[l.course]?.hue ?? 30} 50% 45%)" class="${`script-${l.script}`}" aria-hidden="true">${COURSES[l.course]?.emblem || l.name[0]}</div>
          <div style="flex:1;min-width:0"><div class="row" style="gap:8px"><strong>${l.name}</strong>${l.endonym ? html`<span class="muted small">${tl(l.endonym, { script: l.script, dir: ['arabic', 'syriac', 'hebrew'].includes(l.script) ? 'rtl' : 'ltr' })}</span>` : ''}${tierTag(l.tier)}${owned ? html`<span class="tag verified">Studying</span>` : ''}</div>
          <div class="tiny faint">${l.family} · ${l.region} · ${KINDS[l.kind]} · ISO 639-3 <code>${l.iso}</code>${l.note ? ` · ${l.note}` : ''}</div></div>
          ${icon('arrow', 18)}</div>`;
      })}${!results.length ? html`<p class="muted" style="padding:16px 0">No match. Try fewer filters.</p>` : ''}</div>
      <p class="tiny faint" style="margin-top:14px">Identifiers: ISO 639-3 (SIL International). Several varieties share one ISO code (e.g. all Coptic dialects are <code>cop</code>); LanguageForge distinguishes them as separate learning paths. Glottolog codes will be imported from Glottolog’s published data rather than typed by hand.</p>
    </div>`;
    wire();
  };
  const sel = (k, all, opts, labels) => html`<select class="input" style="max-width:220px" data-f="${k}" aria-label="${all}"><option value="">${all}</option>${opts.map(o => html`<option value="${o}" ${f[k] === o ? 'selected' : ''}>${labels?.[o] || o}</option>`)}</select>`;
  function wire() {
    const q = el.querySelector('#q');
    q.oninput = () => { f.q = q.value; const pos = q.selectionStart; draw(); const nq = el.querySelector('#q'); nq.focus(); nq.setSelectionRange(pos, pos); };
    el.onchange = e => {
      const t = e.target;
      if (t.dataset.f) { f[t.dataset.f] = t.value; draw(); }
      if (t.dataset.status) store.update(s => { s.courses[t.dataset.status].status = t.value; });
    };
    el.onclick = e => {
      const open = e.target.closest('[data-open]'); if (open) { setActive(open.dataset.open); go('#/today'); return; }
      const row = e.target.closest('[data-lang]'); if (row) go(`#/add/${row.dataset.lang}`);
    };
    el.onkeydown = e => { const row = e.target.closest('[data-lang]'); if (row && e.key === 'Enter') go(`#/add/${row.dataset.lang}`); };
  }
  draw();
}
