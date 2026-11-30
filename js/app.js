// Shared application context (store, routing helpers, active course, UI helpers).
import { createStore } from './core/store.js';
import { COURSES } from './data/courses/index.js';
import { EXTRA_PACKS } from './data/catalog.js';
import { packByCode } from './data/pack-index.js';
import { esc, html, raw } from './lib/dom.js';

export const store = createStore();
export const S = () => store.get();

export const NAV = [
  { id: 'library', label: 'Language Library', icon: 'search', group: 'Languages' },
  { id: 'languages', label: 'My languages', icon: 'globe', group: 'Languages' },
  { id: 'today', label: 'Today', icon: 'today', group: 'Learn' },
  { id: 'path', label: 'Learning Path', icon: 'path', group: 'Learn' },
  { id: 'practice', label: 'Practice', icon: 'practice', group: 'Learn' },
  { id: 'conversation', label: 'Conversation', icon: 'chat', group: 'Learn' },
  { id: 'immersion', label: 'Immersion', icon: 'book', group: 'Learn' },
  { id: 'advanced', label: 'Advanced Lab (B2→C2)', icon: 'spark', group: 'Learn' },
  { id: 'grammar', label: 'Grammar Academy', icon: 'grammar', group: 'Study' },
  { id: 'vault', label: 'Vocabulary Vault', icon: 'vault', group: 'Study' },
  { id: 'pronunciation', label: 'Pronunciation Lab', icon: 'mic', group: 'Study' },
  { id: 'compare', label: 'Language Comparison', icon: 'compare', group: 'Study' },
  { id: 'analytics', label: 'Analytics', icon: 'chart', group: 'You' },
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
  if (c) for (const u of [...(c.units || []), ...(c.texts || [])]) if ((u.n == null || u.n < 100) && CEFR.includes(u.level)) best = Math.max(best, CEFR.indexOf(u.level));
  for (const code of [l.pack, ...(EXTRA_PACKS[l.id] || [])].filter(Boolean)) {
    const b = packByCode[code]?.bands || {};
    for (const [k, n] of Object.entries(b)) if (n >= 150) best = Math.max(best, CEFR.indexOf(k));
  }
  return best < 0 ? null : CEFR[best];
}
export function ceilingTag(l) {
  const c = contentCeiling(l);
  return c ? html`<span class="tag" title="Highest level with graded material in this app (sentence bands are estimates)">Material to ${c}</span>` : '';
}

export function courseHue(course) { return course?.hue ?? 20; }
export { raw, html, esc };
