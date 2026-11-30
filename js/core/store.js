// Local-first persistent state (localStorage), with export/import and schema migration.
// No account or server is required; everything stays on the device unless the learner exports it.

const KEY = 'languageforge:v1';
export const SCHEMA = 1;

export function defaultState(now = Date.now()) {
  return {
    version: SCHEMA, createdAt: now,
    profile: { name: '', known: [], theme: 'system', reducedMotion: false, fontScale: 1, immersion: 0, restDays: [], dailyGoal: 30, onboarded: false, correction: 'significant', tutorMode: 'patient', reminderTime: '08:00' },
    ai: { enabled: false, apiKey: '', model: 'claude-opus-5-5' },
    courses: {},
    cards: {},
    log: [],
    days: {},
    achievements: {},
    assessments: [],
    conversations: [],
    decks: {},
    custom: {},
    tracked: {},
    reading: {},
    streak: { freezes: 1, used: [] },
  };
}

function memoryStorage() { const m = new Map(); return { getItem: k => m.get(k) ?? null, setItem: (k, v) => m.set(k, String(v)), removeItem: k => m.delete(k) }; }
function storage() {
  try { if (typeof localStorage !== 'undefined') { localStorage.setItem('__lf', '1'); localStorage.removeItem('__lf'); return localStorage; } } catch { /* private mode */ }
  return memoryStorage();
}

export function migrate(raw) {
  const base = defaultState(raw?.createdAt);
  if (!raw || typeof raw !== 'object') return base;
  const s = { ...base, ...raw, profile: { ...base.profile, ...(raw.profile || {}) }, ai: { ...base.ai, ...(raw.ai || {}) }, streak: { ...base.streak, ...(raw.streak || {}) } };
  for (const k of ['courses', 'cards', 'days', 'achievements', 'decks', 'custom', 'tracked', 'reading']) if (typeof s[k] !== 'object' || Array.isArray(s[k]) || !s[k]) s[k] = {};
  for (const k of ['log', 'assessments', 'conversations']) if (!Array.isArray(s[k])) s[k] = [];
  s.version = SCHEMA;
  return s;
}

export function createStore(store = storage()) {
  let state;
  try { state = migrate(JSON.parse(store.getItem(KEY))); } catch { state = defaultState(); }
  const subs = new Set();
  let timer = null;
  const persist = () => {
    try { store.setItem(KEY, JSON.stringify(state)); }
    catch (e) {
      // Quota: trim the event log and retry once.
      state.log = state.log.slice(-1000);
      try { store.setItem(KEY, JSON.stringify(state)); } catch { console.error('LanguageForge: could not save progress', e); }
    }
  };
  return {
    get: () => state,
    update(fn) {
      fn(state);
      if (state.log.length > 6000) state.log = state.log.slice(-5000);
      clearTimeout(timer); timer = setTimeout(persist, 150);
      subs.forEach(f => f(state));
    },
    saveNow() { clearTimeout(timer); persist(); },
    subscribe(f) { subs.add(f); return () => subs.delete(f); },
    exportJSON() { return JSON.stringify({ app: 'LanguageForge', exportedAt: new Date().toISOString(), state: { ...state, ai: { ...state.ai, apiKey: '' } } }, null, 1); },
    importJSON(text) {
      const data = JSON.parse(text);
      const incoming = data?.state ?? data;
      if (!incoming || typeof incoming !== 'object' || !('courses' in incoming) || !('cards' in incoming)) throw new Error('This file is not a LanguageForge backup.');
      const key = state.ai.apiKey;
      state = migrate(incoming);
      state.ai.apiKey = key; // never imported from a file
      persist(); subs.forEach(f => f(state));
    },
    reset() { const key = state.ai.apiKey; state = defaultState(); state.ai.apiKey = key; persist(); subs.forEach(f => f(state)); },
  };
}
