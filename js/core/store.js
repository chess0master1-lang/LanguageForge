// Local-first persistent state (localStorage), with export/import and schema migration.
// No account or server is required; everything stays on the device unless the learner exports it.

const KEY = 'languageforge:v1';
export const SCHEMA = 1;

export function defaultState(now = Date.now()) {
  return {
    version: SCHEMA, createdAt: now,
    profile: { name: '', known: [], theme: 'system', reducedMotion: false, fontScale: 1, immersion: 0, restDays: [], dailyGoal: 30, onboarded: false, correction: 'significant', tutorMode: 'patient', reminderTime: '08:00', weeklyXP: 250 },
    ai: { enabled: false, provider: 'local', apiKey: '', model: 'claude-opus-5-5', localModel: 'Qwen2.5-7B-Instruct-q4f16_1-MLC', pcUrl: 'http://localhost:11434', pcModel: '' },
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
    friends: {},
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
  for (const k of ['courses', 'cards', 'days', 'achievements', 'decks', 'custom', 'tracked', 'reading', 'friends']) if (typeof s[k] !== 'object' || Array.isArray(s[k]) || !s[k]) s[k] = {};
  for (const k of ['log', 'assessments', 'conversations']) if (!Array.isArray(s[k])) s[k] = [];
  renameCourseIds(s);
  // 2026-11-30: sentence courses went from one unit per difficulty band to units of about 25 sentences. A skip saved
  // under the old numbering is kept as `legacySkip` and interpreted by lessons.js skippedUnits().
  for (const cs of Object.values(s.courses)) {
    if (!cs || typeof cs !== 'object' || cs.unitScheme === 2) continue;
    if (cs.skipUnits) { cs.legacySkip = cs.skipUnits; delete cs.skipUnits; }
    cs.unitScheme = 2;
  }
  s.version = SCHEMA;
  return s;
}

// Languages that were first studied under an automatic pack id and later got a full course
// under their usual code. Progress moves to the new id; nothing is lost.
export const RENAMED_COURSES = { slk: 'sk', mkd: 'mk', afr: 'af', bel: 'be', glg: 'gl', slv: 'sl', guj: 'gu', jav: 'jv', hat: 'ht', tgk: 'tg', kir: 'ky', tat: 'tt', ori: 'or', asm: 'as', ltz: 'lb', sun: 'su', tuk: 'tk', uig: 'ug', sna: 'sn', fry: 'fy', nya: 'ny', bak: 'ba' };
function renameCourseIds(s) {
  const to = id => RENAMED_COURSES[id];
  for (const k of ['courses', 'tracked']) {
    for (const from of Object.keys(s[k])) if (to(from) && !(to(from) in s[k])) { s[k][to(from)] = s[k][from]; delete s[k][from]; }
  }
  for (const key of Object.keys(s.cards)) {
    const [cid, ...rest] = key.split('|');
    if (!to(cid)) continue;
    const nk = [to(cid), ...rest].join('|');
    if (!(nk in s.cards)) s.cards[nk] = { ...s.cards[key], courseId: to(cid) };
    delete s.cards[key];
  }
  for (const key of Object.keys(s.custom)) {
    const i = key.indexOf(':'); const cid = i > 0 ? key.slice(0, i) : '';
    if (to(cid) && !((to(cid) + key.slice(i)) in s.custom)) { s.custom[to(cid) + key.slice(i)] = s.custom[key]; delete s.custom[key]; }
  }
  for (const e of s.log) if (e && to(e.c)) { e.c = to(e.c); if (typeof e.card === 'string') e.card = e.card.replace(/^[^|]+/, to); }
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
      try { store.setItem(KEY, JSON.stringify(state)); } catch { console.error('LanguageForge: could not save progress', e); globalThis.dispatchEvent?.(new Event('lf-save-failed')); }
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
