// Quests & friends: daily quests, XP, a weekly goal and a private leaderboard from friend codes (no server).
// Engine: js/core/social.js.
import { html, icon, toast } from '../lib/dom.js';
import { store, S } from '../app.js';
import { COURSES } from '../data/courses/registry.js';
import { dailyQuests, weeklyGoal, xpByDay, xpToday, leaderboard, friendCode, addFriend, removeFriend, shareText, XP } from '../core/social.js';

const names = () => Object.fromEntries(Object.keys(S().courses).map(id => [id, COURSES[id]?.name || id]));

export default function social(el) {
  const render = () => {
    const s = S();
    const quests = dailyQuests(s);
    const wg = weeklyGoal(s);
    const days = xpByDay(s, 7);
    const maxXp = Math.max(10, ...days.map(d => d.xp));
    const board = leaderboard(s);
    const code = friendCode(s, names());
    el.innerHTML = html`<div class="page">
      <div class="page-head"><div><div class="eyebrow">Habit & friends</div><h1 style="margin-top:6px">Quests & friends</h1>
        <p>${xpToday(s)} XP today · ${wg.xp} XP this week. XP comes from real work: ${XP.correct} per correct answer, ${XP.lesson} per finished lesson, ${XP.testPassed} extra per passed unit test, ${XP.mistakeFixed} per mistake fixed for good.</p></div></div>
      <div class="grid g2">
        <div class="card"><h3>Today’s quests</h3><div class="stack" style="margin-top:8px">${quests.map(q => html`<div><div class="row between"><span class="small">${q.done ? icon('check', 16) : ''} ${q.title}</span><span class="tiny faint">${q.value}/${q.goal}</span></div><div class="bar ${q.done ? 'good' : ''}" style="margin-top:4px"><i style="width:${Math.round((q.value / q.goal) * 100)}%"></i></div></div>`)}</div>
          <p class="tiny faint" style="margin-top:10px">${quests.every(q => q.done) ? 'All three done today. New quests tomorrow.' : 'Three new quests every day.'}</p></div>
        <div class="card"><h3>Weekly goal</h3><div class="stat" style="margin-top:6px"><div class="v">${wg.xp} / ${wg.goal} XP</div><div class="k">${wg.done ? 'Goal reached this week' : `${wg.goal - wg.xp} XP to go (Monday to Sunday)`}</div></div>
          <div class="bar ${wg.done ? 'good' : ''}" style="margin-top:8px"><i style="width:${Math.round(wg.pct * 100)}%"></i></div>
          <div class="row" style="margin-top:10px;gap:6px;flex-wrap:wrap">${[100, 250, 500, 1000].map(g => html`<button class="btn sm ${g === wg.goal ? 'primary' : 'ghost'}" data-goal="${g}">${g}</button>`)}</div>
          <div class="row" style="margin-top:12px;align-items:flex-end;gap:6px;height:70px" aria-label="XP over the last 7 days">${days.map(d => html`<div style="flex:1;text-align:center"><div style="height:${Math.round((d.xp / maxXp) * 50)}px;background:var(--accent, #c4501b);border-radius:4px 4px 0 0;opacity:.8" title="${d.k}: ${d.xp} XP"></div><div class="tiny faint">${d.k.slice(8)}</div></div>`)}</div></div>
      </div>
      <div class="section-title"><h2>Leaderboard</h2><span class="small muted">This week, you and the friends whose codes you added</span></div>
      <div class="card"><div class="table-wrap"><table class="t"><thead><tr><th>#</th><th>Name</th><th>XP this week</th><th>Streak</th><th></th></tr></thead><tbody>
        ${board.map(r => html`<tr ${r.me ? 'style="font-weight:650"' : ''}><td>${r.rank}</td><td>${r.name}${r.me && r.name !== 'You' ? ' (you)' : ''}${r.langs?.length ? html`<div class="tiny faint">${r.langs.map(l => `${l[0]} ${l[1]}`).join(' · ')}</div>` : ''}</td><td>${r.current ? r.xp : html`<span class="tiny faint">no code this week</span>`}</td><td>${r.streak}</td><td>${r.me ? '' : html`<button class="btn ghost sm" data-remove="${r.name}">Remove</button>`}</td></tr>`)}</tbody></table></div>
        ${board.length === 1 ? html`<p class="small muted" style="margin-top:8px">Add a friend below to compete. Each of you sends the other your code.</p>` : ''}</div>
      <div class="grid g2" style="margin-top:16px">
        <div class="card"><h3>Your friend code</h3><p class="small muted">Send it to a friend by any messenger. It contains your name (set in Settings), this week’s XP, your streak and your languages with level estimates — nothing else.</p>
          <textarea class="input" id="mycode" readonly rows="3" style="width:100%;margin-top:8px;font-size:.8rem">${code}</textarea>
          <div class="row" style="margin-top:8px"><button class="btn sm" id="copy">${icon('check', 14)} Copy code</button>${typeof navigator !== 'undefined' && navigator.share ? html`<button class="btn sm primary" id="share">Share progress</button>` : ''}</div></div>
        <div class="card"><h3>Add a friend</h3><p class="small muted">Paste the code a friend sent you. Send them a new code whenever you want to update your score on their board.</p>
          <textarea class="input" id="fcode" rows="3" style="width:100%;margin-top:8px;font-size:.8rem" placeholder="LF1.…"></textarea>
          <div class="row" style="margin-top:8px"><button class="btn sm primary" id="add">Add friend</button></div></div>
      </div>
      <p class="tiny faint" style="margin-top:14px">How this works: LanguageForge has no server or accounts, so friends and leaderboards run on codes you exchange yourselves. Scores are self-reported snapshots and are not verified; they change only when a friend sends a new code. Nothing is uploaded.</p>
    </div>`;
  };
  render();
  el.onclick = async e => {
    const g = e.target.closest('[data-goal]');
    if (g) { store.update(st => { st.profile.weeklyXP = Number(g.dataset.goal); }); render(); return; }
    const rm = e.target.closest('[data-remove]');
    if (rm) { store.update(st => removeFriend(st, rm.dataset.remove)); render(); return; }
    if (e.target.closest('#copy')) { const t = el.querySelector('#mycode'); try { await navigator.clipboard.writeText(t.value); toast('Friend code copied'); } catch { t.select(); toast('Select and copy the code'); } return; }
    if (e.target.closest('#share')) { try { await navigator.share({ title: 'LanguageForge', text: shareText(S(), names()) }); } catch { /* cancelled */ } return; }
    if (e.target.closest('#add')) {
      const v = el.querySelector('#fcode').value;
      let added = null, err = null;
      store.update(st => { try { added = addFriend(st, v); } catch (x) { err = x.message; } });
      if (err) toast(err, 'error'); else { toast(`Added ${added.name}`); render(); }
    }
  };
}
