// LanguageForge service worker — offline-first.
// Bump VERSION whenever app files change so clients pick up the new build.
const VERSION = 'lf-v0.10.270';
const PRECACHE = [
  './', 'index.html', 'manifest.webmanifest', 'css/app.css',
  'assets/icon.svg', 'assets/icon-192.png', 'assets/icon-512.png', 'assets/apple-touch-icon.png',
  'js/main.js', 'js/app.js', 'js/lib/dom.js',
  'js/core/checker.js', 'js/core/streak.js', 'js/core/curriculum.js', 'js/core/diagnostic.js', 'js/core/exercises.js', 'js/core/fsrs.js', 'js/core/grading.js', 'js/core/learner.js',
  'js/core/session.js', 'js/core/lessons.js', 'js/core/mistakes.js', 'js/core/feedback.js', 'js/core/report.js', 'js/core/social.js', 'js/core/audio.js', 'js/core/speech.js', 'js/core/store.js', 'js/core/tutor.js',
  'js/data/catalog.js', 'js/data/comparisons.js', 'js/data/science.js', 'js/data/scripts.js',
  'js/data/courses/_make.js', 'js/data/courses/index.js', 'js/data/courses/es.js', 'js/data/courses/fr.js', 'js/data/courses/arz.js', 'js/data/courses/arb.js',
  'js/data/courses/apc.js', 'js/data/courses/cop-boh.js', 'js/data/courses/cop-sah.js', 'js/data/courses/minor.js',
  'js/data/courses/ext-modern.js', 'js/data/courses/ext-semitic.js', 'js/data/courses/ext-advanced.js', 'js/data/courses/ext-c1.js', 'js/data/courses/ext-cjk-ru.js', 'js/data/courses/ext-ru-arz-c1.js', 'js/data/courses/ext-c1b.js', 'js/data/courses/de.js', 'js/data/courses/zh.js', 'js/data/courses/tr.js', 'js/data/courses/nl.js', 'js/data/courses/pl.js', 'js/data/courses/el.js', 'js/data/courses/apd.js', 'js/data/courses/ars.js', 'js/data/courses/acw.js', 'js/data/courses/afb.js', 'js/data/courses/aeb.js', 'js/data/courses/ary.js', 'js/data/courses/acm.js', 'js/data/courses/mt.js', 'js/data/courses/ba.js', 'js/data/courses/qu.js', 'js/data/courses/ny.js', 'js/data/courses/nds.js', 'js/data/courses/bho.js', 'js/data/courses/tpi.js', 'js/data/courses/fy.js', 'js/data/courses/yue.js', 'js/data/courses/ckb.js', 'js/data/courses/sn.js', 'js/data/courses/ug.js', 'js/data/courses/lo.js', 'js/data/courses/tk.js', 'js/data/courses/su.js', 'js/data/courses/lb.js', 'js/data/courses/yi.js', 'js/data/courses/lat.js', 'js/data/courses/eo.js', 'js/data/courses/as.js', 'js/data/courses/or.js', 'js/data/courses/km.js', 'js/data/courses/mg.js', 'js/data/courses/si.js', 'js/data/courses/mn.js', 'js/data/courses/tt.js', 'js/data/courses/ky.js', 'js/data/courses/kmr.js', 'js/data/courses/ga.js', 'js/data/courses/eu.js', 'js/data/courses/cy.js', 'js/data/courses/tg.js', 'js/data/courses/ht.js', 'js/data/courses/gd.js', 'js/data/courses/haw.js', 'js/data/courses/gn.js', 'js/data/courses/ig.js', 'js/data/courses/ceb.js', 'js/data/courses/so.js', 'js/data/courses/xh.js', 'js/data/courses/zu.js', 'js/data/courses/my.js', 'js/data/courses/ps.js', 'js/data/courses/yo.js', 'js/data/courses/am.js', 'js/data/courses/jv.js', 'js/data/courses/ml.js', 'js/data/courses/kn.js', 'js/data/courses/gu.js', 'js/data/courses/te.js', 'js/data/courses/kk.js', 'js/data/courses/uz.js', 'js/data/courses/sl.js', 'js/data/courses/sq.js', 'js/data/courses/ka.js', 'js/data/courses/gl.js', 'js/data/courses/is.js', 'js/data/courses/be.js', 'js/data/courses/af.js', 'js/data/courses/ne.js', 'js/data/courses/ha.js', 'js/data/courses/mk.js', 'js/data/courses/pa.js', 'js/data/courses/ta.js', 'js/data/courses/et.js', 'js/data/courses/hy.js', 'js/data/courses/lv.js', 'js/data/courses/az.js', 'js/data/courses/lt.js', 'js/data/courses/ca.js', 'js/data/courses/mr.js', 'js/data/courses/hr.js', 'js/data/courses/sk.js', 'js/data/courses/ms.js', 'js/data/courses/bg.js', 'js/data/courses/sr.js', 'js/data/courses/tl.js', 'js/data/courses/th.js', 'js/data/courses/nb.js', 'js/data/courses/da.js', 'js/data/courses/fi.js', 'js/data/courses/hu.js', 'js/data/courses/he.js', 'js/data/courses/cs.js', 'js/data/courses/ro.js', 'js/data/courses/sv.js', 'js/data/courses/sw.js', 'js/data/courses/uk.js', 'js/data/courses/fa.js', 'js/data/courses/vi.js', 'js/data/courses/id.js', 'js/data/courses/ur.js', 'js/data/courses/bn.js', 'js/data/courses/hi.js', 'js/data/courses/ext-ja-ko-c1.js', 'js/data/courses/ext-apc-c1.js', 'js/data/courses/ext-speaking.js', 'js/data/courses/ext-speaking2.js', 'js/data/courses/ext-speaking3.js', 'js/data/courses/ext-topics-22.js', 'js/data/courses/ext-topics-21.js', 'js/data/courses/ext-topics-20.js', 'js/data/courses/ext-topics-19.js', 'js/data/courses/ext-topics-18.js', 'js/data/courses/ext-topics-17.js', 'js/data/courses/ext-topics-16.js', 'js/data/courses/ext-topics-15.js', 'js/data/courses/ext-topics-14.js', 'js/data/courses/ext-topics-13.js', 'js/data/courses/ext-topics-12.js', 'js/data/courses/ext-leisure-5.js', 'js/data/courses/ext-work-5.js', 'js/data/courses/ext-emotions-5.js', 'js/data/courses/ext-topics-11.js', 'js/data/courses/ext-leisure-4.js', 'js/data/courses/ext-work-4.js', 'js/data/courses/ext-emotions-4.js', 'js/data/courses/ext-topics-10.js', 'js/data/courses/ext-topics-9.js', 'js/data/courses/ext-travel-2.js', 'js/data/courses/ext-travel-1.js', 'js/data/courses/ext-clothes-3.js', 'js/data/courses/ext-home-2.js', 'js/data/courses/ext-home-1.js', 'js/data/courses/ext-clothes-2.js', 'js/data/courses/ext-clothes-1.js', 'js/data/courses/ext-work-3.js', 'js/data/courses/ext-emotions-3.js', 'js/data/courses/ext-leisure-3.js', 'js/data/courses/ext-leisure-2.js', 'js/data/courses/ext-work-2.js', 'js/data/courses/ext-emotions-2.js', 'js/data/courses/ext-work-1.js', 'js/data/courses/ext-emotions-1.js', 'js/data/courses/ext-leisure-1.js', 'js/data/courses/ext-topics-ar.js', 'js/data/courses/ext-topics-8.js', 'js/data/courses/ext-topics-7.js', 'js/data/courses/ext-topics-6.js', 'js/data/courses/ext-topics-5.js', 'js/data/courses/ext-topics-4.js', 'js/data/courses/ext-topics-3.js', 'js/data/courses/ext-topics-2.js', 'js/data/courses/ext-topics-eu2.js', 'js/data/courses/ext-topics-eu.js', 'js/data/courses/ext-es-fr-more3.js', 'js/data/courses/ext-yo-am-ha-yi.js', 'js/data/courses/ext-compare.js', 'js/data/courses/ext-questions-2.js', 'js/data/courses/ext-questions-1.js', 'js/data/courses/ext-tt-ug-jv-su-qu-sn.js', 'js/data/courses/ext-zu-xh-ig-ny-so-mg.js', 'js/data/courses/ext-km-lo-my.js', 'js/data/courses/ext-ps-ckb-kmr.js', 'js/data/courses/ext-ka-or-as-si.js', 'js/data/courses/ext-lb-fy-bho-ml-kn-tk.js', 'js/data/courses/ext-yue-lat-tg-ky-be-ceb.js', 'js/data/courses/ext-eo-sq-mk-ht-yi-tpi-mt.js', 'js/data/courses/ext-ta-hi-ur-bn-more.js', 'js/data/courses/ext-cop-more3.js', 'js/data/courses/ext-te-gu-more.js', 'js/data/courses/ext-arabic-time.js', 'js/data/courses/ext-time-more6.js', 'js/data/courses/ext-syc-more3.js', 'js/data/courses/ext-time-more5.js', 'js/data/courses/ext-time-more4.js', 'js/data/courses/ext-time-more3.js', 'js/data/courses/ext-time-more2.js', 'js/data/courses/ext-time-more.js', 'js/data/courses/ext-apc-more2.js', 'js/data/courses/ext-arz-more3.js', 'js/data/courses/ext-nl-sv-id-more2.js', 'js/data/courses/ext-ru-pl-uk-el-more2.js', 'js/data/courses/ext-ko-zh-more2.js', 'js/data/courses/ext-ja-more2.js', 'js/data/courses/ext-de-it-pt-more2.js', 'js/data/courses/ext-es-fr-more2.js', 'js/data/courses/ext-pa-mr-ne-more.js', 'js/data/courses/ext-ka-hy-eu-mn-more.js', 'js/data/courses/ext-az-uz-kk-more.js', 'js/data/courses/ext-ur-bn-more.js', 'js/data/courses/ext-th-ms-tl-more.js', 'js/data/courses/ext-et-lt-lv-more.js', 'js/data/courses/ext-cy-ga-is-more.js', 'js/data/courses/ext-gl-af-sl-more.js', 'js/data/courses/ext-sr-hr-sk-more.js', 'js/data/courses/ext-da-nb-bg-more.js', 'js/data/courses/ext-fi-hu-more.js', 'js/data/courses/ext-ca-ro-cs-more.js', 'js/data/courses/ext-tr-more.js', 'js/data/courses/ext-sw-vi-more.js', 'js/data/courses/ext-syc-cop-more2.js', 'js/data/courses/ext-pl-uk-el-more.js', 'js/data/courses/ext-hi-he-fa-more.js', 'js/data/courses/ext-nl-sv-id-more.js', 'js/data/courses/ext-arb-more.js', 'js/data/courses/ext-ko-zh-more.js', 'js/data/courses/ext-ja-more.js', 'js/data/courses/ext-ru-more.js', 'js/data/courses/ext-de-it-pt-more.js', 'js/data/courses/ext-es-fr-more.js', 'js/data/courses/ext-cop-more.js', 'js/data/courses/ext-syc-more.js', 'js/data/courses/ext-apc-more.js', 'js/data/courses/ext-arz-more2.js', 'js/data/courses/ext-arz-more.js', 'js/data/courses/ext-c2-tpi.js', 'js/data/courses/ext-c1-classics.js', 'js/data/courses/ext-c2-su.js', 'js/data/courses/ext-c2-classics4.js', 'js/data/courses/ext-c2-mk.js', 'js/data/courses/ext-c2-kk.js', 'js/data/courses/ext-c2-az.js', 'js/data/courses/ext-c2-uz.js', 'js/data/courses/ext-c2-ta.js', 'js/data/courses/ext-c2-classics3.js', 'js/data/courses/ext-c2-classics2.js', 'js/data/courses/ext-c2-classics.js', 'js/data/courses/ext-c2-z.js', 'js/data/courses/ext-c2-y.js', 'js/data/courses/ext-c2-x.js', 'js/data/courses/ext-c2-w.js', 'js/data/courses/ext-c2-v.js', 'js/data/courses/ext-c2-u.js', 'js/data/courses/ext-c2-t.js', 'js/data/courses/ext-c2-s.js', 'js/data/courses/ext-c2-r.js', 'js/data/courses/ext-c2-q.js', 'js/data/courses/ext-c2-p.js', 'js/data/courses/ext-c2-o.js', 'js/data/courses/ext-c2-n.js', 'js/data/courses/ext-c2-m.js', 'js/data/courses/ext-c2-l.js', 'js/data/courses/ext-c2-k.js', 'js/data/courses/ext-c2-j.js', 'js/data/courses/ext-c2-i.js', 'js/data/courses/ext-c2-h.js', 'js/data/courses/ext-c2-g.js', 'js/data/courses/ext-c2-f.js', 'js/data/courses/ext-c2-e.js', 'js/data/courses/ext-c2-d.js', 'js/data/courses/ext-c2-c.js', 'js/data/courses/ext-c2-b.js', 'js/data/courses/ext-c2-a.js', 'js/data/cando.js', 'js/data/pack-index.js', 'js/data/glotto.js', 'js/data/wiki-stats.js', 'js/data/packs.js', 'js/core/web.js', 'js/views/advanced.js', 'js/views/library.js', 'js/views/selfassess.js',
  'js/ui/charts.js', 'js/ui/record.js', 'js/ui/runner.js', 'js/ui/trace.js', 'js/ui/tutor-panel.js',
  'js/views/achievements.js', 'js/views/add.js', 'js/views/analytics.js', 'js/views/assess.js', 'js/views/compare.js', 'js/views/conversation.js',
  'js/views/grammar.js', 'js/views/immersion.js', 'js/views/languages.js', 'js/views/lesson.js', 'js/views/path.js', 'js/views/course.js', 'js/views/social.js', 'js/views/audio.js', 'js/views/practice.js',
  'js/views/pronunciation.js', 'js/views/science.js', 'js/views/settings.js', 'js/views/today.js', 'js/views/vault.js', 'js/views/welcome.js',
];
const FONT_CACHE = 'lf-fonts';

self.addEventListener('install', e => {
  // cache: 'reload' bypasses the browser's HTTP cache, so a new version never stores a stale copy of a file
  // (GitHub Pages lets browsers keep files for 10 minutes) next to fresh ones.
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(PRECACHE.map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION && k !== FONT_CACHE && k !== 'lf-packs').map(k => caches.delete(k)))).then(() => self.clients.claim()));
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
    const cache = await caches.open(VERSION);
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
