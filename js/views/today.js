import { html, icon, fmtMin, dayKey } from '../lib/dom.js';
import { S, store, myCourses, go, setActive } from '../app.js';
import { allocateMinutes, STATUS } from '../core/curriculum.js';
import { computeStreak, overall, retentionStats, SKILL_LABEL, weakest } from '../core/learner.js';
import { dueCards, currentUnit } from '../core/session.js';
import { levelLabel } from '../data/courses/index.js';
import { heatmap, ring } from '../ui/charts.js';
import { byId } from '../data/catalog.js';
import { nextLevelText } from './languages.js';

export default function today(el) {
  const s = S();
  const mine = myCourses().filter(c => c.status !== 'paused');
  const streak = computeStreak(s.days, { restDays: s.profile.restDays, usedFreezes: s.streak.used });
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
        <div class="stat"><div class="v">${streak.current}</div><div class="k">day streak ${streak.studiedToday ? '· today ✓' : ''}</div></div>
        <div class="stat"><div class="v">${fmtMin(d.minutes)}</div><div class="k">of ${s.profile.dailyGoal} min today</div></div>
        <div class="stat"><div class="v">${due}</div><div class="k">reviews due</div></div>
        <div class="stat"><div class="v">${streak.longest}</div><div class="k">longest streak</div></div>
      </div>
    </section>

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
      return html`<div class="plan-row">
        <div style="min-width:0">
          <div class="row" style="gap:8px"><span style="width:10px;height:10px;border-radius:3px;background:hsl(${c.course.hue} 55% 48%)"></span><strong>${c.course.name}</strong><span class="tag">${STATUS[c.status]?.label}</span><span class="tiny faint">${levelLabel(c.course, o.est)}${o.n < 8 ? ' (provisional)' : ''}</span></div>
          <div class="small" style="margin-top:4px;font-weight:600">${nextLevelText(c.id, o.est, mins, s.profile.known, c.course)}</div>
          <div class="small muted" style="margin-top:2px">${c.status === 'maintenance' || c.status === 'mastered' ? 'Maintenance session: reviews + one input text.' : `Unit ${u.n}: ${u.title}`} · ${mins} min${dueN ? ` · ${dueN} due` : ''}${weak.length ? ` · extra focus: ${weak.map(w => SKILL_LABEL[w].toLowerCase()).join(', ')}` : ''}</div>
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
  el.querySelector('[data-goal]')?.addEventListener('click', e => { store.update(st => { st.profile.dailyGoal = Number(e.currentTarget.dataset.goal); }); today(el); });
  el.querySelector('[data-pause]')?.addEventListener('click', e => { const ids = e.currentTarget.dataset.pause.split(',').filter(Boolean); store.update(st => { ids.forEach(id => { if (st.courses[id]) st.courses[id].status = 'paused'; }); }); today(el); });
}
