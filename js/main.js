// Boot, shell rendering and hash router.
import { store, S, NAV, L, go, sheet, activeCourse, myCourses, setActive, closeAllSheets } from './app.js';
import { html, raw, icon, toast } from './lib/dom.js';
import { streakState, autoFreeze, earnFreezes } from './core/streak.js';

const VIEWS = {
  welcome: () => import('./views/welcome.js'),
  today: () => import('./views/today.js'),
  lesson: () => import('./views/lesson.js'),
  languages: () => import('./views/languages.js'),
  library: () => import('./views/library.js'),
  advanced: () => import('./views/advanced.js'),
  selfassess: () => import('./views/selfassess.js'),
  add: () => import('./views/add.js'),
  path: () => import('./views/path.js'),
  course: () => import('./views/course.js'),
  social: () => import('./views/social.js'),
  audio: () => import('./views/audio.js'),
  practice: () => import('./views/practice.js'),
  conversation: () => import('./views/conversation.js'),
  speaking: () => import('./views/speaking.js'), talk: () => import('./views/talk.js'), oral: () => import('./views/oral.js'),
  immersion: () => import('./views/immersion.js'),
  grammar: () => import('./views/grammar.js'),
  vault: () => import('./views/vault.js'),
  pronunciation: () => import('./views/pronunciation.js'),
  compare: () => import('./views/compare.js'),
  analytics: () => import('./views/analytics.js'),
  status: () => import('./views/status.js'),
  exam: () => import('./views/exam.js'),
  achievements: () => import('./views/achievements.js'),
  settings: () => import('./views/settings.js'),
  science: () => import('./views/science.js'),
  assess: () => import('./views/assess.js'),
};

const BRAND = `<svg class="brand-mark" viewBox="0 0 32 32" aria-hidden="true"><defs><linearGradient id="bm" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e0703a"/><stop offset="1" stop-color="#9c3412"/></linearGradient></defs><rect width="32" height="32" rx="9" fill="url(#bm)"/><path d="M9 23V9h10M9 16h7" stroke="#fff6ee" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" fill="none"/><circle cx="22.5" cy="21.5" r="3" fill="#fff6ee"/></svg>`;

function applyPrefs() {
  const p = S().profile;
  const root = document.documentElement;
  root.dataset.theme = p.theme || 'system';
  root.dataset.motion = p.reducedMotion ? 'reduce' : 'auto';
  root.style.setProperty('--fs', String(p.fontScale || 1));
}

function renderShell(route) {
  const groups = [...new Set(NAV.map(n => n.group))];
  const courses = myCourses();
  const active = activeCourse();
  document.getElementById('sidebar').innerHTML = html`
    <a class="brand" href="#/today">${raw(BRAND)}<span class="brand-name">LanguageForge</span></a>
    ${courses.length ? (() => { const ss = streakState(S()); return html`<a class="streak-chip ${ss.studiedToday ? 'lit' : ss.atRisk ? 'risk' : ''}" href="#/today" title="${ss.studiedToday ? 'Streak safe today' : 'Do a lesson today to keep your streak'}">${icon('flame', 18)}<strong>${ss.current}</strong><span>${ss.studiedToday ? 'day streak ✓' : ss.atRisk ? 'at risk today' : 'day streak'}</span></a>`; })() : ''}
    ${courses.length ? html`<div class="lang-switch"><label class="sr-only" for="lang-switch">Active language</label>
      <select id="lang-switch" class="input">${courses.map(c => html`<option value="${c.id}" ${active?.id === c.id ? 'selected' : ''}>${c.course.name}</option>`)}</select></div>` : ''}
    ${groups.map(g => html`<div class="nav-group eyebrow">${g}</div><nav class="nav">${NAV.filter(n => n.group === g).map(n => html`<a href="#/${n.id}" ${route === n.id ? 'aria-current="page"' : ''}>${icon(n.icon)}<span title="${n.label}">${L(n.label)}</span></a>`)}</nav>`)}
    <div class="side-foot"><a href="#/science">How LanguageForge teaches</a> · <a href="#/status">Language status</a><br><span>Local-first · your data stays on this device</span></div>`;
  // [route, short label, icon, full label used for immersion translation]
  const tabs = [['today', 'Today', 'today', 'Today'], ['course', 'Course', 'path', 'Course map'], ['practice', 'Practice', 'practice', 'Practice'], ['conversation', 'Talk', 'chat', 'Conversation']];
  const tabLabel = (short, full) => { const t = L(full); return t === full ? short : t; };
  document.getElementById('tabbar').innerHTML = html`${tabs.map(([id, label, ic, full]) => html`<a href="#/${id}" ${route === id ? 'aria-current="page"' : ''}>${icon(ic, 22)}<span>${tabLabel(label, full)}</span></a>`)}
    <button type="button" id="more-btn" ${!tabs.some(t => t[0] === route) ? 'aria-current="page"' : ''}>${icon('more', 22)}<span>More</span></button>`;
  document.getElementById('lang-switch')?.addEventListener('change', e => { setActive(e.target.value); route && go(`#/${route}`); });
  document.getElementById('more-btn')?.addEventListener('click', openMore);
  // Floating tutor button (hidden inside the exercise runner, which has its own “Ask”).
  let fab = document.getElementById('fab');
  if (!fab) { fab = document.createElement('button'); fab.id = 'fab'; fab.className = 'fab'; fab.setAttribute('aria-label', 'Ask the tutor'); fab.innerHTML = html`${icon('bulb', 24)}`.toString(); document.body.append(fab);
    fab.addEventListener('click', async () => { const { openTutor } = await import('./ui/tutor-panel.js'); openTutor({ course: activeCourse() }); }); }
  fab.hidden = !active || !route || route === 'welcome';
}

function openMore() {
  const courses = myCourses(); const active = activeCourse();
  const { el, close } = sheet(html`<h2 style="margin-bottom:14px">Menu</h2>
    ${courses.length > 1 ? html`<div class="field" style="margin-bottom:14px"><label for="m-lang">Active language</label><select id="m-lang" class="input">${courses.map(c => html`<option value="${c.id}" ${active?.id === c.id ? 'selected' : ''}>${c.course.name}</option>`)}</select></div>` : ''}
    <div class="list">${NAV.map(n => html`<a class="list-item" href="#/${n.id}" data-close>${icon(n.icon)}<span>${L(n.label)}</span></a>`)}
    <a class="list-item" href="#/science" data-close>${icon('flask')}<span>Learning science</span></a></div>`.toString(), { label: 'Menu' });
  el.querySelector('#m-lang')?.addEventListener('change', e => { setActive(e.target.value); close(); go(location.hash); });
  el.querySelectorAll('a').forEach(a => a.addEventListener('click', close));
}

let cleanup = null;
let renderToken = 0;
async function route() {
  const [name = 'today', ...params] = location.hash.replace(/^#\/?/, '').split('/').map(decodeURIComponent);
  const s = S();
  let r = VIEWS[name] ? name : 'today';
  if (!s.profile.onboarded && r !== 'welcome' && r !== 'science') { go('#/welcome'); return; }
  const token = ++renderToken;
  closeAllSheets();
  renderShell(r === 'lesson' || r === 'add' || r === 'assess' ? '' : r); // draw navigation immediately
  // Load sentence packs for the learner's languages and for the language this route is about.
  const slow = setTimeout(() => { const m = document.getElementById('main'); if (m && token === renderToken) m.innerHTML = '<div class="page narrow"><p class="muted" style="padding:40px 0">Loading language data…</p></div>'; }, 250);
  try { const { ensureCourses } = await import('./data/packs.js'); await ensureCourses([...Object.keys(s.courses), s.profile.active, params[0]]); } catch (e) { console.warn(e); }
  clearTimeout(slow);
  if (token !== renderToken) return;
  try { cleanup?.(); } catch { /* */ }
  cleanup = null;
  try { window.speechSynthesis?.cancel(); } catch { /* */ }
  renderShell(r === 'lesson' || r === 'add' || r === 'assess' ? '' : r);
  const main = document.getElementById('main');
  try {
    const mod = await VIEWS[r]();
    if (token !== renderToken) return;
    main.innerHTML = '';
    cleanup = (await mod.default(main, params)) || null;
    main.focus({ preventScroll: true });
    window.scrollTo({ top: 0, behavior: 'instant' in window ? 'instant' : 'auto' });
  } catch (e) {
    console.error(e);
    main.innerHTML = html`<div class="page narrow"><div class="card"><h2>Something went wrong</h2><p class="muted">This page failed to load: ${e.message}. Your progress is safe.</p><a class="btn" href="#/today">Back to Today</a></div></div>`.toString();
  }
}

// Streak upkeep on launch: earn freezes, and use one automatically for a missed day.
{ let used = false; store.update(st => { earnFreezes(st); used = autoFreeze(st); }); if (used) setTimeout(() => toast('A streak freeze covered yesterday: your streak is safe.'), 600); }

window.addEventListener('hashchange', route);
store.subscribe(() => applyPrefs());
applyPrefs();
route();

// Help screen readers & keyboard users
document.addEventListener('keydown', e => { if (e.key === '/' && !/input|textarea|select/i.test(document.activeElement?.tagName)) { e.preventDefault(); go('#/practice'); } });

// Persist immediately when the app is hidden (iOS may kill the page without unload).
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') store.saveNow(); });
window.addEventListener('pagehide', () => store.saveNow());

// Ask the browser to keep our storage (prevents eviction where supported).
navigator.storage?.persist?.().catch(() => {});

// Service worker for offline use.
if ('serviceWorker' in navigator && location.protocol !== 'file:') {
  navigator.serviceWorker.register('sw.js').then(reg => {
    reg.addEventListener('updatefound', () => {
      const nw = reg.installing;
      nw?.addEventListener('statechange', () => { if (nw.state === 'installed' && navigator.serviceWorker.controller) toast('An update is ready — reopen the app to use it.'); });
    });
  }).catch(err => console.warn('Service worker registration failed', err));
}
window.addEventListener('online', () => toast('Back online.'));
window.addEventListener('offline', () => toast('Offline — lessons, practice and progress still work.'));
