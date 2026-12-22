import { html, icon, fmtMin, dayKey } from '../lib/dom.js';
import { S, store, myCourses, go, setActive } from '../app.js';
import { allocateMinutes, STATUS } from '../core/curriculum.js';
import { computeStreak, overall, retentionStats, SKILL_LABEL, weakest } from '../core/learner.js';
import { dueCards, currentUnit } from '../core/session.js';
import { mistakeStats } from '../core/mistakes.js';
import { nextStep } from '../core/next.js';
import { dailyQuests, weeklyGoal, xpToday } from '../core/social.js';
import { levelLabel } from '../data/courses/registry.js';
import { heatmap, ring } from '../ui/charts.js';
import { byId } from '../data/catalog.js';
import { nextLevelText } from './languages.js';
import { streakState, reminderICS } from '../core/streak.js';

export default function today(el) {
  const s = S();
  const mine = myCourses().filter(c => c.status !== 'paused');
  const streak = computeStreak(s.days, { restDays: s.profile.restDays, usedFreezes: s.streak.used });
  const ss = streakState(s);
  const d = s.days[dayKey()] || { minutes: 0, items: 0, courses: {} };
  const alloc = allocateMinutes(s.profile.dailyGoal, mine);
  const due = mine.reduce((a, c) => a + dueCards(s, c.id).length, 0);
  const h = new Date().getHours();
  const greet = h < 5 ? 'Good night' : h < 12 ? 'Good morning' : h < 18 ? 'Good afternoon' : 'Good evening';
  const pct = Math.min(1, d.minutes / Math.max(1, s.profile.dailyGoal));
  const first = mine[0]?.course;

  if (!mine.length) {
    el.innerHTML = html`<div class="page"><div class="hero"><div class="eyebrow">${new Date().toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' })}</div>
      <h1 style="margin-top:6px">${greet}${s.profile.name ? `, ${s.profile.name}` : ''}.</h1><p class="sub">Add a language to get your first personalised lesson.</p>
      <div class="row" style="margin-top:20px"><a class="btn primary lg" href="#/library">${icon('plus')} Open the Language Library</a></div></div></div>`;
    return;
  }

  el.innerHTML = html`<div class="page">
    <section class="hero" style="--hue:${first?.hue}">
      <div class="row between" style="align-items:flex-start">
        <div>
          <div class="eyebrow">${new Date().toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' })}</div>
          <h1 style="margin-top:6px">${greet}${s.profile.name ? `, ${s.profile.name}` : ''}.</h1>
          <p class="sub">${d.minutes >= s.profile.dailyGoal ? 'Today’s goal is done. Keep going as long as you like — nothing is locked.' : due ? `${due} item${due === 1 ? '' : 's'} are due for review — starting with them protects what you’ve learned.` : 'Your lesson is ready.'}</p>
        </div>
        <div aria-label="Daily goal progress">${ring(pct, 'of daily goal', 76)}</div>
      </div>
      <div class="statline">
        <div class="stat"><div class="v">${fmtMin(d.minutes)}</div><div class="k">of ${s.profile.dailyGoal} min today</div></div>
        <div class="stat"><div class="v">${due}</div><div class="k">reviews due</div></div>
        <div class="stat"><div class="v">${streak.longest}</div><div class="k">longest streak</div></div>
      </div>
    </section>

    <section class="streak-card ${ss.studiedToday ? 'lit' : ss.urgent ? 'urgent' : ss.atRisk ? 'risk' : ''}" aria-label="Daily streak">
      <div class="streak-main">
        <span class="streak-flame" aria-hidden="true">${icon('flame', 44)}</span>
        <div><div class="streak-num">${ss.current}<span> day${ss.current === 1 ? '' : 's'}</span></div>
          <div class="streak-msg">${ss.studiedToday ? 'Streak safe today. See you tomorrow!' : ss.current === 0 ? 'Start a streak today: one lesson is enough.' : ss.urgent ? `Your ${ss.current}-day streak ends at midnight. A 5-minute lesson saves it.` : `Do one lesson today to keep your ${ss.current}-day streak.`}</div></div>
        ${!ss.studiedToday && first ? html`<a class="btn ${ss.atRisk ? 'primary' : ''} lg streak-cta" href="#/lesson/${first.id}/quick" data-act="${first.id}">${icon('flame', 18)} 5-minute lesson</a>` : ''}
      </div>
      <div class="streak-week" role="list" aria-label="This week">${ss.week.map(w => html`<span role="listitem" class="sw ${w.studied ? 'done' : w.freeze ? 'freeze' : w.rest ? 'rest' : ''} ${w.today ? 'today' : ''}" title="${w.k}${w.studied ? ': studied' : w.freeze ? ': protected by a streak freeze' : w.rest ? ': rest day' : ''}"><i>${w.studied ? icon('check', 14) : w.freeze ? '❄' : ''}</i><b>${w.label}</b></span>`)}</div>
      <div class="streak-foot">
        <div style="flex:1;min-width:180px"><div class="tiny faint">Next milestone: ${ss.next} days (${ss.toNext} to go)</div><div class="bar" style="margin-top:6px"><i style="width:${Math.round(ss.progress * 100)}%"></i></div></div>
        <span class="tag" title="Earn one for every 7 days in a row (max 3). Used automatically if you miss a day.">❄ ${ss.freezes} streak freeze${ss.freezes === 1 ? '' : 's'}</span>
        <span class="tag">Best ${ss.longest}</span>
        <button class="btn ghost sm" id="remind">${icon('calendar', 16)} Daily reminder</button>
      </div>
    </section>
    ${(() => { const q = dailyQuests(s), wg = weeklyGoal(s); return html`<a class="card" href="#/social" style="display:block;margin-top:16px;text-decoration:none;color:inherit"><div class="row between"><strong>Daily quests: ${q.filter(x => x.done).length}/3</strong><span class="small muted">${xpToday(s)} XP today · ${wg.xp}/${wg.goal} this week</span></div>
      <div class="row" style="gap:10px;margin-top:8px;flex-wrap:wrap">${q.map(x => html`<span class="chip ${x.done ? 'on' : ''}">${x.done ? icon('check', 14) : ''} ${x.title} (${x.value}/${x.goal})</span>`)}</div></a>`; })()}

    ${(() => { const thin = mine.filter(c => (alloc[c.id] || 0) < 8); return thin.length >= 2 ? html`<div class="callout warn" style="margin-top:16px">${icon('info')}<div><strong>Your time is spread thin.</strong> ${s.profile.dailyGoal} min/day across ${mine.length} languages gives ${thin.length} of them under 8 minutes a day, which is why their timelines are long. Progress is faster if you raise your daily time or pause some languages for now (you can resume any time — nothing is lost).
      <div class="row" style="margin-top:8px"><button class="btn sm" data-goal="${Math.min(240, s.profile.dailyGoal + 30)}">Raise to ${Math.min(240, s.profile.dailyGoal + 30)} min/day</button><button class="btn sm" data-pause="${thin.filter(c => c.status !== 'primary').map(c => c.id).join(',')}">Pause the ${thin.filter(c => c.status !== 'primary').length} smallest</button></div></div></div>` : ''; })()}
    <div class="section-title"><h2>Today’s plan</h2><a class="small" href="#/languages">My languages</a></div>
    <div class="card" style="padding:6px 20px">${mine.map(c => {
      const mins = alloc[c.id] || 0;
      const done = (d.courses?.[c.id] || 0);
      const u = currentUnit(s, c.course);
      const o = overall(c.skills, c.course.framework);
      const weak = weakest(c.skills);
      const dueN = dueCards(s, c.id).length;
      const mist = mistakeStats(s, c.id);
      const step = c.status === 'maintenance' || c.status === 'mastered' ? null : nextStep(s, c.course);
      return html`<div class="plan-row">
        <div style="min-width:0">
          <div class="row" style="gap:8px"><span style="width:10px;height:10px;border-radius:3px;background:hsl(${c.course.hue} 55% 48%)"></span><strong>${c.course.name}</strong><span class="tag">${STATUS[c.status]?.label}</span><span class="tiny faint">${o.n < 8 ? 'level not yet known' : `about ${levelLabel(c.course, o.est)} (estimate)`}</span></div>
          <div class="small" style="margin-top:4px;font-weight:600">${nextLevelText(c.id, o.est, mins, s.profile.known, c.course)}</div>
          <div class="small muted" style="margin-top:2px">${c.status === 'maintenance' || c.status === 'mastered' ? 'Maintenance session: reviews + one input text.' : html`<a href="#/course/${c.id}">${u.title}</a>`} · ${mins} min${dueN ? ` · ${dueN} due` : ''}${mist.due ? html` · <a href="#/lesson/${c.id}/mistakes">${mist.due} mistake${mist.due > 1 ? 's' : ''} to fix</a>` : ''}${weak.length ? ` · extra focus: ${weak.map(w => SKILL_LABEL[w].toLowerCase()).join(', ')}` : ''}</div>
          ${step ? html`<a class="next-step" href="${step.href}" data-act="${c.id}"><span><b>Next: ${step.title}</b><span class="small muted">${step.why}</span></span>${icon('arrow', 18)}</a>` : ''}
          ${!c.path ? html`<div class="tiny" style="margin-top:4px"><a href="#/add/${c.course.catalogId}/path">Set a learning path</a> for timeline-based targets.</div>` : ''}
          <div class="bar" style="margin-top:10px;max-width:420px"><i style="width:${Math.min(100, (done / Math.max(1, mins)) * 100)}%"></i></div>
        </div>
        <div class="row nowrap"><a class="btn ${done >= mins ? '' : 'primary'}" href="#/lesson/${c.id}" data-act="${c.id}">${done >= mins ? 'Study more' : done > 0 ? 'Continue' : 'Start'} ${icon('arrow', 18)}</a></div>
      </div>`;
    })}</div>

    <div class="grid g3" style="margin-top:16px">
      <a class="card" href="#/lesson/${first.id}/review" style="text-decoration:none;color:inherit"><div class="row">${icon('vault')}<strong>Review only</strong></div><p class="small muted" style="margin-top:6px">Just the due spaced-repetition items, oldest-forgotten first.</p></a>
      <a class="card" href="#/immersion" style="text-decoration:none;color:inherit"><div class="row">${icon('book')}<strong>Read something</strong></div><p class="small muted" style="margin-top:6px">Graded texts with tap-to-define and one-tap saving.</p></a>
      <a class="card" href="#/conversation" style="text-decoration:none;color:inherit"><div class="row">${icon('chat')}<strong>Have a conversation</strong></div><p class="small muted" style="margin-top:6px">Scenario practice with your choice of correction style.</p></a>
    </div>

    <div class="section-title"><h2>Consistency</h2><a class="small" href="#/achievements">Streaks & goals</a></div>
    <div class="card">${heatmap(s.days, { weeks: 22, restDays: s.profile.restDays })}
      <p class="tiny faint" style="margin-top:8px">Rest days (dashed) never break a streak. Streaks reward showing up — the lesson content is what builds skill.</p></div>
    ${(s.profile.watch || []).length ? html`<p class="tiny faint" style="margin-top:14px">Watching for new content: ${(s.profile.watch || []).map(id => byId[id]?.name).filter(Boolean).join(', ')}.</p>` : ''}
  </div>`;
  el.querySelectorAll('[data-act]').forEach(a => a.addEventListener('click', () => setActive(a.dataset.act)));
  el.querySelector('#remind')?.addEventListener('click', () => {
    const t = prompt('Remind me every day at (24h, e.g. 19:00):', s.profile.reminderTime || '19:00'); if (!t) return;
    const m = /^(\d{1,2})[:.h]?(\d{2})?$/.exec(t.trim()); if (!m) return;
    const hour = Math.min(23, Number(m[1])), minute = Math.min(59, Number(m[2] || 0));
    store.update(st => { st.profile.reminderTime = `${String(hour).padStart(2, '0')}:${String(minute).padStart(2, '0')}`; });
    const blob = new Blob([reminderICS({ hour, minute, minutes: s.profile.dailyGoal })], { type: 'text/calendar' });
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'languageforge-daily-reminder.ics'; a.click();
  });
  el.querySelector('[data-goal]')?.addEventListener('click', e => { store.update(st => { st.profile.dailyGoal = Number(e.currentTarget.dataset.goal); }); today(el); });
  el.querySelector('[data-pause]')?.addEventListener('click', e => { const ids = e.currentTarget.dataset.pause.split(',').filter(Boolean); store.update(st => { ids.forEach(id => { if (st.courses[id]) st.courses[id].status = 'paused'; }); }); today(el); });
}
