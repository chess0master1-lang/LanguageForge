import { html, icon } from '../lib/dom.js';
import { METHODS, REFS, EVIDENCE } from '../data/science.js';
import { CUM_HOURS } from '../core/curriculum.js';

export default function science(el) {
  const cited = new Set(METHODS.flatMap(m => m.refs));
  el.innerHTML = html`<div class="page narrow">
    <div class="eyebrow">Learning science</div><h1 style="margin:6px 0 10px">How LanguageForge teaches</h1>
    <p class="muted" style="font-size:1.05rem">The design draws on second-language acquisition research and cognitive psychology. Methods differ in how strong their evidence is — this page says which is which, and where the limits are.</p>

    <div class="card" style="margin-top:18px"><h3>The four strands</h3><p class="small muted" style="margin-top:6px">Following Nation (2007), each daily lesson is budgeted across <strong>meaning-focused input</strong> (reading, listening), <strong>meaning-focused output</strong> (speaking, writing), <strong>language-focused learning</strong> (vocabulary, grammar, script, pronunciation) and <strong>fluency development</strong> (fast work with known material). The default split is roughly equal and shifts with your objectives and your weakest measured skills.</p>
      <div class="blocks" style="max-width:none"><span class="s-input" style="flex:1"></span><span class="s-output" style="flex:1"></span><span class="s-language" style="flex:1"></span><span class="s-fluency" style="flex:1"></span></div></div>

    <div class="stack" style="margin-top:18px">${METHODS.map(m => html`<details class="disc"><summary><span>${m.name}</span><span class="tag ${m.evidence === 'strong' ? 'verified' : m.evidence === 'moderate' ? 'script' : 'starter'}" style="margin-left:auto;margin-right:10px">${EVIDENCE[m.evidence]} evidence</span></summary>
      <p class="small">${m.summary}</p><p class="small"><strong>In LanguageForge:</strong> ${m.used}</p>${m.limits ? html`<p class="small muted"><strong>Limits:</strong> ${m.limits}</p>` : ''}
      <p class="tiny faint">${m.refs.map(r => html`[${r}] `)}</p></details>`)}</div>

    <div class="card" style="margin-top:18px"><h3>Spaced repetition: FSRS</h3><p class="small muted" style="margin-top:6px">Each item has a memory state — <em>stability</em> (days until predicted recall falls to 90%) and <em>difficulty</em>. After each answer, the scheduler updates both and sets the next review near the point you’d likely forget. LanguageForge uses the published FSRS-4.5 formulas with default parameters (Ye, Su & Cao, 2022). Personalised parameter fitting needs a few hundred reviews and is planned.</p></div>
    <div class="card" style="margin-top:16px"><h3>How proficiency is estimated</h3><p class="small muted" style="margin-top:6px">Every answer is evidence about a specific skill at a specific difficulty. An Elo-style model updates each skill estimate in proportion to how surprising the result was, and the uncertainty band narrows as evidence accumulates. Lesson completion alone never raises a level. Labels use CEFR names as an internal approximation — not a certification. Historical and liturgical languages use textual competency stages instead.</p></div>
    <div class="card" style="margin-top:16px"><h3>How timelines are estimated</h3><p class="small muted" style="margin-top:6px">Hours to each level start from Cambridge English guided-learning-hour guidance (≈${CUM_HOURS.slice(1).join(', ')} cumulative hours for A1–C2), multiplied by a language-difficulty factor from the FSI categories and reduced when you already know a related language. These are averages for instructed learners; real progress varies a lot, and B1+ normally requires real conversation practice outside any app.</p></div>
    <div class="card" style="margin-top:16px"><h3>Compared with other apps</h3><p class="small muted" style="margin-top:6px">LanguageForge is designed around goals such as unrestricted practice, explicit grammar, production-heavy exercises and transparent measurement. Whether it produces better outcomes than Duolingo or Rosetta Stone has <strong>not been tested</strong>; no superiority is claimed. A fair test would compare learners on independent proficiency measures (e.g. standardised tests) after equal study time.</p></div>

    <h2 style="margin:26px 0 10px">References</h2>
    <ol class="small" style="padding-left:20px">${Object.entries(REFS).filter(([k]) => cited.has(k) || ['cambridge', 'fsi'].includes(k)).map(([k, v]) => html`<li id="ref-${k}" style="margin-bottom:8px"><span class="tiny faint">[${k}]</span> ${v}</li>`)}</ol>
  </div>`;
}
