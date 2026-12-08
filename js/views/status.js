import { html, icon } from '../lib/dom.js';

// Development status dashboard (docs/MISSION.md §14): what every catalogue language actually contains, from
// data/registry.json (node scripts/report/registry.mjs). Counts only; nothing here claims a learner reaches a level.
const ORDER = ['not started', 'resources acquired', 'generated pathway', 'curriculum under development', 'partially functional', 'curriculum complete', 'technically validated', 'linguistically reviewed', 'educationally validated'];
const SKILLS = ['speaking', 'listening', 'reading', 'writing', 'grammar', 'vocabulary'];
const mark = s => (s === 'yes' ? '✓' : s === 'part' ? '◐' : '✗');

export default async function status(el) {
  el.innerHTML = '<div class="page"><p class="muted">Loading the registry…</p></div>';
  let reg = null;
  try { reg = await (await fetch('data/registry.json')).json(); } catch { /* no registry yet */ }
  if (!reg) { el.innerHTML = '<div class="page narrow"><div class="card empty"><p>No registry file. Run <code>node scripts/report/registry.mjs</code>.</p></div></div>'; return; }
  let ready = null;
  try { ready = await (await fetch('data/readiness.json')).json(); } catch { /* optional */ }
  const f = { q: '', status: '', gap: '' };
  const langs = reg.languages.filter(l => l.status !== 'via');
  const draw = () => {
    const q = f.q.toLowerCase();
    const list = langs.filter(l => (!q || l.name.toLowerCase().includes(q) || l.id.includes(q)) && (!f.status || l.status === f.status) && (!f.gap || l.gaps?.some(g => g.includes(f.gap))));
    const s = reg.summary;
    el.innerHTML = html`<div class="page">
      <div class="page-head"><div><div class="eyebrow">Development status</div><h1>Language completion</h1>
        <p>Measured from the shipped data on ${s.generated}. Statuses follow the project mission; the top two rungs need native speakers and real learners, so no language holds them yet. <strong>Nothing here claims that a learner reaches a certified level.</strong></p></div></div>
      ${ready ? html`<div class="card" style="margin-bottom:16px"><h2 style="margin:0 0 6px">Is everything there for all four skills, A1 to C1?</h2>
        <p class="muted small">A language counts only when every level has enough to learn each skill. Full lesson outlines are not the same thing.</p>
        <div class="grid auto" style="margin-top:10px">${[['Full lesson outline', 'structural'], ['Speaking', 'speaking'], ['Listening', 'listening'], ['Reading', 'reading'], ['Writing', 'writing'], ['All four skills', 'comprehensive'], ['Tested AI partner', 'partner'], ['Checked by native speakers', 'linguisticReview']].map(([n, k]) => html`<div><div class="tiny faint">${n}</div><strong style="font-size:1.4rem">${ready.summary[k]}</strong></div>`)}</div></div>` : ''}
      <div class="grid auto" style="margin-bottom:16px">
        ${ORDER.map(st => html`<div class="card flat"><div class="tiny faint">${st}</div><div style="font-size:1.6rem;font-weight:700">${s.byStatus[st] || 0}</div></div>`)}
      </div>
      <div class="card flat" style="margin-bottom:14px"><div class="row" style="gap:18px;flex-wrap:wrap">
        <span><strong>${s.languages}</strong> languages · <strong>${s.target200.withCourse}</strong> with a course or sentence pack · <strong>${s.target200.writtenToC1}</strong> written to C1</span>
        <span>Major languages with C2 units: <strong>${s.majorWithC2Units}/${s.majorLanguages}</strong></span>
        <span>Skills ready (✓): ${SKILLS.map(k => `${k} ${s.skills[k]}`).join(' · ')}</span>
        <span>Language data on disk: <strong>${(s.storageMB / 1000).toFixed(2)} GB</strong> of the 200 GB ceiling</span>
        <span>Generated from verified data: ${(s.generatedUnits || 0).toLocaleString()} units (${(s.patternUnits || 0).toLocaleString()} patterns, ${(s.topicUnits || 0).toLocaleString()} topics, ${(s.readingPassages || 0).toLocaleString()} passages, ${s.profiles || 0} profiles)</span>
        <span>Shared A1–C1 task path: ${s.shared.writingTasks} writing, ${s.shared.speakingTasks} speaking tasks</span></div></div>
      <div class="card flat" style="margin-bottom:14px"><div class="row">
        <input class="input" id="q" placeholder="Search a language…" value="${f.q}" style="max-width:240px">
        <select class="input" id="st" style="max-width:260px"><option value="">Any status</option>${ORDER.map(st => html`<option ${f.status === st ? 'selected' : ''}>${st}</option>`)}</select>
        <select class="input" id="gap" style="max-width:260px"><option value="">Any gap</option>${['no written lessons', 'written lessons stop', 'glossed words', 'B2–C1 reading', 'no native audio', 'word recordings only', 'role-plays', 'no C2 units'].map(g => html`<option value="${g}" ${f.gap === g ? 'selected' : ''}>${g}</option>`)}</select>
        <span class="small faint">${list.length} shown</span></div></div>
      <div class="table-wrap"><table class="t"><thead><tr><th>Language</th><th>Target</th><th>Status</th><th>Units A1/A2/B1/B2/C1/C2</th><th>Generated units</th><th>Lessons</th><th>Words</th><th>Sentences (B2–C1)</th><th>Audio</th><th>${SKILLS.map(k => k.slice(0, 3)).join(' ')}</th><th>MB</th><th>Largest gaps</th></tr></thead><tbody>
        ${list.map(l => html`<tr><td><strong>${l.name}</strong> <span class="tiny faint">${l.id}</span></td><td class="small">${l.target || ''}</td><td class="small">${l.status}</td>
          <td class="small">${l.unitsByLevel ? ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'].map(L => l.unitsByLevel[L]).join('/') : ''}</td><td class="small" title="patterns / topics / forms / passages / profile — built from verified data, counted apart from authored lessons">${l.generatedUnits ? l.generatedUnits.toLocaleString() : ''}</td><td class="small">${(l.lessons || 0).toLocaleString()}</td>
          <td class="small">${((l.taughtWords || 0) + (l.coreWords || 0)).toLocaleString()}</td><td class="small">${(l.sentences || 0).toLocaleString()} (${(l.upperSentences || 0).toLocaleString()})</td>
          <td class="small">${[l.fleursClips && `${l.fleursClips} FLEURS`, l.dictationClips && `${l.dictationClips} dictation`, l.tatoebaAudio && `${l.tatoebaAudio.toLocaleString()} Tatoeba`, l.wordRecordings && `${l.wordRecordings} words`].filter(Boolean).join(', ') || '—'}</td>
          <td class="small" style="letter-spacing:.15em">${l.skills ? SKILLS.map(k => mark(l.skills[k])).join(' ') : ''}</td><td class="small">${l.storageMB || ''}</td>
          <td class="small muted">${(l.gaps || []).join('; ') || '—'}</td></tr>`)}</tbody></table></div>
      <p class="tiny faint" style="margin-top:12px">${icon('info', 14)} Human validation: none yet for any language. Full table and method: docs/REGISTRY.md, docs/MISSION.md.</p></div>`;
    const qi = el.querySelector('#q'); qi.oninput = () => { f.q = qi.value; const p = qi.selectionStart; draw(); const n = el.querySelector('#q'); n.focus(); n.setSelectionRange(p, p); };
    el.querySelector('#st').onchange = e => { f.status = e.target.value; draw(); };
    el.querySelector('#gap').onchange = e => { f.gap = e.target.value; draw(); };
  };
  draw();
}
