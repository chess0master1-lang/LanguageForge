// What the tutor and the conversation partner remember between visits. Kept in the learner's own data on this device;
// a cloud model sees it only when the learner has set one up and asks it something.
const cut = (x, n) => String(x ?? '').slice(0, n), key = (id, k) => `${id}:${k}`;
export const LIMITS = { chat: 30, talks: 10, turns: 40, fixes: 60 };

export const tutorChat = (state, id) => state.custom[key(id, 'tutor')] || [];
export function saveTutorChat(state, id, msgs) {
  state.custom[key(id, 'tutor')] = msgs.filter(m => !m.failed).slice(-LIMITS.chat).map(m => ({ role: m.role, content: cut(m.content, 1500), ...(m.shown ? { shown: cut(m.shown, 600) } : {}) }));
}
/** Messages a model can take: they start with the learner's turn. */
export const forModel = msgs => { const ok = msgs.filter(m => !m.failed), i = ok.findIndex(m => m.role === 'user'); return i < 0 ? [] : ok.slice(i).map(m => ({ role: m.role, content: m.content })); };

/** The partner's reply taken apart: what was said, the correction (“✎ …”) and the translation (“EN: …”). */
export function replyParts(text) {
  const lines = String(text || '').split('\n').map(l => l.trim()), is = (l, r) => r.test(l);
  return { main: lines.filter(l => l && !is(l, /^(✎|EN:)/)).join('\n'), fix: lines.filter(l => is(l, /^✎/)).map(l => l.replace(/^✎\s*/, '')).filter(Boolean).join(' ') || null, en: lines.find(l => is(l, /^EN:/))?.replace(/^EN:\s*/, '') || null };
}
// Models sometimes add a correction line only to say there is nothing to correct. Dropped only when every sentence of it says so.
const NOTHING = /^((there (is|are|were) )?no (\w+ )?(errors?|mistakes?|corrections?)( (here|found|needed|necessary|to correct|in (this|your|the) (last )?(message|sentence|reply)))*|none|nothing( to correct)?|((that|this|it|everything|your (sentence|message|reply))( is|’s|'s|s)? |all )?(correct|perfect|fine|right)|(very )?(well done|good|great)( job| work)?|n\/a)$/i;
const nothing = fix => { const parts = fix.split(/[.!;,–—]+/).map(x => x.replace(/^[\s✓✔👍()]+|[\s✓✔👍()]+$/gu, '')).filter(Boolean); return !parts.length || parts.every(x => NOTHING.test(x)); };
export const fixesOf = (state, id) => state.custom[key(id, 'fixes')] || [];
export function noteFix(state, id, said, fix, now = Date.now()) {
  if (!fix || !said || nothing(fix)) return false;
  state.custom[key(id, 'fixes')] = [...fixesOf(state, id).filter(x => x.said !== cut(said, 300)), { t: now, said: cut(said, 300), fix: cut(fix, 400) }].slice(-LIMITS.fixes);
  return true;
}
export const talksOf = (state, id) => state.custom[key(id, 'talks')] || [];
/** Saving again with the same start time replaces the earlier copy of that conversation. */
export function saveTalk(state, id, { topic, level, msgs }, now = Date.now()) {
  const turns = msgs.filter(m => !m.failed && !m.cue);
  if (!turns.some(m => m.role === 'user')) return false;
  state.custom[key(id, 'talks')] = [...talksOf(state, id).filter(x => x.t !== now), { t: now, topic: cut(topic, 120), level, msgs: turns.slice(-LIMITS.turns).map(m => ({ role: m.role, content: cut(m.content, 800) })) }].slice(-LIMITS.talks);
  return true;
}
export function forget(state, id, what) { delete state.custom[key(id, what)]; }
