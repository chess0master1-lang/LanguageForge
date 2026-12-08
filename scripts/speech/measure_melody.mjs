// Melody and rhythm of native recordings the app streams but cannot read (Tatoeba sends no CORS header, so a page can play
// the file and not analyse it). Each recording is fetched once, measured with the app's own code (js/core/voice.js) and
// left outside the repository; only the measurements are stored.
//   node scripts/speech/measure_melody.mjs <audio dir> <per level> <ids…>   → data/melody/<id>.json (resumable)
// { id, m: { <Tatoeba audio id>: [seconds, pauses, pause seconds, range, curve] } }; curve: half semitones every 20 ms, '' where unvoiced.
import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
globalThis.localStorage ||= { getItem: () => null, setItem() {}, removeItem() {} };
const root = new URL('../../', import.meta.url), P = await import(new URL('js/data/packs.js', root)), { analyse } = await import(new URL('js/core/voice.js', root)), { CATALOG } = await import(new URL('js/data/catalog.js', root));
P.setPackFetcher(async p => JSON.parse(readFileSync(new URL(p, root), 'utf8')));
const [dir, per, ...ids] = process.argv.slice(2), wait = ms => new Promise(r => setTimeout(r, ms));
mkdirSync(dir, { recursive: true }); mkdirSync(new URL('data/melody/', root), { recursive: true });
for (const id of ids) {
  const course = await P.ensureCourse(CATALOG.find(l => l.id === id).course || id), f = new URL(`data/melody/${id}.json`, root), m = existsSync(f) ? JSON.parse(readFileSync(f, 'utf8')).m : {}, got = {};
  for (const L of +per < 50 ? ['A1', 'A2'] : ['A1', 'A2', 'B1']) {
    const pool = course.vocab.filter(v => v.sentence && !v.reserved && v.lvl === L && typeof v.audio?.[0] === 'number' && v.t.length >= 8 && v.t.length <= (L === 'B1' ? 80 : 50)), step = Math.max(1, Math.floor(pool.length / per));
    const order = pool.map((v, i) => [i % step, i, v]).sort((a, b) => a[0] - b[0] || a[1] - b[1]).map(x => x[2]);   // spread over the level
    let n = order.filter(v => m[v.audio[0]]).length, errors = 0;
    for (const v of order) {
      if (n >= per || errors > 12) break; if (m[v.audio[0]]) continue;
      const mp3 = `${dir}/${v.audio[0]}.mp3`;
      try {
        if (!existsSync(mp3)) { await wait(1500); const r = await fetch(`https://tatoeba.org/en/audio/download/${v.audio[0]}`, { headers: { 'user-agent': 'LanguageForge-build/1.0 (educational; generic client)' } }); if (r.status === 429) { await wait(300000); errors++; continue; } if (!r.ok) { errors++; continue; } writeFileSync(mp3, Buffer.from(await r.arrayBuffer())); }
        const b = execFileSync('ffmpeg', ['-v', 'error', '-i', mp3, '-f', 'f32le', '-ac', '1', '-ar', '16000', '-'], { maxBuffer: 1e8 }), a = analyse(new Float32Array(b.buffer.slice(b.byteOffset, b.byteOffset + (b.length & ~3))));
        if (!a || a.seconds < 0.3 || a.seconds > 9 || a.curve.some(x => x != null && Math.abs(x) > 14) || a.curve.filter(x => x != null).length < Math.max(16, a.curve.length * 0.3)) continue;   // noisy or mostly unvoiced: no usable melody
        m[v.audio[0]] = [+a.seconds.toFixed(2), a.pauses, +a.pauseSeconds.toFixed(2), +a.range.toFixed(1), a.curve.filter((_, i) => i % 2 === 0).map(x => (x == null ? '' : Math.round(x * 2))).join(',')]; n++;
      } catch { errors++; }
    }
    got[L] = n; writeFileSync(f, JSON.stringify({ id, m }));
  }
  console.log(id, JSON.stringify(got));
}
