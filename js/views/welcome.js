import { COURSES } from '../data/courses/registry.js';
import { html, icon, raw, tl } from '../lib/dom.js';
import { store, S, go } from '../app.js';
import { CATALOG, searchCatalog } from '../data/catalog.js';
import { DAILY, OBJECTIVES } from '../core/curriculum.js';
import { addLanguages } from './library.js';

const LV = [['', 'Not at all'], [1, 'Beginner (A1)'], [2, 'Elementary (A2)'], [3, 'Intermediate (B1)'], [4, 'Upper-int. (B2)'], [5, 'Advanced (C1)'], [6, 'Native / C2']];

// The goals most beginners name; the course map offers all of them and can change them at any time.
const GOALS = ['conversational', 'travel', 'family', 'professional', 'academic', 'literature', 'pronunciation', 'heritage'];
const GOALS_OLD = ['historical', 'liturgical', 'literature', 'academic'];   // languages read rather than spoken

// Shown before anything is typed: widely studied languages with a full written course.
const POPULAR = ['es', 'fr', 'de', 'it', 'pt', 'ja', 'ko', 'zh', 'arb', 'ru', 'tr', 'nl'];

/** First visit: pick a language, say whether you are new to it, and start. Everything else can wait or stay as it is. */
export default function welcome(el) {
  const s0 = S(), redo = s0.profile.onboarded || Object.keys(s0.courses).length > 0;
  const known = s0.profile.known.slice();
  let minutes = s0.profile.dailyGoal || 15, name = s0.profile.name || '', pick = null, q = '', goals = [], step = redo ? 1 : 0;
  const card = l => html`<button class="opt" data-pick="${l.id}"><strong>${l.name}</strong>${l.endonym ? html`<span>${tl(l.endonym, { script: l.script, dir: ['arabic', 'hebrew', 'syriac'].includes(l.script) ? 'rtl' : 'ltr' })}</span>` : ''}</button>`;
  const found = () => {
    const list = q.trim() ? searchCatalog({ q }).filter(l => l.tier !== 'catalog').slice(0, 12) : POPULAR.map(id => CATALOG.find(l => l.id === id)).filter(Boolean);
    return list.length ? list.map(card).join('') : '<p class="muted">No course by that name yet. Try another spelling.</p>';
  };
  const choose = () => html`
    <div class="eyebrow" style="margin-top:2vh">LanguageForge</div>
    <h1 style="margin:6px 0 10px">Which language do you want to learn?</h1>
    <p class="muted">Free, no limits, and your progress stays on your device.</p>
    <div class="field" style="margin:16px 0 12px"><label for="wq">Search all languages</label><input class="input" id="wq" type="search" autocomplete="off" placeholder="For example Swahili" value="${q}"></div>
    <div class="optgrid" id="found" style="grid-template-columns:repeat(auto-fill,minmax(140px,1fr))">${raw(found())}</div>`;
  const old = () => COURSES[pick?.course || pick?.id]?.framework === 'textual';
  const start = () => html`
    ${redo ? '' : html`<button class="btn ghost sm" data-act="back">${icon('back', 16)} Languages</button>`}
    <h1 style="margin:10px 0 10px">${redo ? 'Your profile' : pick.name}</h1>
    <h3 id="tl">Minutes a day</h3>
    <div class="optgrid" role="group" aria-labelledby="tl" style="margin-top:8px;grid-template-columns:repeat(auto-fill,minmax(100px,1fr))">${[...new Set([...DAILY, minutes])].sort((x, y) => x - y).map(m => html`<button class="opt" data-min="${m}" aria-pressed="${m === minutes}"><strong>${m} min</strong><span>${m <= 15 ? 'Light' : m <= 30 ? 'Steady' : m <= 60 ? 'Serious' : 'Intensive'}</span></button>`)}</div>
    ${redo ? '' : html`<h3 id="gl" style="margin-top:18px">What for? <span class="small muted" style="font-weight:400">Optional. ${old() ? 'Words and texts' : 'Words and conversations'} for it come first.</span></h3>
    <div class="row" role="group" aria-labelledby="gl" style="flex-wrap:wrap;gap:8px;margin-top:8px">${(old() ? GOALS_OLD : GOALS).map(k => html`<button class="chip ${goals.includes(k) ? 'on' : ''}" data-goal="${k}" aria-pressed="${goals.includes(k)}">${OBJECTIVES[k].label}</button>`)}</div>`}
    <details class="card flat" style="margin-top:16px" ${redo || known.length ? 'open' : ''}><summary>Your name and languages you already know (optional)</summary>
      <div class="field" style="margin-top:12px"><label for="nm">What should we call you?</label><input class="input" id="nm" value="${name}" autocomplete="given-name"></div>
      <p class="small muted" style="margin:12px 0 8px">A language you know helps with related ones, for example Spanish with Italian.</p>
      <div class="stack" id="known">${known.map((k, i) => html`<div class="row nowrap"><select class="input" aria-label="Language" data-k="${i}" data-f="id">${CATALOG.map(c => html`<option value="${c.id}" ${c.id === k.id ? 'selected' : ''}>${c.name}</option>`)}</select>
        <select class="input" aria-label="Level" style="max-width:150px" data-k="${i}" data-f="level">${LV.slice(1).map(([v, l]) => html`<option value="${v}" ${Number(v) === k.level ? 'selected' : ''}>${l}</option>`)}</select>
        <button class="btn ghost icon" data-del="${i}" aria-label="Remove">${icon('x')}</button></div>`)}</div>
      <button class="btn sm" data-act="add-known" style="margin-top:8px">${icon('plus', 16)} Add a language I know</button></details>
    ${redo ? html`<div class="row" style="margin-top:20px"><button class="btn primary lg" data-act="save">Save</button></div>`
      : html`<div class="stack" style="margin-top:20px"><button class="btn primary lg block" data-act="new">I’m new: start my first lesson ${icon('arrow')}</button>
        <button class="btn lg block" data-act="some">I know some: find my level</button></div>`}`;
  const draw = () => { el.innerHTML = html`<div class="page narrow">${step ? start() : choose()}</div>`.toString(); const w = el.querySelector('#wq'); if (w) w.oninput = () => { q = w.value; el.querySelector('#found').innerHTML = found(); }; };
  const keep = () => { name = el.querySelector('#nm')?.value ?? name; };
  const save = () => store.update(s => { s.profile.name = name.trim(); s.profile.known = known; s.profile.dailyGoal = minutes; s.profile.onboarded = true; });
  el.onclick = async e => {
    const b = e.target.closest('button'); if (!b) return;
    keep();
    if (b.dataset.pick) { pick = CATALOG.find(l => l.id === b.dataset.pick); step = 1; draw(); window.scrollTo(0, 0); }
    if (b.dataset.act === 'back') { step = 0; goals = []; draw(); }
    if (b.dataset.act === 'add-known') { known.push({ id: 'en', level: 6 }); draw(); }
    if (b.dataset.del) { known.splice(Number(b.dataset.del), 1); draw(); }
    if (b.dataset.goal) { const g = b.dataset.goal; goals = goals.includes(g) ? goals.filter(x => x !== g) : [...goals, g]; b.classList.toggle('on', goals.includes(g)); b.setAttribute('aria-pressed', goals.includes(g)); }
    if (b.dataset.min) { minutes = Number(b.dataset.min); draw(); }
    if (b.dataset.act === 'save') { save(); go('#/settings'); }
    if (b.dataset.act === 'new' || b.dataset.act === 'some') {
      b.disabled = true; b.textContent = 'Getting your course…';
      const id = pick.course || pick.id;
      const { ensureCourse } = await import('../data/packs.js'), { nextLesson } = await import('../core/lessons.js');
      const course = await ensureCourse(pick.id).catch(() => null);
      if (!course || course.stub) { draw(); el.querySelector('[data-act=new]').insertAdjacentHTML('beforebegin', '<div class="callout warn" role="alert">The course could not be downloaded. Check your connection and try again.</div>'); return; }
      save(); addLanguages([pick.id]); if (goals.length) store.update(s => { if (s.courses[id]) s.courses[id].goals = goals; });
      const first = b.dataset.act === 'new' ? nextLesson(S(), course) : null;
      go(b.dataset.act === 'some' ? `#/assess/${id}/placement` : first ? `#/lesson/${id}/U${first.id}` : `#/lesson/${id}/quick`);
    }
  };
  el.onchange = e => {
    const t = e.target; if (t.dataset.k == null) return;
    const k = known[Number(t.dataset.k)]; if (t.dataset.f === 'id') k.id = t.value; else k.level = Number(t.value);
  };
  draw();
}
