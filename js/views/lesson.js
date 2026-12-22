import { html, raw, icon, tl, fmtMin, dayKey } from '../lib/dom.js';
import { store, S, go, myCourses, md } from '../app.js';
import { COURSES, levelLabel } from '../data/courses/registry.js';
import { buildDailyLesson, dueCards, exerciseForCard, practiceGenerator } from '../core/session.js';
import { allocateMinutes } from '../core/curriculum.js';
import { addStudyTime, retentionStats, overall, weakest, SKILL_LABEL, ensureCourse } from '../core/learner.js';
import { hasTTS, hasSR, speak } from '../core/speech.js';
import { createRunner } from '../ui/runner.js';
import { recorder, celebrate } from '../ui/record.js';
import { scriptOf, joiningForms, drillGlyph } from '../data/scripts.js';
import { fmtMorph, srcLine, audioUrlOf } from '../core/exercises.js';
import { streakState, MILESTONES, earnFreezes } from '../core/streak.js';
import { wordsMet, buildUnitLesson, markLessonDone, buildJumpTest, markJump, JUMP_PASS } from '../core/lessons.js';
import { mistakeItems, mistakeStats } from '../core/mistakes.js';
import { memoryCheck, saveMemoryCheck } from '../core/next.js';

const STRAND = { language: 'Language-focused learning', input: 'Meaning-focused input', output: 'Meaning-focused output', fluency: 'Fluency development' };

export default function lesson(el, [courseId, mode]) {
  const course = COURSES[courseId];
  if (!course) { go('#/today'); return; }
  store.update(s => ensureCourse(s, courseId));
  const s0 = S();
  const before = snapshot(courseId);
  const streakBefore = streakState(s0);
  const minutes = mode === 'quick' ? 5 : allocateMinutes(s0.profile.dailyGoal, myCourses().filter(c => c.status !== 'paused'))[courseId] || s0.courses[courseId]?.path?.minutes || 15;
  const opts = { tts: hasTTS(course), sr: hasSR(course) };
  // Unit lessons (#/lesson/<course>/U<lesson id>) come from the course map; “mistakes” runs the mistake notebook.
  const unitLessonId = typeof mode === 'string' && mode.startsWith('U') ? mode.slice(1) : null;
  const jumpIndex = typeof mode === 'string' && /^J\d+$/.test(mode) ? Number(mode.slice(1)) : null;
  const exitHref = unitLessonId || jumpIndex != null || mode === 'mistakes' ? `#/course/${courseId}` : '#/today';
  let plan;
  if (unitLessonId && /\.audio$/.test(unitLessonId)) { location.replace(`#/audio/${courseId}/${unitLessonId}`); return; }   // replace: the browser’s Back must not land on this redirect
  if (unitLessonId && /\.talk(\.\d+)?$/.test(unitLessonId)) { location.replace(`#/talk/${courseId}/${unitLessonId}`); return; }
  if (jumpIndex != null) plan = buildJumpTest(s0, course, jumpIndex, opts);
  else if (unitLessonId) plan = buildUnitLesson(s0, course, unitLessonId, opts);
  else if (mode === 'mistakes') {
    const items = mistakeItems(s0, course, 20, Date.now(), opts);
    plan = { blocks: items.length ? [{ id: 'mistakes', title: 'Fix your mistakes', strand: 'language', objective: `${items.length} item${items.length > 1 ? 's' : ''} you got wrong before. Each comes back until you get it right three times in a row, on at least two days.`, items }] : [], unit: null };
  } else if (mode === 'review') {
    const due = dueCards(s0, courseId).slice(0, 80).map(([id, c]) => exerciseForCard(course, id, c, opts)).filter(Boolean);
    plan = { blocks: due.length ? [{ id: 'review', title: 'Spaced review', strand: 'language', objective: `${due.length} items due — retrieve them before they fade.`, items: due }] : [], unit: null };
  } else if (mode === 'memory') {
    const m = memoryCheck(s0, course, opts);
    plan = { memory: m?.days, blocks: m ? [{ id: 'memory', title: `Memory check: ${m.days} days later`, strand: 'language', objective: `${m.items.length} words you have not seen for at least ${m.days} days. No hints and no second tries, so the result is honest.`, items: m.items }] : [], unit: null };
  } else plan = buildDailyLesson(s0, course, minutes, opts);

  const rec = recorder();
  const all = { mistakes: [], total: 0, correct: 0, ms: 0, newWords: [] };
  let bi = 0;
  let introStart = 0;
  const t0 = Date.now();

  if (!plan.blocks.length) {
    el.innerHTML = html`<div class="page narrow"><div class="card pad-lg empty">${icon('check', 32)}<h2>Nothing due right now</h2><p>${mode === 'review' ? 'All reviews are done. ' : mode === 'memory' ? 'No memory check is due: it needs ten words you have not seen for a week. ' : mode === 'mistakes' ? 'No mistakes are due: partly fixed ones come back tomorrow. ' : unitLessonId ? 'This lesson has no exercises on this device yet. ' : ''}Keep learning with new material or free practice.</p>
      <div class="row" style="justify-content:center;margin-top:14px"><a class="btn primary" href="#/lesson/${courseId}">Today’s lesson</a><a class="btn" href="#/practice">Practice</a></div></div></div>`;
    return;
  }

  function header(b) {
    return html`<div class="block-head"><div class="eyebrow"><span>Part ${bi + 1} of ${plan.blocks.length}</span><span>·</span><span>${STRAND[b.strand]}</span></div><h2 style="margin-top:4px">${b.title}</h2><p class="muted small" style="margin-top:4px">${b.objective}</p></div>`;
  }

  function nextBlock() {
    const b = plan.blocks[bi];
    if (!b) return finish();
    if (b.intro) return intro(b);
    runBlock(b);
  }

  function intro(b) {
    introStart = Date.now();
    const page = html`<div class="page narrow">${header(b)}
      ${b.intro.kind === 'vocab' ? html`<div class="stack">${b.intro.items.map(v => html`<div class="intro-card">
        <div class="row between"><span class="t">${tl(v.t, course)}</span>${v.audio || opts.tts ? html`<button class="btn ghost icon sm" data-say="${v.t}" data-url="${audioUrlOf(v) || ''}" aria-label="Play">${icon('volume', 18)}</button>` : ''}</div>
        ${v.tr ? html`<div class="muted">${v.tr}</div>` : ''}
        <div><strong>${v.sentence ? (v.en.join(' · ') || 'Listen, then write what you hear (no English translation in the source)') : v.g}</strong> ${v.sentence ? '' : html`<span class="tiny faint">${v.pos}${v.gen ? ` · ${v.gen}` : ''}${v.reg ? ` · ${v.reg}` : ''}</span>`}</div>
        ${b.intro.newWords?.[v.id]?.length ? html`<div class="tiny"><span class="tag">New</span> ${b.intro.lookup ? html`${b.intro.newWords[v.id].slice(0, 6).map(w => html`<button class="btn ghost sm" data-def="${w}" title="Look up in Wiktionary">${tl(w, course)}</button> `)}<span class="faint">tap a word for its dictionary entry</span><div class="def-out small" hidden></div>` : b.intro.newWords[v.id].slice(0, 4).map(w => tl(w, course)).reduce((acc, x, i) => i ? html`${acc}, ${x}` : x, '')}</div>` : ''}
        ${v.audio ? html`<div class="tiny faint">Native audio: ${v.audio[1]} · ${v.audio[2]}${v.audio[3] ? ` · ${v.audio[3]}` : ''}</div>` : ''}
        ${v.tatoeba ? html`<div class="tiny faint">Tatoeba #${v.tatoeba} · CC BY 2.0 FR</div>` : ''}${v.src ? html`<div class="tiny faint">${srcLine(v.src)}</div>` : ''}
        ${v.morph ? html`<details class="tiny"><summary class="faint">Word structure</summary>${fmtMorph(v.morph, 12)}</details>` : ''}
        ${v.ex ? html`<div class="small">${tl(v.ex[0], course)} <span class="muted">— ${v.ex[1]}</span></div>` : ''}
        ${v.note ? html`<div class="tiny muted">${v.note}</div>` : ''}
        ${v.dial ? html`<div class="tiny faint">${Object.entries(v.dial).map(([k, x]) => `${k}: ${x}`).join(' · ')}</div>` : ''}</div>`)}</div>`
      : b.intro.kind === 'grammar' ? grammarIntro(b.intro.g)
      : b.intro.kind === 'pairs' ? html`${b.intro.s.desc ? html`<p>${b.intro.s.desc}</p>` : ''}<div class="stack">${b.intro.s.pairs.map(([x, y, gx, gy, ix, iy, rx, ry]) => html`<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">${[[x, gx, ix, rx], [y, gy, iy, ry]].map(([w, g, i, r]) => html`<div class="intro-card"><div class="row between nowrap"><span class="t">${tl(w, course)}</span>${opts.tts ? html`<button class="btn ghost icon sm" data-say="${w}" aria-label="Play ${w}">${icon('volume', 18)}</button>` : ''}</div>${r || i ? html`<div class="small muted">${[r, i].filter(Boolean).join(' · ')}</div>` : ''}<div class="small">${g}</div></div>`)}</div>`)}</div>${b.intro.s.wiktionary ? html`<p class="tiny faint">Words and transcriptions: Wiktionary (CC BY-SA). ${opts.tts ? 'The voice is this device’s synthetic voice.' : ''}</p>` : ''}`
      : html`<div class="letter-grid">${b.intro.idx.map(i => { const L = scriptOf(course).letters[i]; const g = drillGlyph(L); const f = scriptOf(course).cursive && !L.combo ? joiningForms(g, !L.nonJoin) : null; return html`<div class="letter" style="cursor:default"><span class="g ${`script-${course.script}`}" dir="${course.dir}">${L.g}</span><span class="n">${L.n} · ${L.t}${L.ipa ? ` [${L.ipa}]` : ''}</span>
        ${f ? html`<div class="${`script-${course.script}`}" dir="rtl" style="margin-top:4px;font-size:1.25rem;letter-spacing:.35em" title="isolated · initial · medial · final (read right to left)">${[f.isolated, f.initial, f.medial, f.final].filter(Boolean).join(' ')}</div><div class="tiny faint">${L.nonJoin ? 'does not join to the left' : 'alone · start · middle · end ←'}</div>` : ''}${L.note ? html`<div class="tiny faint">${L.note}</div>` : ''}</div>`; })}</div>`}
      <p class="tiny faint" style="margin-top:14px">${b.intro.kind === 'pairs' ? opts.tts ? 'Listen to each pair a few times. Next you hear one word and choose which it was.' : 'Compare the transcriptions of each pair. Next you see one transcription and choose its word.' : 'Look these over, then retrieve them from memory. Recognition comes first; typing from memory follows as they stabilise.'}</p>
      <div class="row" style="margin-top:16px"><a class="btn ghost" href="${exitHref}">Exit</a><span class="spacer"></span><button class="btn primary lg" id="go">Practise these ${icon('arrow')}</button></div></div>`;
    el.innerHTML = page;
    el.onclick = async e => {
      const d = e.target.closest('[data-def]');
      if (d) {
        const out = d.parentElement.querySelector('.def-out'); out.hidden = false; out.textContent = 'Looking up…';
        const { wiktionary, wiktionaryCodes } = await import('../core/web.js');
        const res = await wiktionary(d.dataset.def, wiktionaryCodes(course)).catch(() => null);
        out.innerHTML = res ? html`<strong>${res.word}</strong> ${res.entries.slice(0, 2).map(x => html`<span class="faint">${x.pos}</span> ${x.defs.slice(0, 2).join('; ')} `)}<a href="${res.url}" target="_blank" rel="noopener">Wiktionary</a>`.toString() : 'No Wiktionary entry found for this form (it may be an inflected form). The sentence translation above still applies.';
        return;
      }
      const b2 = e.target.closest('[data-say]'); if (!b2) return; if (b2.dataset.url) new Audio(b2.dataset.url).play().catch(() => speak(b2.dataset.say, course)); else speak(b2.dataset.say, course); };
    el.querySelector('#go').onclick = () => { all.ms += Math.min(5 * 60000, Date.now() - introStart); el.onclick = null; runBlock(b); };
  }

  // Unit grammar lessons open with the explanation (as in Grammar Academy), then the drills.
  function grammarIntro(g) {
    return html`<div class="card md">${(g.body || []).map(p => html`<p>${raw(md(p))}</p>`)}</div>
      ${g.table ? html`<h3 style="margin:16px 0 8px">${g.table.title}</h3><div class="table-wrap"><table class="t"><thead><tr>${g.table.cols.map(c => html`<th>${c}</th>`)}</tr></thead><tbody>${g.table.rows.map(r => html`<tr>${r.map(c => html`<td>${tl(c, course)}</td>`)}</tr>`)}</tbody></table></div>` : ''}
      ${g.examples?.length ? html`<h3 style="margin:16px 0 8px">Examples</h3><div class="stack">${g.examples.map(([t, e]) => html`<div class="intro-card"><div class="row between"><span class="t">${tl(t, course)}</span>${opts.tts ? html`<button class="btn ghost icon sm" data-say="${t}" data-url="" aria-label="Play">${icon('volume', 18)}</button>` : ''}</div><div class="small muted">${e}</div></div>`)}</div>` : ''}
      ${g.mistakes?.length ? html`<h3 style="margin:16px 0 8px">Common mistakes</h3><div class="stack">${g.mistakes.map(m => html`<div class="card flat small"><s class="muted">${m.wrong}</s> → <strong>${m.right}</strong><div class="tiny faint">${m.why}</div></div>`)}</div>` : ''}
      <p class="tiny faint" style="margin-top:10px"><a href="#/grammar/${course.id}/${g.id}">Full topic in Grammar Academy</a></p>`;
  }

  let runner = null, pending = 0;   // answer time in the open block: kept when the learner leaves before its end
  const bank = () => { const ms = pending; pending = 0; if (ms) store.update(s => addStudyTime(s, courseId, ms / 60000)); };
  function runBlock(b) {
    const host = document.createElement('div'); host.className = 'page';
    el.innerHTML = ''; el.append(host);
    runner = createRunner(host, {
      course, items: b.items, exitHref,
      header: () => header(b).toString(),
      onAnswer: (ex, r) => { pending += Math.min(r.ms || 0, 180000); rec.onAnswer(ex, r); }, onOverride: rec.onOverride,
      onFinish: sm => {
        pending = 0;
        all.total += sm.total; all.correct += sm.correct; all.ms += sm.ms; all.mistakes.push(...sm.mistakes);
        all.newWords.push(...wordsMet(b));
        store.update(s => { addStudyTime(s, courseId, sm.ms / 60000); if (b.context) s.courses[courseId].seen[b.context.d.id] = (s.courses[courseId].seen[b.context.d.id] || 0) + 1; const sk = b.items.find(x => x.seenKey)?.seenKey; if (sk) s.courses[courseId].seen[sk] = (s.courses[courseId].seen[sk] || 0) + 1; });
        bi++; nextBlock();
      },
    });
  }

  function finish() {
    const score = all.total ? all.correct / all.total : 0;
    let lessonRec = null, jumped = false;
    store.update(s => { const k = dayKey(); s.days[k] = s.days[k] || { minutes: 0, items: 0, correct: 0, courses: {}, lessons: 0 }; s.days[k].lessons++; s.courses[courseId].lessons++; if (unitLessonId) lessonRec = markLessonDone(s, courseId, unitLessonId, score); if (plan.jump) jumped = markJump(s, course, plan.jump, score); if (plan.memory) saveMemoryCheck(s, courseId, plan.memory, all.correct, all.total); });
    const isTest = plan.lesson?.kind === 'test';
    const nextHref = plan.jump ? (jumped ? `#/course/${courseId}` : `#/lesson/${courseId}/J${plan.jump.sectionIndex}`) : unitLessonId ? (isTest && score < 0.8 ? `#/lesson/${courseId}/U${unitLessonId}` : plan.next ? `#/lesson/${courseId}/U${plan.next.id}` : null) : null;
    const msNow = mistakeStats(S(), courseId);
    celebrate();
    let earned = 0; store.update(st => { earned = earnFreezes(st); });
    const sa = streakState(S());
    const extended = !streakBefore.studiedToday && sa.studiedToday;
    const milestone = extended && MILESTONES.includes(sa.current);
    const after = snapshot(courseId);
    const s = S();
    const cs = s.courses[courseId];
    const ret = retentionStats(s, courseId);
    const o = overall(cs.skills, course.framework);
    const weak = weakest(cs.skills);
    const mastered = Object.entries(after.cards).filter(([id, c]) => c.state === 'review' && (!before.cards[id] || before.cards[id].state !== 'review')).map(([id, c]) => id);
    const target = cs.path?.target;
    const recs = recommend(all.mistakes, weak);
    el.innerHTML = html`<div class="page narrow">
      <div class="hero" style="--hue:${course.hue}"><div class="eyebrow">${course.name} · lesson complete</div>
        <h1 style="margin-top:6px">${all.total ? Math.round((all.correct / all.total) * 100) : 0}% accuracy across ${all.total} items</h1>
        ${extended ? html`<div class="streak-banner ${milestone ? 'milestone' : ''}">${icon('flame', 28)}<div><strong>${milestone ? `${sa.current}-day milestone!` : `Streak extended: ${sa.current} day${sa.current === 1 ? '' : 's'}`}</strong><div class="small">${milestone ? 'A real habit. Keep it going.' : `${sa.toNext} more to the ${sa.next}-day milestone.`}${earned ? ` You earned a streak freeze (${sa.freezes} available).` : ''}</div></div></div>` : ''}
        <p class="sub">${fmtMin(all.ms / 60000)} of focused practice. ${all.mistakes.length ? 'The items you missed are scheduled to come back soon — that’s the system working.' : 'Clean run.'}</p></div>
      ${plan.memory ? html`<div class="card" style="margin-top:16px"><h3>${all.correct} of ${all.total} words stayed for ${plan.memory} days</h3><p class="small muted">You had not seen them for at least that long. The ones you missed come back sooner.</p></div>` : ''}
      ${plan.jump ? html`<div class="card" style="margin-top:16px"><h3>${jumped ? `You start at ${plan.jump.name}` : `Not yet: ${Math.round(score * 100)}%`}</h3><p class="small muted">${jumped ? 'Everything before it is marked as known. Those items stay in Practice and the Vault, and anything you get wrong later comes back through the mistake notebook.' : `You need ${Math.round(JUMP_PASS * 100)}% to jump. The mistakes below are now in your notebook; review them and try again, or keep going unit by unit.`}</p><div class="row" style="margin-top:8px"><a class="btn sm" href="#/course/${courseId}">Course map</a></div></div>` : ''}
      ${unitLessonId && plan.lesson ? html`<div class="card" style="margin-top:16px"><h3>${plan.lesson.title} · ${plan.unit.title}</h3>
        <p class="small muted">${isTest ? (score >= 0.8 ? `Unit test passed with ${Math.round(score * 100)}%. The unit is complete.` : `Unit test: ${Math.round(score * 100)}%. Score 80% or more to complete the unit — review the mistakes below and try again.`) : `Lesson done${lessonRec?.n > 1 ? ` (${lessonRec.n} times, best ${Math.round((lessonRec.best || 0) * 100)}%)` : ''}.`}${plan.next ? ` Next: ${plan.next.title}.` : ''}</p>
        <div class="row" style="margin-top:8px"><a class="btn sm" href="#/course/${courseId}">Course map</a></div></div>` : ''}
      ${msNow.open ? html`<div class="callout" style="margin-top:16px">${icon('bulb')}<div><strong>Mistake notebook: ${msNow.open} open, ${msNow.fixed} fixed.</strong> Everything you missed today is noted and will come back in your lessons until you get it right three times in a row, on at least two days.${msNow.due ? html` <a href="#/lesson/${courseId}/mistakes">Practise ${msNow.due} now</a>.` : ''}</div></div>` : ''}
      <div class="grid g2" style="margin-top:16px">
        <div class="card"><h3>Now in long-term review</h3><p class="muted small">${mastered.length ? `${mastered.length} item${mastered.length > 1 ? 's' : ''} graduated from short-term learning.` : 'None graduated yet — items move to long-term review after a successful delayed recall.'}</p></div>
        <div class="card"><h3>New vocabulary</h3>${all.newWords.length ? html`<div class="row" style="margin-top:6px">${all.newWords.map(v => html`<span class="chip">${tl(v.t, course)}</span>`)}</div>` : html`<p class="muted small">No new words this session.</p>`}</div>
        <div class="card"><h3>Retention</h3><p class="small muted">${ret.n ? html`Predicted recall now: <strong>${Math.round(ret.now * 100)}%</strong> across ${ret.n} items. Without review, it would fall to about ${Math.round(ret.in30 * 100)}% in 30 days — the scheduler prevents that.` : 'Builds once you have reviewed items.'}</p></div>
        <div class="card"><h3>Progress to goal</h3><p class="small muted">Current estimate: <strong>${levelLabel(course, o.est)}</strong> (±${o.range.toFixed(1)} levels${o.n < 30 ? ', still uncertain' : ''})${target ? ` · target ${levelLabel(course, target)}` : ''}.</p>
          ${target ? html`<div class="bar"><i style="width:${Math.min(100, (o.est / target) * 100)}%"></i></div>` : ''}</div>
      </div>
      ${all.mistakes.length ? html`<div class="card" style="margin-top:16px"><h3>Mistakes to learn from</h3><div class="table-wrap" style="margin-top:10px"><table class="t"><thead><tr><th>Prompt</th><th>Your answer</th><th>Expected</th></tr></thead><tbody>
        ${all.mistakes.slice(0, 12).map(m => html`<tr><td>${m.prompt ?? '(audio)'}</td><td>${m.given || '—'}</td><td>${tl(m.expected || '', course)}${m.explain ? html`<div class="tiny faint">${m.explain}</div>` : ''}</td></tr>`)}</tbody></table></div></div>` : ''}
      <div class="card" style="margin-top:16px"><h3>Areas to improve & recommended practice</h3>
        <p class="small muted">${weak.length ? `Weakest measured skills: ${weak.map(k => SKILL_LABEL[k]).join(', ')}.` : 'Not enough evidence yet to identify weak skills.'}</p>
        <div class="row" style="margin-top:8px">${recs.map(r => html`<a class="btn sm" href="#/practice/${courseId}/${r.type}">${r.label}</a>`)}</div></div>
      <div class="row" style="margin-top:20px"><a class="btn" href="#/today">Back to Today</a><span class="spacer"></span><a class="btn" href="#/practice/${courseId}/mixed">Free practice</a><button class="btn primary lg" id="more">${plan.jump ? (jumped ? 'Course map' : 'Retake the test') : nextHref ? (isTest && score < 0.8 ? 'Retake the test' : 'Next lesson') : 'Keep going'} ${icon('arrow')}</button></div>
    </div>`;
    el.querySelector('#more').onclick = () => go(nextHref || `#/lesson/${courseId}/more-${Date.now()}`);
  }

  nextBlock();
  return () => { runner?.stop(); bank(); };
}

function snapshot(courseId) {
  const s = S();
  return { cards: Object.fromEntries(Object.entries(s.cards).filter(([, c]) => c.courseId === courseId).map(([k, c]) => [k, { state: c.state, s: c.s }])) };
}

function recommend(mistakes, weak) {
  const out = [];
  const types = new Set(mistakes.map(m => m.type));
  if (types.has('grammar') || types.has('conj') || types.has('errorfix') || weak.includes('grammar')) out.push({ type: 'grammar', label: 'Grammar drills' });
  if (types.has('recall') || types.has('recognize') || types.has('choose') || weak.includes('vocabulary')) out.push({ type: 'recall', label: 'Vocabulary recall' });
  if (types.has('listen') || types.has('dictation') || weak.includes('listening')) out.push({ type: 'dictation', label: 'Dictation' });
  if (types.has('letter') || types.has('letterpick') || weak.includes('script')) out.push({ type: 'letter', label: 'Script practice' });
  if (weak.includes('writing') || types.has('translate')) out.push({ type: 'translate', label: 'Translation' });
  if (weak.includes('reading')) out.push({ type: 'comprehension', label: 'Reading comprehension' });
  if (!out.length) out.push({ type: 'mixed', label: 'Mixed practice' });
  return out.slice(0, 4);
}
