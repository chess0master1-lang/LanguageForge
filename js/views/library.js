import { html, icon, tl, toast } from '../lib/dom.js';
import { store, S, go, tierTag, ceilingTag, readinessTag, c1Readiness } from '../app.js';
import { CATALOG, TIERS, KINDS, facets, searchCatalog } from '../data/catalog.js';
import { COURSES } from '../data/courses/registry.js';
import { ensureCourse } from '../core/learner.js';
import { packByCode } from '../data/pack-index.js';

const RTL = ['arabic', 'syriac', 'hebrew'];
export const courseFor = l => COURSES[l.course || l.alias] || null;
export function isMine(s, l) { const cid = courseFor(l)?.id || (l.pack ? l.course : null); return cid ? !!s.courses[cid] : !!s.tracked?.[l.id]; }

/** Add catalogue entries to “my languages”: courses get a study record, others are tracked. */
export function addLanguages(ids) {
  let added = 0;
  store.update(s => {
    const hasPrimary = Object.values(s.courses).some(c => c.status === 'primary');
    for (const id of ids) {
      const l = CATALOG.find(x => x.id === id); if (!l || isMine(s, l)) continue;
      const cid = courseFor(l)?.id || (l.pack ? l.course : null);
      if (cid) { const cs = ensureCourse(s, cid); cs.status = !hasPrimary && added === 0 ? 'primary' : 'secondary'; if (!s.profile.active) s.profile.active = cid; }
      else { s.tracked = s.tracked || {}; s.tracked[l.id] = { added: Date.now(), minutes: 15, levels: null }; }
      added++;
    }
  });
  return added;
}

export default function library(el) {
  const f = { q: '', family: '', script: '', kind: '', tier: '', group: 'family' };
  const sel = new Set();
  const F = facets();
  const draw = () => {
    const s = S();
    const results = searchCatalog(f);
    const counts = Object.fromEntries(Object.keys(TIERS).map(t => [t, CATALOG.filter(l => l.tier === t).length]));
    const groups = {};
    for (const l of results) {
      const g = f.group === 'family' ? l.family.split(' › ')[0] : f.group === 'region' ? l.region.split(/[,(]/)[0].trim() : f.group === 'support' ? TIERS[l.tier].label : l.name[0].toUpperCase();
      (groups[g] = groups[g] || []).push(l);
    }
    const order = Object.keys(groups).sort((a, b) => f.group === 'support' ? Object.values(TIERS).findIndex(t => t.label === a) - Object.values(TIERS).findIndex(t => t.label === b) : a.localeCompare(b));
    const selectBox = (k, all, opts, labels) => html`<select class="input" style="max-width:220px" data-f="${k}" aria-label="${all}"><option value="">${all}</option>${opts.map(o => html`<option value="${o}" ${f[k] === o ? 'selected' : ''}>${labels?.[o] || o}</option>`)}</select>`;
    el.innerHTML = html`<div class="page">
      <div class="page-head"><div><h1>Language Library</h1><p>Every language and variety in LanguageForge. Tick as many as you want to learn and add them in one go — each gets its own plan, level, streak and optional diagnostic.</p></div></div>
      <div class="grid g3" style="margin-bottom:16px">${Object.entries(TIERS).map(([k, t]) => html`<button class="card flat" data-tier="${k}" style="text-align:left;cursor:pointer;${f.tier === k ? 'border-color:var(--accent)' : ''}"><div class="row">${tierTag(k)}<strong>${counts[k]}</strong></div><p class="tiny muted tier-desc" style="margin-top:6px">${t.desc}</p></button>`)}</div>
      <div class="card flat stack" style="margin-bottom:16px">
        <div class="row nowrap"><span class="faint">${icon('search')}</span><input class="input" id="q" placeholder="Search name, endonym, ISO code, region, family…" value="${f.q}" aria-label="Search languages"></div>
        <div class="row">${selectBox('family', 'All families', F.family)}${selectBox('script', 'All scripts', F.script)}${selectBox('kind', 'All types', F.kind, KINDS)}
          <div class="seg" aria-label="Group by">${[['family', 'Family'], ['region', 'Region'], ['support', 'Support'], ['az', 'A–Z']].map(([k, lbl]) => html`<button data-group="${k}" aria-pressed="${f.group === k}">${lbl}</button>`)}</div></div>
      </div>
      ${order.map(g => html`<div class="section-title" style="margin:22px 0 8px"><h3>${g}</h3><span class="tiny faint">${groups[g].length}</span></div>
        <div class="card flat" style="padding:2px 14px">${groups[g].map(l => {
          const mine = isMine(s, l); const c = courseFor(l);
          return html`<label class="list-item" style="cursor:pointer">
            <input type="checkbox" data-pick="${l.id}" ${sel.has(l.id) || mine ? 'checked' : ''} ${mine ? 'disabled' : ''} aria-label="Select ${l.name}" style="width:20px;height:20px;flex:none">
            <span style="width:36px;text-align:center;font-size:1.4rem;color:hsl(${c?.hue ?? 30} 50% 45%)" class="${`script-${l.script}`}" aria-hidden="true">${c?.emblem || l.name[0]}</span>
            <span style="flex:1;min-width:0"><span class="row" style="gap:8px"><strong>${l.name}</strong>${l.endonym ? html`<span class="muted small">${tl(l.endonym, { script: l.script, dir: RTL.includes(l.script) ? 'rtl' : 'ltr' })}</span>` : ''}${tierTag(l.tier)}${ceilingTag(l)}${readinessTag(l)}${l.via ? html`<span class="tag">via ${l.via}</span>` : ''}${l.pack && (packByCode[l.pack]?.n || 0) < 300 ? html`<span class="tag">Phrasebook-size</span>` : ''}${mine ? html`<span class="tag verified">Added</span>` : ''}</span>
              <span class="tiny faint">${l.region} · ${KINDS[l.kind]} · ISO <code>${l.iso}</code>${l.glottocode ? html` · <a href="https://glottolog.org/resource/languoid/id/${l.glottocode}" target="_blank" rel="noopener" onclick="event.stopPropagation()">${l.glottocode}</a>` : ''}${l.pack ? ` · ${(packByCode[l.pack]?.n || 0).toLocaleString()} Tatoeba sentences${packByCode[l.pack]?.audio ? `, ${packByCode[l.pack].audio} with native audio` : ''}` : ''}${l.note ? ` · ${l.note}` : ''}</span></span>
            <a class="btn ghost sm" href="#/add/${l.id}" title="Details">${icon('info', 16)}</a></label>`;
        })}</div>`)}
      ${!results.length ? html`<p class="muted">No match. Try fewer filters.</p>` : ''}
      <div style="height:80px"></div>
    </div>
    <div id="lib-bar"></div>`;
    drawBar();
    const q = el.querySelector('#q'); q.oninput = () => { f.q = q.value; const p = q.selectionStart; draw(); const n = el.querySelector('#q'); n.focus(); n.setSelectionRange(p, p); };
  };
  function drawBar() {
    const bar = el.querySelector('#lib-bar'); if (!bar) return;
    bar.innerHTML = sel.size ? html`<div style="position:fixed;left:50%;transform:translateX(-50%);bottom:calc(84px + env(safe-area-inset-bottom));z-index:45;width:min(560px,calc(100% - 32px))" class="card row between"><span><strong>${sel.size}</strong> selected</span><span class="row"><button class="btn ghost sm" data-a="clear">Clear</button><button class="btn primary" data-a="add">Add to my languages ${icon('arrow', 18)}</button></span></div>`.toString() : '';
  }
  el.onchange = e => {
    const t = e.target;
    if (t.dataset.f) { f[t.dataset.f] = t.value; draw(); }
    if (t.dataset.pick) { t.checked ? sel.add(t.dataset.pick) : sel.delete(t.dataset.pick); drawBar(); }
  };
  el.onclick = e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.group) { f.group = b.dataset.group; draw(); }
    if (b.dataset.tier) { f.tier = f.tier === b.dataset.tier ? '' : b.dataset.tier; draw(); }
    if (b.dataset.a === 'clear') { sel.clear(); draw(); }
    if (b.dataset.a === 'add') { const n = addLanguages([...sel]); toast(`${n} language${n === 1 ? '' : 's'} added.`); go('#/languages'); }
  };
  draw();
}
