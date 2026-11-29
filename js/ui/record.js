// Records runner answers into the store, with a one-step undo used by “My answer was right”.
import { store } from '../app.js';
import { recordAnswer, checkAchievements, computeStreak } from '../core/learner.js';
import { toast } from '../lib/dom.js';

const clone = x => (x == null ? x : JSON.parse(JSON.stringify(x)));

export function recorder() {
  let last = null;
  return {
    onAnswer(ex, result) {
      store.update(s => {
        last = { cardId: ex.cardId, card: ex.cardId ? clone(s.cards[ex.cardId] ?? null) : null, skills: clone(s.courses[ex.courseId]?.skills ?? null), log: s.log.length, day: clone(s.days[new Date().toISOString().slice(0, 10)] ?? null), dayKey: null };
        recordAnswer(s, ex, result);
      });
    },
    onOverride(ex) {
      if (!last) return;
      const snap = last; last = null;
      store.update(s => {
        if (snap.cardId) { if (snap.card) s.cards[snap.cardId] = snap.card; else delete s.cards[snap.cardId]; }
        if (snap.skills && s.courses[ex.courseId]) s.courses[ex.courseId].skills = snap.skills;
        s.log.length = snap.log;
        const today = Object.keys(s.days).sort().pop();
        if (today && s.days[today].items > 0) { s.days[today].items--; }
        recordAnswer(s, ex, { verdict: 'correct' });
      });
    },
  };
}

export function celebrate() {
  const s = store.get();
  const streak = computeStreak(s.days, { restDays: s.profile.restDays, usedFreezes: s.streak.used });
  let fresh = [];
  store.update(st => { fresh = checkAchievements(st, { streak, scriptComplete: false }); });
  fresh.forEach(a => toast(`Achievement: ${a.title}`));
}
