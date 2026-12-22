// Keeping the learner's own languages on the device. The service worker stores what passes through it, but on the very first
// visit it starts after the first language was fetched, so those files are stored here.
const KEEP = 'lf-packs', OURS = /\/(data\/|js\/data\/courses\/)/;
/** Store every course and data file this page has used and that is not stored yet. Resolves to { kept, added, failed }. */
export async function keepOffline() {
  if (typeof caches === 'undefined') return { kept: 0, added: 0, failed: 0 };
  const urls = [...new Set(performance.getEntriesByType('resource').map(r => r.name).filter(u => new URL(u).origin === location.origin && OURS.test(new URL(u).pathname)))];
  const cache = await caches.open(KEEP); let added = 0, failed = 0;
  for (const u of urls) if (!await caches.match(u)) { try { await cache.add(u); added++; } catch { failed++; } }
  return { kept: urls.length - failed, added, failed };
}
