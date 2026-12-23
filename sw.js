// LanguageForge service worker — offline-first.
// Bump VERSION whenever app files change so clients pick up the new build.
const VERSION = 'lf-v0.10.1244';
const PRECACHE = [
  './', 'index.html', 'manifest.webmanifest', 'css/app.css',
  'assets/icon.svg', 'assets/icon-192.png', 'assets/icon-512.png', 'assets/apple-touch-icon.png',
  'js/main.js', 'js/app.js', 'js/lib/dom.js',
  'js/core/checker.js', 'js/core/facets.js', 'js/core/goals.js', 'js/core/memory.js', 'js/core/next.js', 'js/core/own.js', 'js/core/epub.js', 'js/core/writing.js', 'js/core/cyrillic.js', 'js/views/cyrillic.js', 'js/core/proof.js', 'js/core/gunzip.js', 'js/core/forms.js', 'js/core/exam.js', 'js/core/streak.js', 'js/core/curriculum.js', 'js/core/diagnostic.js', 'js/core/exercises.js', 'js/core/fsrs.js', 'js/core/grading.js', 'js/core/learner.js',
  'js/core/session.js', 'js/core/lessons.js', 'js/core/mistakes.js', 'js/core/feedback.js', 'js/core/report.js', 'js/core/social.js', 'js/core/audio.js', 'js/core/speech.js', 'js/core/speaking.js', 'js/core/voice.js', 'js/core/store.js', 'js/core/offline.js', 'js/core/tutor.js', 'js/core/localai.js',
  'js/data/catalog.js', 'js/data/skill-path.js', 'js/data/comparisons.js', 'js/data/science.js', 'js/data/scripts.js', 'js/data/alphabets.js', 'js/data/han.js',
  'js/data/courses/_make.js', 'js/data/courses/registry.js', 'js/data/courses/parts.js', 
  'js/data/cando.js', 'js/data/pack-index.js', 'js/data/glotto.js', 'js/data/wiki-stats.js', 'js/data/packs.js', 'js/data/culture.js', 'js/data/prosody.js', 'js/core/web.js', 'js/views/advanced.js', 'js/views/library.js', 'js/views/selfassess.js',
  'js/ui/charts.js', 'js/ui/record.js', 'js/ui/runner.js', 'js/ui/trace.js', 'js/ui/tutor-panel.js',
  'js/views/achievements.js', 'js/views/add.js', 'js/views/analytics.js', 'js/views/assess.js', 'js/views/compare.js', 'js/views/conversation.js', 'js/views/speaking.js', 'js/views/talk.js', 'js/views/oral.js', 'js/core/talk.js', 'js/data/oral.js',
  'js/views/grammar.js', 'js/views/immersion.js', 'js/views/own.js', 'js/views/languages.js', 'js/views/lesson.js', 'js/views/path.js', 'js/views/course.js', 'js/views/social.js', 'js/views/audio.js', 'js/views/practice.js',
  'js/views/pronunciation.js', 'js/views/science.js', 'js/views/status.js', 'js/views/exam.js', 'js/views/settings.js', 'js/views/today.js', 'js/views/vault.js', 'js/views/welcome.js',
];
const FONT_CACHE = 'lf-fonts', DATA_CACHE = 'lf-packs';   // both outlive a version: course data stays available offline after an update
// Course files are not listed above: they are kept when a course is opened, and a new version fetches again those the last
// one held, so a learner's own languages stay available offline without downloading everyone else's.
const COURSE = /\/js\/data\/courses\/(?!_make|registry|parts)[\w-]+\.js$/, OWN = 250;   // more than OWN files is the old keep-everything copy
async function ownCourses(cache) {
  for (const name of await caches.keys()) if (name.startsWith('lf-v') && name !== VERSION) {
    const urls = (await (await caches.open(name)).keys()).map(r => r.url).filter(u => COURSE.test(new URL(u).pathname));
    if (urls.length <= OWN) await Promise.allSettled(urls.map(u => cache.add(new Request(u, { cache: 'reload' }))));
  }
}
self.addEventListener('install', e => {
  // cache: 'reload' bypasses the browser's HTTP cache, so a new version never stores a stale copy of a file
  // (GitHub Pages lets browsers keep files for 10 minutes) next to fresh ones.
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(PRECACHE.map(u => new Request(u, { cache: 'reload' }))).then(() => ownCourses(c))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION && k !== FONT_CACHE && k !== DATA_CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  // Never cache API traffic (AI tutor) — it must go to the network.
  if (url.hostname.endsWith('anthropic.com')) return;
  if (url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com' || url.hostname === 'esm.sh') {
    e.respondWith(caches.open(FONT_CACHE).then(async c => {
      const hit = await c.match(req);
      const net = fetch(req).then(r => { if (r.ok || r.type === 'opaque') c.put(req, r.clone()); return r; }).catch(() => hit);
      return hit || net;
    }));
    return;
  }
  if (url.origin !== location.origin) return;
  // App shell & content: network first (so updates arrive immediately) with a short timeout,
  // falling back to the cache — which makes the app fully usable offline.
  e.respondWith((async () => {
    const cache = await caches.open(/\/data\/[^/]+\/.+\.json(\.gz)?$/.test(url.pathname) ? DATA_CACHE : VERSION);
    // Without a cached copy there is nothing to fall back to, so wait for the network however long it takes (large
    // sentence packs on a slow connection). With one, give the network 6 s and keep refreshing the cache behind it.
    const cached = (await cache.match(req, { ignoreSearch: true })) || (await caches.match(req, { ignoreSearch: true }));
    const net = fetch(req, { cache: 'no-cache' }).then(r => { if (r.ok) cache.put(req, r.clone()); return r; });
    net.catch(() => {});
    try {
      return cached ? await Promise.race([net, new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), 6000))]) : await net;
    } catch {
      const hit = (await cache.match(req, { ignoreSearch: true })) || (await caches.match(req, { ignoreSearch: true }));
      if (hit) return hit;
      if (req.mode === 'navigate') return (await cache.match('index.html')) || Response.error();
      return Response.error();
    }
  })());
});
