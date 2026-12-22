// Shared application context (store, routing helpers, active course, UI helpers).
import { createStore } from './core/store.js';
import { COURSES } from './data/courses/registry.js';
import { EXTRA_PACKS } from './data/catalog.js';
import { packByCode } from './data/pack-index.js';
import { wikiCode, wikiArticles } from './core/web.js';
import { esc, html, raw } from './lib/dom.js';

export const store = createStore();
export const S = () => store.get();

export const NAV = [
  { id: 'library', label: 'Language Library', icon: 'search', group: 'Languages' },
  { id: 'languages', label: 'My languages', icon: 'globe', group: 'Languages' },
  { id: 'today', label: 'Today', icon: 'today', group: 'Learn' },
  { id: 'course', label: 'Course map', icon: 'path', group: 'Learn' },
  { id: 'path', label: 'Learning Path', icon: 'path', group: 'Learn' },
  { id: 'practice', label: 'Practice', icon: 'practice', group: 'Learn' },
  { id: 'speaking', label: 'Speaking Studio', icon: 'mic', group: 'Learn' },
  { id: 'conversation', label: 'Conversation', icon: 'chat', group: 'Learn' },
  { id: 'immersion', label: 'Immersion', icon: 'book', group: 'Learn' },
  { id: 'advanced', label: 'Advanced Lab (B2→C2)', icon: 'spark', group: 'Learn' },
  { id: 'grammar', label: 'Grammar Academy', icon: 'grammar', group: 'Study' },
  { id: 'vault', label: 'Vocabulary Vault', icon: 'vault', group: 'Study' },
  { id: 'pronunciation', label: 'Pronunciation Lab', icon: 'mic', group: 'Study' },
  { id: 'compare', label: 'Language Comparison', icon: 'compare', group: 'Study' },
  { id: 'analytics', label: 'Analytics', icon: 'chart', group: 'You' },
  { id: 'social', label: 'Quests & friends', icon: 'award', group: 'You' },
  { id: 'achievements', label: 'Achievements', icon: 'award', group: 'You' },
  { id: 'settings', label: 'Settings', icon: 'settings', group: 'You' },
];

export function myCourses() {
  const s = S();
  return Object.entries(s.courses).filter(([id]) => COURSES[id]).map(([id, c]) => ({ id, ...c, course: COURSES[id] }));
}

export function activeCourse() {
  const s = S();
  const id = s.profile.active && s.courses[s.profile.active] && COURSES[s.profile.active] ? s.profile.active : myCourses().find(c => c.status !== 'paused')?.id || myCourses()[0]?.id;
  return id ? COURSES[id] : null;
}
export function setActive(id) { store.update(s => { s.profile.active = id; }); }

/** Interface label, optionally in the target language when progressive immersion is on. */
export function L(text, minLevel = 1) {
  const s = S(); const c = activeCourse();
  if (!c || (s.profile.immersion || 0) < minLevel) return text;
  return c.ui?.[text] || text;
}

export const go = h => { if (location.hash !== h) location.hash = h; else window.dispatchEvent(new HashChangeEvent('hashchange')); };

/** Minimal markdown: **bold**, *italic*, paragraphs. Input is escaped first. */
export function md(text) {
  return esc(text).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>').replace(/\*(.+?)\*/g, '<em>$1</em>').replace(/\n\n+/g, '</p><p>').replace(/\n/g, '<br>');
}

const openSheets = new Set();
export function closeAllSheets() { [...openSheets].forEach(c => c()); }

/** Bottom sheet / modal. Returns { el, close }. */
export function sheet(content, { onClose, label = 'Dialog' } = {}) {
  const root = document.getElementById('sheet-root');
  const back = document.createElement('div'); back.className = 'sheet-backdrop';
  const el = document.createElement('div'); el.className = 'sheet'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); el.setAttribute('aria-label', label);
  el.innerHTML = `<div class="grab"></div>${content}`;
  const prev = document.activeElement;
  const close = () => { if (!openSheets.delete(close)) return; back.remove(); el.remove(); document.removeEventListener('keydown', key); onClose?.(); prev?.focus?.(); };
  openSheets.add(close);
  const key = e => { if (e.key === 'Escape') close(); };
  back.addEventListener('click', close);
  document.addEventListener('keydown', key);
  root.append(back, el);
  setTimeout(() => (el.querySelector('[autofocus]') || el.querySelector('button, input, a'))?.focus(), 30);
  el.querySelectorAll('[data-close]').forEach(b => b.addEventListener('click', close));
  return { el, close };
}

export function tierTag(tier) {
  const m = { structured: 'Full course', starter: 'Core course', corpus: 'Sentence course', catalog: 'Awaiting resources' };
  return html`<span class="tag ${tier}">${m[tier] || tier}</span>`;
}

const CEFR = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
/**
 * Highest CEFR level this app has graded material for, from authored units/texts and pack bands
 * (a band counts once it holds at least 150 sentences). Pack bands are estimates from length and word frequency.
 */
export function contentCeiling(l) {
  if (!l) return null;
  let best = -1;
  const c = COURSES[l.course || l.id];
  if (c) for (const u of [...(c.units || []), ...(c.texts || [])]) if ((u.n == null || (u.n < 100 && !u.corpus)) && CEFR.includes(u.level)) best = Math.max(best, CEFR.indexOf(u.level));
  for (const code of [l.pack, ...(EXTRA_PACKS[l.id] || [])].filter(Boolean)) {
    const b = packByCode[code]?.bands || {};
    for (const [k, n] of Object.entries(b)) if (n >= 150) best = Math.max(best, CEFR.indexOf(k));
  }
  return best < 0 ? null : CEFR[best];
}
/**
 * Honest C1 readiness for a catalogue entry: what this app offers on the way to C1 in that language.
 * None of these says a learner can reach C1 here: docs/READINESS.md (scripts/report/readiness.mjs) answers that.
 *  full       authored units to C1 + plenty of authentic reading (or graded C1 material where no Wikipedia exists)
 *  selfstudy  no authored C1 units, but large B2/C1 graded sentence bands + a sizeable Wikipedia + grammar reference
 *  course     authored units to C1, but speaking role-plays or extra reading don’t yet cover every level
 *  partial    some advanced material, not enough to reach C1 from this app alone
 */
export function c1Readiness(l) {
  if (!l) return null;
  const c = COURSES[l.course || l.id];
  let authored = -1;
  if (c) for (const u of c.units || []) if (u.n < 100 && !u.corpus && CEFR.includes(u.level)) authored = Math.max(authored, CEFR.indexOf(u.level));
  const bands = { A1: 0, A2: 0, B1: 0, B2: 0, C1: 0 };
  for (const code of [l.pack, ...(EXTRA_PACKS[l.id] || [])].filter(Boolean)) for (const [k, n] of Object.entries(packByCode[code]?.bands || {})) bands[k] += n;
  const wiki = wikiCode({ id: l.course || l.id, catalogId: l.id });
  const articles = wikiArticles(wiki);
  // native recordings in every attached pack (Tatoeba audio, FLEURS listening, OpenSLR dictation), not only the main pack
  const audio = [l.pack, ...(EXTRA_PACKS[l.id] || [])].filter(Boolean).reduce((s, code) => s + (packByCode[code]?.audio || 0), 0);
  const rpLevels = new Set([...(c?.dialogues || []), ...(c?.scenarios || [])].map(d => d.level).filter(x => CEFR.includes(x)));
  const rpTop = Math.max(-1, ...[...rpLevels].map(x => CEFR.indexOf(x)));
  const checks = [
    { k: 'grammar', ok: authored >= 3 ? (authored >= 4 ? 'yes' : 'part') : 'no', label: authored >= 0 ? `Authored units to ${CEFR[authored]}` : 'No authored units (sentence course + grammar reference)' },
    { k: 'graded', ok: bands.B2 >= 300 && bands.C1 >= 300 ? 'yes' : bands.B2 + bands.C1 >= 300 ? 'part' : 'no', label: `${(bands.B2 + bands.C1).toLocaleString()} graded B2–C1 sentences` },
    { k: 'reading', ok: articles >= 50000 ? 'yes' : articles >= 10000 ? 'part' : 'no', label: wiki ? `Wikipedia: ${articles.toLocaleString()} articles for authentic reading` : 'No Wikipedia for authentic reading' },
    { k: 'speaking', ok: ['A1', 'A2', 'B1', 'B2', 'C1'].every(x => rpLevels.has(x)) ? 'yes' : rpTop >= 2 ? 'part' : 'no', label: rpTop >= 0 ? `Speaking role-plays up to ${CEFR[rpTop]} (plus daily say-it and timed talks)` : 'No authored role-plays (say-it and timed talks only)' },
    { k: 'audio', ok: audio >= 1000 ? 'yes' : audio > 0 ? 'part' : 'no', label: audio ? `${audio.toLocaleString()} native recordings` : 'No native recordings (device voice if available)' },
  ];
  const ok = k => checks.find(x => x.k === k).ok;
  let verdict = 'partial';
  if (authored >= 4 && ok('speaking') === 'yes' && (ok('reading') !== 'no' || bands.C1 >= 300)) verdict = 'full';
  else if (authored >= 4) verdict = 'course';
  else if (ok('graded') === 'yes' && (ok('reading') !== 'no' || authored >= 3)) verdict = 'selfstudy';
  return { verdict, checks, authored: authored >= 0 ? CEFR[authored] : null, articles, bands };
}
export const READINESS_LABEL = { full: 'Units to C1, still being deepened', course: 'Units to C1, less speaking', selfstudy: 'Self-study material to C1', partial: '' };
export function readinessTag(l) {
  const r = c1Readiness(l);
  if (!r || r.verdict === 'partial') return '';
  return html`<span class="tag" title="${r.checks.map(c => `${c.ok === 'yes' ? '✓' : c.ok === 'part' ? '◐' : '✗'} ${c.label}`).join(' · ')}">${READINESS_LABEL[r.verdict]}</span>`;
}

export function ceilingTag(l) {
  const c = contentCeiling(l);
  return c ? html`<span class="tag" title="Highest level with graded material in this app (sentence bands are estimates)">Material to ${c}</span>` : '';
}

export function courseHue(course) { return course?.hue ?? 20; }
export { raw, html, esc };
