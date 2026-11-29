import { html, icon, dayKey, fmtMin } from '../lib/dom.js';
import { store, S, myCourses } from '../app.js';
import { computeStreak, ACHIEVEMENTS, checkAchievements } from '../core/learner.js';
import { heatmap } from '../ui/charts.js';
import { toast } from '../lib/dom.js';

const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export default function achievements(el) {
  const draw = () => {
    const s = S();
    const g = computeStreak(s.days, { restDays: s.profile.restDays, usedFreezes: s.streak.used });
    store.update(st => checkAchievements(st, { streak: g, scriptComplete: false }));
    const per = myCourses().map(c => ({ c, st: computeStreak(s.days, { restDays: s.profile.restDays, usedFreezes: s.streak.used, courseId: c.id }) }));
    const weekMin = [...Array(7)].reduce((a, _, i) => { const d = new Date(); d.setDate(d.getDate() - i); return a + (s.days[dayKey(d)]?.minutes || 0); }, 0);
    const monthPrefix = dayKey().slice(0, 7);
    const monthLessons = Object.entries(s.days).filter(([k]) => k.startsWith(monthPrefix)).reduce((a, [, d]) => a + d.lessons, 0);
    const monthReads = s.log.filter(l => l.type === 'reading-done' && l.ok && dayKey(l.t).startsWith(monthPrefix)).length;
    const monthConv = s.conversations.filter(c => dayKey(c.t).startsWith(monthPrefix)).length;
    const days = Object.entries(s.days);
    const bestDay = days.sort((a, b) => b[1].minutes - a[1].minutes)[0];
    const bestItems = days.sort((a, b) => b[1].items - a[1].items)[0];
    const yesterday = new Date(); yesterday.setDate(yesterday.getDate() - 1);
    const yk = dayKey(yesterday);
    const missedYesterday = !(s.days[yk]?.minutes > 0 || s.days[yk]?.items > 0) && !s.profile.restDays.includes(yesterday.getDay()) && !s.streak.used.includes(yk);
    el.innerHTML = html`<div class="page">
      <div class="page-head"><div><h1>Achievements</h1><p>Motivation that rewards real learning — consistency and demonstrated skill, not points for tapping.</p></div></div>
      <div class="grid g4">
        <div class="card"><div class="stat"><div class="v">${g.current} ${icon('flame', 22)}</div><div class="k">current streak</div></div></div>
        <div class="card"><div class="stat"><div class="v">${g.longest}</div><div class="k">longest streak</div></div></div>
        <div class="card"><div class="stat"><div class="v">${fmtMin(weekMin)}</div><div class="k">this week · goal ${fmtMin(s.profile.dailyGoal * 7)}</div></div><div class="bar" style="margin-top:10px"><i style="width:${Math.min(100, (weekMin / (s.profile.dailyGoal * 7)) * 100)}%"></i></div></div>
        <div class="card"><div class="stat"><div class="v">${s.streak.freezes}</div><div class="k">streak recoveries available</div></div>${missedYesterday && s.streak.freezes > 0 && g.current === 0 ? html`<button class="btn sm" style="margin-top:8px" id="freeze">Recover yesterday</button>` : ''}</div>
      </div>
      <div class="card" style="margin-top:16px"><div class="card-head"><h3>Study calendar</h3><span class="tiny faint">dashed = rest day</span></div>${heatmap(s.days, { weeks: 30, restDays: s.profile.restDays })}</div>
      <div class="grid g2" style="margin-top:16px">
        <div class="card"><h3>Rest days</h3><p class="small muted">Rest days never break a streak. Rest matters for learning; streaks shouldn’t make you study tired.</p>
          <div class="row" style="margin-top:8px">${DAYS.map((d, i) => html`<button class="chip ${s.profile.restDays.includes(i) ? 'on' : ''}" data-rest="${i}">${d}</button>`)}</div>
          <p class="tiny faint" style="margin-top:10px">You earn one streak recovery for every 7 consecutive days (max 3).</p></div>
        <div class="card"><h3>Language streaks</h3>${per.length ? html`<div class="list">${per.map(({ c, st }) => html`<div class="list-item"><span style="flex:1">${c.course.name}</span><span class="small">${st.current} days</span><span class="tiny faint">best ${st.longest}</span></div>`)}</div>` : html`<p class="muted small">No languages yet.</p>`}</div>
      </div>
      <div class="grid g2" style="margin-top:16px">
        <div class="card"><h3>This month’s challenges</h3>
          ${[['Complete 20 lessons', monthLessons, 20], ['Read 4 texts with full comprehension', monthReads, 4], ['Hold 4 conversations', monthConv, 4]].map(([t, v, goal]) => html`<div style="margin-top:10px"><div class="row between small"><span>${t}</span><span class="faint">${Math.min(v, goal)}/${goal}</span></div><div class="bar good"><i style="width:${Math.min(100, (v / goal) * 100)}%"></i></div></div>`)}</div>
        <div class="card"><h3>Personal records</h3><ul class="small" style="padding-left:18px;margin:8px 0 0">
          <li>Longest study day: ${bestDay ? `${fmtMin(bestDay[1].minutes)} (${bestDay[0]})` : '—'}</li>
          <li>Most items in a day: ${bestItems ? `${bestItems[1].items} (${bestItems[0]})` : '—'}</li>
          <li>Total study: ${fmtMin(Object.values(s.days).reduce((a, d) => a + d.minutes, 0))}</li></ul></div>
      </div>
      <div class="section-title"><h2>Milestones</h2><span class="small muted">${Object.keys(s.achievements).length}/${ACHIEVEMENTS.length}</span></div>
      <div class="grid auto">${ACHIEVEMENTS.map(a => { const got = s.achievements[a.id]; return html`<div class="card ${got ? '' : 'flat'}" style="${got ? '' : 'opacity:.6'}"><div class="row">${icon('award', 22)}<strong>${a.title}</strong></div><p class="small muted" style="margin-top:6px">${a.desc}</p>${got ? html`<p class="tiny faint">Earned ${new Date(got).toLocaleDateString()}</p>` : ''}</div>`; })}</div>
    </div>`;
  };
  el.onclick = e => {
    const r = e.target.closest('[data-rest]');
    if (r) { const i = Number(r.dataset.rest); store.update(s => { const set = new Set(s.profile.restDays); set.has(i) ? set.delete(i) : set.add(i); s.profile.restDays = [...set]; }); draw(); }
    if (e.target.closest('#freeze')) { const y = new Date(); y.setDate(y.getDate() - 1); store.update(s => { s.streak.freezes--; s.streak.used.push(dayKey(y)); }); toast('Yesterday recovered — streak protected.'); draw(); }
  };
  // earn recoveries
  const g0 = computeStreak(S().days, { restDays: S().profile.restDays, usedFreezes: S().streak.used });
  store.update(s => { const earnedFor = s.streak.earnedFor || 0; const tier = Math.floor(g0.current / 7); if (tier > earnedFor) { s.streak.freezes = Math.min(3, s.streak.freezes + (tier - earnedFor)); s.streak.earnedFor = tier; } if (g0.current === 0) s.streak.earnedFor = 0; });
  draw();
}
