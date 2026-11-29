import { html, icon } from '../lib/dom.js';
import { store, S, go } from '../app.js';
import { CATALOG } from '../data/catalog.js';
import { DAILY } from '../core/curriculum.js';

const LV = [['', 'Not at all'], [1, 'Beginner (A1)'], [2, 'Elementary (A2)'], [3, 'Intermediate (B1)'], [4, 'Upper-int. (B2)'], [5, 'Advanced (C1)'], [6, 'Native / C2']];

export default function welcome(el) {
  let step = 0;
  const known = S().profile.known.slice();
  let minutes = S().profile.dailyGoal || 30;
  let name = S().profile.name || '';
  const draw = () => {
    el.innerHTML = html`<div class="page narrow">${[intro, profile, time][step]()}</div>`;
    wire();
  };
  const intro = () => html`
    <div class="hero" style="margin-top:4vh">
      <div class="eyebrow">Welcome to</div>
      <h1 style="margin-top:6px">LanguageForge</h1>
      <p class="sub">A personal language school that runs on your device: structured courses, a modern spaced-repetition engine, grammar you can actually read, pronunciation practice, graded reading and conversation — with no hearts, no energy, and no limits on how much you study.</p>
      <div class="grid g3" style="margin-top:22px">
        <div class="card flat"><strong>Honest about content</strong><p class="small muted">Every language shows exactly how complete its course is. Nothing is fabricated to pad a list.</p></div>
        <div class="card flat"><strong>Measured, not guessed</strong><p class="small muted">Skill estimates come from your answers and always show their uncertainty.</p></div>
        <div class="card flat"><strong>Yours</strong><p class="small muted">Progress is stored locally and works offline. Export a backup any time.</p></div>
      </div>
      <div class="row" style="margin-top:24px"><button class="btn primary lg" data-act="next">Set up my profile ${icon('arrow')}</button></div>
    </div>`;
  const profile = () => html`
    <div class="eyebrow">Step 1 of 2</div><h1 style="margin:6px 0 10px">About you</h1>
    <p class="muted">Languages you already know let LanguageForge transfer what you know (e.g. Spanish → Italian, Egyptian Arabic → MSA) and avoid re-teaching it.</p>
    <div class="card stack" style="margin-top:18px">
      <div class="field"><label for="nm">What should we call you? (optional)</label><input class="input" id="nm" value="${name}" autocomplete="given-name"></div>
      <div class="field"><label>Languages you already know</label>
        <div class="stack" id="known">${known.map((k, i) => html`<div class="row nowrap"><select class="input" data-k="${i}" data-f="id">${CATALOG.map(c => html`<option value="${c.id}" ${c.id === k.id ? 'selected' : ''}>${c.name}</option>`)}</select>
          <select class="input" style="max-width:210px" data-k="${i}" data-f="level">${LV.slice(1).map(([v, l]) => html`<option value="${v}" ${Number(v) === k.level ? 'selected' : ''}>${l}</option>`)}</select>
          <button class="btn ghost icon" data-del="${i}" aria-label="Remove">${icon('x')}</button></div>`)}</div>
        <button class="btn sm" data-act="add-known" style="align-self:flex-start">${icon('plus', 16)} Add a language I know</button>
        <p class="tiny faint">You can also note that you speak a language but can’t read it — the placement test measures skills separately.</p></div>
    </div>
    <div class="row" style="margin-top:20px"><button class="btn ghost" data-act="back">Back</button><span class="spacer"></span><button class="btn primary lg" data-act="next">Continue ${icon('arrow')}</button></div>`;
  const time = () => html`
    <div class="eyebrow">Step 2 of 2</div><h1 style="margin:6px 0 10px">Your daily time</h1>
    <p class="muted">This is your total across all languages; the scheduler splits it for you. You can always study more — nothing locks.</p>
    <div class="optgrid" style="margin-top:18px">${DAILY.map(m => html`<button class="opt" data-min="${m}" aria-pressed="${m === minutes}"><strong>${m} min</strong><span>${m <= 15 ? 'Light' : m <= 30 ? 'Steady' : m <= 60 ? 'Serious' : 'Intensive'}</span></button>`)}</div>
    <div class="field" style="margin-top:14px;max-width:240px"><label for="cm">Custom (minutes)</label><input class="input" id="cm" type="number" min="5" max="480" value="${DAILY.includes(minutes) ? '' : minutes}"></div>
    <div class="row" style="margin-top:24px"><button class="btn ghost" data-act="back">Back</button><span class="spacer"></span><button class="btn primary lg" data-act="finish">Choose my first language ${icon('arrow')}</button></div>`;
  function wire() {
    el.onclick = e => {
      const b = e.target.closest('button'); if (!b) return;
      if (b.dataset.act === 'next') { name = el.querySelector('#nm')?.value ?? name; step++; draw(); }
      if (b.dataset.act === 'back') { step--; draw(); }
      if (b.dataset.act === 'add-known') { known.push({ id: 'en', level: 6 }); name = el.querySelector('#nm').value; draw(); }
      if (b.dataset.del) { known.splice(Number(b.dataset.del), 1); draw(); }
      if (b.dataset.min) { minutes = Number(b.dataset.min); draw(); }
      if (b.dataset.act === 'finish') {
        const cm = Number(el.querySelector('#cm').value); if (cm >= 5) minutes = cm;
        store.update(s => { s.profile.name = name.trim(); s.profile.known = known; s.profile.dailyGoal = minutes; s.profile.onboarded = true; });
        go('#/languages');
      }
    };
    el.onchange = e => {
      const t = e.target; if (t.dataset.k == null) return;
      const k = known[Number(t.dataset.k)]; if (t.dataset.f === 'id') k.id = t.value; else k.level = Number(t.value);
    };
  }
  draw();
}
